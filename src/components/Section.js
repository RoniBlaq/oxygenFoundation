import React from "react";

 import Link from "next/link"; 

 function Section() {
 
 return ( 

 <section id="section" className="bg-cover bg-center py-10 sm:py-8 px-4" 
 style={{ backgroundImage: "url(/images/heartholds.JPG)" }} >
 {/* Cards container */} 
 <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">

 {/* Card 1 */} 
 <div className="bg-purple-500 rounded-lg p-3 text-center text-white">
 <i className="bx bx-heart text-2xl mb-4 sm:mb-1"></i>

 <h3 className="text-base font-semibold mb-3 sm:mb-1">Become a Volunteer</h3> 

 <p className="mb-2 sm:mb-4 text-xs sm:text-base leading-snug"> Join our team of passionate individuals and make a difference in the lives of those in need. </p>

 <p className="mb-2 sm:mb-4 text-xs sm:text-base leading-snug"> As a volunteer with Oxygen Foundation, you’ll contribute your skills and time to support our mission. </p>

 </div>

 {/* Card 2 */}
 <div className="bg-gray-200 rounded-lg p-3 text-center text-black">

 <i className="bx bx-donate-heart text-purple-500 text-2xl mb-1"></i> 

 <h3 className=" text-base font-semibold mb-4 sm:mb-1">Make a Donation</h3>

 <p className="mb-2 sm:mb-4 text-xs sm:text-base leading-snug"> Every contribution, big or small, brings us closer to our goal. </p>
 <p className="mb-2 sm:mb-4 text-xs sm:text-base leading-snug"> Your support helps us empower every child. </p>
 <p className="mb-2 sm:mb-4 text-xs sm:text-base leading-snug"> Every donation counts toward creating a better world. </p>
 </div>
 {/* Card 3 */}
 <div className="bg-gray-200 rounded-md p-3 text-center text-black text-center">
 <i className="bx bx-group text-purple-500 text-2xl mb-1"></i>
 <h3 className=" text-base font-semibold mb-4 sm:mb-1">Partner with Us</h3>
 <p className="mb-1 sm:mb-4 text-xs sm:text-base leading-snug"> Join forces with Oxygen Foundation to amplify our mission. </p> 
 <p className="mb-1 sm:mb-4 text-xs sm:text-base leading-snug"> We welcome organizations and individuals to partner with us. </p>
  <p className="mb-2 sm:mb-4 text-xs sm:text-base leading-snug"> Together, we can create lasting impact. </p>
 </div>
 </div>
 {/* Contact section */} 
 <div className="mt-4 text-center">
 <p className="text-sm text-gray-200 inline"> You can reach out to us through </p> 
 <Link href="/contact" className="ml-1 text-purple-300 text-xs font-medium hover:underline" > Contact Us </Link> 
 </div>
 </section>
 );
 }
 export default Section;