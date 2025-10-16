import React, {useState, useEffect} from 'react';
import Image from 'next/image';
import Link from 'next/link';

function section () {

return(
    <section id="section"
    className="md:h-94 bg-cover bg-center" style={{
      backgroundImage:'url(/images/heartholds.JPG)',
    }}>
     <div className="flex flex-col md:flex-row justify-center md:justify-between mx-auto max-w-6xl p-4 md:p-8">
     <div className="bg-purple-500 border border-purple-50 p-5 w-full md:w-1/3  rounded-lg text-center mb-4 md:mb-0 md:mr-4">
       <i className="bx bx-heart text-gray-400 text-3xl"></i>
        <h3>Become a Volunteer</h3>
        <p> Join our team of passionate individuals and make a different in lives of those in need.</p>
        <p> As a volunteer with Oxygen Foundation, you&apos;ll have the opportunity to contribute your skills and time to help us achieve our mission.</p> 
     </div>
      <div className="bg-gray-300 border border-purple-50 p-5 w-full md:w-1/3 rounded-lg text-black text-center  mb-4 md:mb-0 md:mx-4">
        <i className="bx bx-donate-heart text-purple-500 text-3xl"></i>
        <h3>Make a Donation</h3>
       <p>Every contribution, big or small, brings us closer to our goal.</p>
        <p>Your support will help us in achieving the goal of empowering every child.</p>
        <p>Every donation counts and brings us closer to creating a better world.</p> 
     </div>
      <div className="bg-gray-300 border border-purple-50 p-5 w-full md:w-1/3 rounded-lg text-black text-center md:ml-4">
        <i className="bx bx-group text-purple-500 text-3xl"></i>
        <h3>Partner with Us</h3>
        <p>Join forces with Oxygen Foundation to amplify our mission and create lasting change.</p>
        <p>We invite organizations and individuals to partner with us in our efforts to empower every child.</p>
        <p>Together we can achieve greatness.</p>  
     </div>
     </div>
     <div className="flex">
      <p className="text-sm text-gray-400">you can get to us through</p>
      <Link className=" text-purple-500 ml-2" href="/contact">Contact Us</Link>  
     </div>

    </section>

)



}
export default section;