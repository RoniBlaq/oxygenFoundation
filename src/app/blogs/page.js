"use client"; 
import React from "react";
import Link from "next/link";
 const blogs = [ 
 { 
 id: 1, title: "Building a Stronger Community", 
 content: "Our community is facing many challenges, but we believe that together, we can make a difference. We are working on projects to improve our local infrastructure, support small businesses, and provide services for those in need.",
 date: "October 12, 2025", },
 {
 id: 2, title: "Empowering Girls in Our Community",
 content: "Every girl deserves the opportunity to thrive. That’s why we are launching a mentorship program providing guidance, education, and support to girls in need.", 
 date: "October 11, 2025",
 }, 
{ 
 id: 3, title: "Empowering Youth for a Bright Future",
 content: "The youth are the future leaders of our community, so we invest in their development. Our youth empowerment program provides training, mentorship, and opportunities for young people to make a positive impact.", date: "October 10, 2025",
 },
 ]; 

 export default function BlogsPage() { 

 return (
 <section className="py-12 bg-gray-100">
 <div className="max-w-4xl mx-auto px-4"> 
 <h1 className="text-3xl font-bold text-black text-center mb-8"> Our Blogs </h1> <div className="space-y-8"> {blogs.map((blog) => (
 <div key={blog.id}> 
 <h2 className="text-2xl font-bold mb-1 text-black">{blog.title}</h2> 
 <p className="text-gray-500 text-sm mb-2">{blog.date}</p>
 <p className="text-gray-700 mb-2">{blog.content}</p>
 <Link href={`/blogs/${blog.id}`} className="text-blue-500 hover:underline font-semibold" > Read More </Link> 
 </div>
 ))} 
 </div>
 </div>
 </section> 
 );
 }