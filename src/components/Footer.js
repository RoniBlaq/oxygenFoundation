import React from 'react';
import Link from 'next/link';


const Footer = () => {
    return(
   <footer className="relative">
    <div className="bg-purple-200  py-8">
    <div className="container mx-auto p-4 md:p-6 lg:p-8 flex flex-col md:flex-row justify-between">
     <div className="w-full md:w-1/3 mb-4 md:mb-0">
     <h2 className="text-2x1 font-bold mb-2 text-purple-500 ">About us</h2>
     <p className="text-sm text-purple-500 "> 
        Our organisation is dedicated to empowering girl children with knowledge, and positivity.
     </p>
     </div>
     <div className="w-full md:w-1/3 mb-4 md:mb-0">
        <h2 className="text-2x1 font-bold mb-2 text-black">Quick Links</h2>
                 <ul>
                         <li className="hover:underline hover:decoration-purple-500  hover:decoration-2 text-gray-400">
                               <Link href="/about-us" >About Us</Link>
                                </li>
                                <li className="hover:underline hover:decoration-purple-500  hover:decoration-2 text-gray-400">
                                    <Link href="#Mission">Mission</Link>
                                </li>
                                   <li className="hover:underline hover:decoration-purple-500  hover:decoration-2 text-gray-400">
                                    <Link href="/donation">Donate</Link>
                                </li>
                                 <li className="hover:underline hover:decoration-purple-500  hover:decoration-2 text-gray-400">
                                    <Link href="/contact">Contact</Link>
                                </li>
                     </ul>
                     <hr className="border-t border-purple-500 mx-auto my-4 w-40 border-t-2" />
         </div>
          {/* <div className=" bottom-0 w-40 h-1 bg-amber-900 "></div> */}
         <div className="w-full md:w-1/3">
          <h2 className="text-2x1 font-bold mb-2 text-black">Get in Touch</h2>
           <ul>
                         <li>
                               <Link href="mailto:Foundationoxygen36@gmail.com"  className="text-sm text-purple-500 " >Foundationoxygen36@gmail.com</Link>
                                </li>
                                <li>
                                    <Link href="tel:07067120540"  className="text-sm text-purple-500 ">07067120540</Link>
                                </li>
                        
                                    <div className="flex item-center ">
                                      
                                    <Link href=""  className="text-white text-xl border-2 border-purple-500  w-10 h-10 inline-flex justify-center items-center rounded-full mx-2 shadow-[inset_0_0_10px] transition duration-300 ease-in-out hover:bg-white hover:shadow-[0_10px] hover:scale-125 hover:-translate-y-2.5 hover:text-purple-500 ">
                                       < i className="bx  bxl-facebook-circle"></i>
                                    </Link>
                                    <Link href=""  className="text-white text-xl border-2 border-purple-500  w-10 h-10 inline-flex justify-center items-center rounded-full mx-2 shadow-[inset_0_0_10px] transition duration-300 ease-in-out hover:bg-white hover:shadow-[0_10px] hover:scale-125 hover:-translate-y-2.5 hover:text-purple-500 ">
                                        <i className="bx bxl-twitter"></i>
                                    </Link>
                                    <Link href="https://www.instagram.com/oxygenfoundationcare?igsh=M2YxMTE1NHc4azlt&utm_source=qr"  className="text-white text-xl border-2 border-purple-500  w-10 h-10 inline-flex justify-center items-center rounded-full mx-2 shdow-[inset_0_0_10px] transition duration-300 ease-in-out hover:bg-white 
                                    hover:shadow-[0_10px] hover:scale-125 hover:-translate-y-2.5 hover:text-purple-500 ">
                                        <i className="bx bxl-instagram"></i>
                                    </Link>
                                    </div>
                                    </ul>
                                   
         </div>
        </div>
       
    </div>
    <div className="bg-purple-500  py-4 text-center text-white">
        <p className="text-lg">
        &copy; {new Date().getFullYear()} Oxygen Foundation. All right reserved.
        </p>
         </div>
   </footer>
    );
}
 export default Footer;