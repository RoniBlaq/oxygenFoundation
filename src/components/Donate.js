'use client';
import React from 'react';
import Link from 'next/link';


function Donate() {

    return(
         <section id="donate" className=" container mx-auto p-4 pt-6 md:p-6 lg:p-12 xl:p-24 ">
            <h1 className="text-3xl font-bold mb-4 text-black">Donate</h1>
            <p className="text-black text-lg mb-6">Support our cause by making a donation.</p>
            <Link href="/donation">
             <button className="bg-purple-500 hover:bg-100  text-white hover:text-purple-500 py-2 px-4 rounded">Donate Now</button> 
            </Link>
         </section>
      
    );

}

export default Donate;