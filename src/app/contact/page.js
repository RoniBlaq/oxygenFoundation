'use client';
import React from 'react';


function Contact () {
  return (
    <>
    {/* items-center */}
    <section id="contact" className="py-12 bg-purple-50">
        <h2 className="text-center mb-8 text-2xl md:text-3xl font-bold text-black">Contact <span className="text-purple-500">Us</span></h2>
        <form action="#" className="max-w-lg mx-auto p-8 bg-white rounded-lg shadow-lg text-gray-500">
            <div className="flex flex-col space-y-4">
                <input typele="text" placeholder="Full Name"  className=" p-4 text-lg bg-gray-200 rounded-lg focus:outline-none focus:ring-2 focus-ring-purple-500"/>
                <input type="email" placeholder="Email"  className=" p-4 text-lg bg-gray-200 rounded-lg focus:outline-none focus:ring-2 focus-ring-purple-500"/>
                <input type="number" placeholder="Phone Number" className="p-4 text-lg bg-gray-200 rounded-lg focus:outline-none focus:ring-2 focus-ring-purple-500"/>
                <input type="text" placeholder="Subject" className=" p-4 text-lg bg-gray-200 rounded-lg focus:outline-none focus:ring-2 focus-ring-purple-500"/>
            <textarea
                name=""
                id=""
                cols="30"
                rows="5"
                placeholder="Your Message" className=" p-4 text-lg bg-gray-200 rounded-lg focus:outline-none focus:ring-2 focus-ring-purple-500 resize-none"
            ></textarea>
            <button type="submit" className="bg-purple-500 text-sm hover:bg-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300">
              Send Message
              </button>
            </div>
        </form>
    </section>
    </>
  );
}

export default Contact;