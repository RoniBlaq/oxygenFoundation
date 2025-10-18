'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const Navbar = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(false);
   
       const toggleMenu = () => {
           setIsMenuOpen( ! isMenuOpen);
       };

    //  const handleLinkClick = () => {
    //    toggleNavbar();
    //  };

    return (
       
      <nav className="flex flex-col">
        <div className="bg-purple-500 text-white h-10 px-4 flex flex-col md:flex-row justify-between items-center">
            <div className="flex flex-col md:flex-row justify-center space-y-1 md:space-y-0 md:space-x-4 text-sm">
           <span>Email: Foundationoxygen36@gmail.com</span> 
            <span className="mb-3">Phone: 07067120540</span>
            </div>
              <Link className=" bg-black hover:bg-50 text-white text-xs md:text-sm md:h-10 sm:h-8 sm:py-2 flex items-center px-4 mt-2 md:mt-0" href="/Donation">Donate Now</Link> 
        </div>
        <div className="h-12 bg-white text-black p-4 flex justify-between w-full">
             <div className=" text-white font-bold cursor-pointer animate-pulse">
              <span className="pl-6 text-black font-bold font-oxygen italic">OXYGEN </span> 
              <span className="text-sm text-purple-500">FOUNDATION</span>     
                </div>
                            <ul className="text-black hidden md:flex flex-wrap justify-center space-x-4">
                                <li className="hover:underline hover:text-amber-500 hover:decoration-amber-500 hover:decoration-2">
                                    <Link href="/" >Home</Link>
                                </li>
                                <li className="hover:underline hover:text-amber-500 hover:decoration-amber-500 hover:decoration-2">
                                    <Link href="/about-us" >About</Link>
                                </li>
                                <li className="hover:underline hover:text-amber-500 hover:decoration-amber-500 hover:decoration-2">
                                    <Link href="#Mission">Mission</Link>
                                </li>
                                   <li className="hover:underline hover:text-amber-500 hover:decoration-amber-500 hover:decoration-2">
                                    <Link href="#Gallery">Gallery</Link>
                                </li>
                                 <li className="hover:underline hover:text-amber-500 hover:decoration-amber-500 hover:decoration-2">
                                    <Link href="/blogs">Blogs</Link>
                                </li>
                                 <li className="hover:underline hover:text-amber-500  hover:decoration-amber-500 hover:decoration-2 pr-8">
                                    <Link href="/contact">Contact</Link>
                                </li>
                            </ul>
                            <button onClick={toggleMenu} className="md:hidden text-black">
                                {isMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor">
                    <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"/>
                </svg>
                 ) : (
                 <svg xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor">
                    <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"/>
                </svg> 
                )}
            </button>
                 </div>
                 {isMenuOpen && (
                    <div className="md:hidden bg-white p-4 text-black">
                      <ul className='text-back flex flex-col space-y-2'>
                         <li className="hover:underline hover:text-amber-500 hover:decoration-amber-500 hover:decoration-2">
                                    <Link href="/" >Home</Link>
                                </li>
                                <li className="hover:underline hover:text-amber-500 hover:decoration-amber-500 hover:decoration-2">
                                    <Link href="/about-us" >About</Link>
                                </li>
                                <li className="hover:underline hover:text-amber-500 hover:decoration-amber-500 hover:decoration-2">
                                    <Link href="#Mission">Mission</Link>
                                </li>
                                   <li className="hover:underline hover:text-amber-500 hover:decoration-amber-500 hover:decoration-2">
                                    <Link href="#Gallery">Gallery</Link>
                                </li>
                                 <li className="hover:underline hover:text-amber-500 hover:decoration-amber-500 hover:decoration-2">
                                    <Link href="/blogs">Blogs</Link>
                                </li>
                                 <li className="hover:underline hover:text-amber-500  hover:decoration-amber-500 hover:decoration-2 pr-8">
                                    <Link href="/contact">Contact</Link>
                                </li>
                        </ul>  
                    </div>
                 )}
                       
                     </nav>

    );
}

export default Navbar;