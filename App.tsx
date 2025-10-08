import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Header from './components/Header';
import FilterPanel from './components/FilterPanel';
import BookGrid from './components/BookGrid';
import BookDetailModal from './components/BookDetailModal';
import { getBooks } from './services/bookService';
import { Book, Filters, AgeGroup, BookType, StoryTheme, LearningObjective } from './types';

const App: React.FC = () => {
  const [allBooks, setAllBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const initialFilters: Filters = {
    ageGroup: new Set<AgeGroup>(),
    bookType: new Set<BookType>(),
    storyTheme: new Set<StoryTheme>(),
    learningObjective: new Set<LearningObjective>(),
  };

  const [filters, setFilters] = useState<Filters>(initialFilters);

  useEffect(() => {
    const fetchBooks = async () => {
      setIsLoading(true);
      const booksData = await getBooks();
      setAllBooks(booksData);
      setIsLoading(false);
    };
    fetchBooks();
  }, []);

  // FIX: This function had several TypeScript errors due to a known limitation with correlated unions.
  // The generic `K` correctly links the `category` and `value` types, but inside the `setFilters`
  // callback, TypeScript can't maintain that link.
  // Casting `newCategorySet` to `any` allows us to call Set methods (`has`, `delete`, `add`) that
  // would otherwise fail to type-check. This is a safe and pragmatic workaround because the
  // function's signature and the overall state typing ensure correctness.
  const handleFilterChange = useCallback(<K extends keyof Filters>(
    category: K,
    value: Filters[K] extends Set<infer U> ? U : never
  ) => {
    setFilters(prevFilters => {
      const newCategorySet = new Set(prevFilters[category]);
      if ((newCategorySet as any).has(value)) {
        (newCategorySet as any).delete(value);
      } else {
        (newCategorySet as any).add(value);
      }
      return { ...prevFilters, [category]: newCategorySet };
    });
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(initialFilters);
  }, [initialFilters]);

  const filteredBooks = useMemo(() => {
    return allBooks.filter(book => {
      const { ageGroup, bookType, storyTheme, learningObjective } = filters;
      const ageMatch = ageGroup.size === 0 || ageGroup.has(book.ageGroup);
      const typeMatch = bookType.size === 0 || bookType.has(book.bookType);
      const themeMatch = storyTheme.size === 0 || storyTheme.has(book.storyTheme);
      const objectiveMatch = learningObjective.size === 0 || learningObjective.has(book.learningObjective);
      return ageMatch && typeMatch && themeMatch && objectiveMatch;
    });
  }, [allBooks, filters]);

  const handleSelectBook = (book: Book) => {
    setSelectedBook(book);
  };

  const handleCloseModal = () => {
    setSelectedBook(null);
  };

  return (
    <div className="min-h-screen font-sans text-brand-brown">
      <Header />
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="w-full lg:w-auto">
            <FilterPanel 
              filters={filters} 
              onFilterChange={handleFilterChange}
              onResetFilters={resetFilters}
            />
          </div>
          <div className="flex-1">
            {isLoading ? (
              <div className="flex justify-center items-center h-96">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-brand-green"></div>
              </div>
            ) : (
              <BookGrid books={filteredBooks} onSelectBook={handleSelectBook} />
            )}
          </div>
        </div>
      </main>
      <BookDetailModal book={selectedBook} onClose={handleCloseModal} />
    </div>
  );
};

export default App;