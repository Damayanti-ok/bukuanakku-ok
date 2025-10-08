import React from 'react';
import { Book } from '../types';

interface BookDetailModalProps {
  book: Book | null;
  onClose: () => void;
}

const BookDetailModal: React.FC<BookDetailModalProps> = ({ book, onClose }) => {
  if (!book) return null;
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const stopPropagation = (e: React.MouseEvent) => e.stopPropagation();

  return (
    <div 
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 transition-opacity duration-300"
      onClick={onClose}
    >
      <div 
        className="bg-brand-bg rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row animate-scale-in"
        onClick={stopPropagation}
      >
        <div className="md:w-1/3 relative">
           <img 
            src={book.coverImage} 
            alt={`Cover of ${book.title}`}
            className="w-full h-64 md:h-full object-cover rounded-t-2xl md:rounded-l-2xl md:rounded-t-none"
          />
        </div>
        <div className="md:w-2/3 p-6 md:p-8 flex flex-col">
            <div className="flex-grow">
                <h2 className="text-3xl md:text-4xl font-display text-brand-brown mb-2">{book.title}</h2>
                <p className="text-lg text-brand-brown/80 mb-4">oleh {book.author}</p>
                <p className="text-brand-brown/90 leading-relaxed mb-6">{book.description}</p>
                
                <div className="grid grid-cols-2 gap-4 text-sm mb-6">
                    <div className="bg-white p-3 rounded-lg"><strong className="block text-brand-brown/70">Kelompok Usia:</strong> <span className="text-brand-brown font-semibold">{book.ageGroup}</span></div>
                    <div className="bg-white p-3 rounded-lg"><strong className="block text-brand-brown/70">Jenis Buku:</strong> <span className="text-brand-brown font-semibold">{book.bookType}</span></div>
                    <div className="bg-white p-3 rounded-lg"><strong className="block text-brand-brown/70">Tema:</strong> <span className="text-brand-brown font-semibold">{book.storyTheme}</span></div>
                    <div className="bg-white p-3 rounded-lg"><strong className="block text-brand-brown/70">Pembelajaran:</strong> <span className="text-brand-brown font-semibold">{book.learningObjective}</span></div>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between mt-auto pt-6 border-t border-brand-pink/50">
                <span className="text-4xl font-bold text-brand-brown mb-4 sm:mb-0">{formatPrice(book.price)}</span>
                <button className="w-full sm:w-auto bg-brand-green text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-green-500 transition-all duration-300 transform hover:scale-105">
                    Tambah ke Keranjang
                </button>
            </div>
            
            <button 
                onClick={onClose}
                className="absolute top-4 right-4 text-brand-brown/50 hover:text-brand-brown transition-colors"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>
      </div>
       {/* FIX: Removed the non-standard `jsx` prop from the style tag. */}
       <style>{`
        @keyframes scale-in {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-in {
            animation: scale-in 0.3s cubic-bezier(0.165, 0.84, 0.44, 1) forwards;
        }
       `}</style>
    </div>
  );
};

export default BookDetailModal;