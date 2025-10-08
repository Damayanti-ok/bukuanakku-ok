
import React from 'react';
import { Book } from '../types';

interface BookCardProps {
  book: Book;
  onSelectBook: (book: Book) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onSelectBook }) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 flex flex-col"
      onClick={() => onSelectBook(book)}
    >
      <div className="relative h-64 sm:h-72 md:h-80">
        <img 
          src={book.coverImage} 
          alt={`Cover of ${book.title}`}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-4">
            <h3 className="text-white text-xl font-bold leading-tight drop-shadow-md">{book.title}</h3>
            <p className="text-gray-200 text-sm drop-shadow-md">{book.author}</p>
        </div>
      </div>
      <div className="p-4 flex-grow flex flex-col justify-between">
        <div>
            <span className="inline-block bg-brand-light-pink text-brand-brown text-xs font-semibold px-2 py-1 rounded-full mb-2">{book.ageGroup}</span>
            <span className="inline-block bg-brand-green/30 text-brand-brown text-xs font-semibold px-2 py-1 rounded-full mb-2 ml-1">{book.bookType}</span>
        </div>
        <p className="text-2xl font-bold text-brand-brown self-end mt-2">{formatPrice(book.price)}</p>
      </div>
    </div>
  );
};

export default BookCard;
