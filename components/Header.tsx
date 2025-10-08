
import React from 'react';

const CartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-brown" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);


const Header: React.FC = () => {
    return (
        <header className="bg-brand-light-pink/50 backdrop-blur-sm sticky top-0 z-20 shadow-md">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <h1 className="text-4xl font-display text-brand-brown tracking-wider">
                    Buku Anakku
                </h1>
                <button className="relative p-2 rounded-full hover:bg-brand-pink/50 transition-colors">
                    <CartIcon />
                    <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-brand-pink text-brand-brown text-xs flex items-center justify-center font-bold">0</span>
                </button>
            </div>
        </header>
    );
};

export default Header;
