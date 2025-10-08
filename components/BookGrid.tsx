
import React from 'react';
import { Book } from '../types';
import BookCard from './BookCard';

interface BookGridProps {
  books: Book[];
  onSelectBook: (book: Book) => void;
}

const BookGrid: React.FC<BookGridProps> = ({ books, onSelectBook }) => {
  if (books.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center bg-white/50 rounded-2xl p-8 h-96">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-brand-brown/50 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 className="text-2xl font-bold text-brand-brown">Oops! Tidak ada buku.</h3>
        <p className="text-brand-brown/80 mt-2">Coba ubah atau reset filter untuk melihat lebih banyak buku.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
      {books.map(book => (
        <BookCard key={book.id} book={book} onSelectBook={onSelectBook} />
      ))}
    </div>
  );
};

export default BookGrid;
