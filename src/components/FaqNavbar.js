'use client';
import Link from 'next/link';
import React from 'react';

function FaqNavbar() {
    return (
        <nav className="bg-white h-15 border-b border-gray-300 flex justify-between  items-center px-6">
            <div className="flex items-center">
            <i className="bx-bx-help-circle"></i>
           <span className="text-black p-6 font-bold text-2xl"> Help Center</span>
           </div>
           <div className="flex items-center text-black cursor-pointer ">
            <i className="bx bx-home mr-2"></i>
            <Link href="/">
             <span className="bg-gray-200 p-2">Home</span>
             </Link>
             </div>
        </nav>
    );
}
export default FaqNavbar;