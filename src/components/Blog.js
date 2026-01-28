/** @format */
"use client";
import {Swiper, SwiperSlide }from "swiper/react";
import 'swiper/css';
import React from "react";
import Link from "next/link";
import Image from 'next/image';
	const blogs =[
		{
      id:1,
	  title:":Building a Stronger Community",
	  content:"Our community is facing many challenges, but we believe that together, we can make a difference. we are working on projects to improve our local infrastructure, support small businesses, and provide services for those in need.",
	  image: "/images/joining-hands.JPG",
	  date:"October 12, 2025"
		},
		{
		id:2,
	  title:"Empowering Girls in Our Community",
	  content:"In communities, we believe that every girl deserves the opportunity to thrive. that&apos;s why we&apos;re launching a new initiative to provide mentorship, education, and support to girls in need. Our goal is to empower them with the skills and confidence they need to succeed.",
	  image: "/images/img1.jpg",
	  date:"October 11, 2025"	
		},
		
		{
		id:3,
	  title:"Empowering Youth for a Bright Future",
	  content:"The youth are the future leaders of out community, and it essential that we invest in their development. Our youth empowerment program provides training, memtorship, and opportunities for young people to make a positive impact. join us in shaping the next generation of leaders.",
	  image: "/images/hands-growth.JPG",
	  date:"October 10, 2025"	
		},
		
	// 	{
	// 	id:4,
	//   title:"About Oxygen Foundation herself ",
	//   content:"The youth are the future leaders of out community, and it essential that we invest in their development. Our youth empowerment program provides training, memtorship, and opportunities for young people to make a positive impact. join us in shaping the next generation of leaders.",
	//   image: "/images/hands-growth.JPG",
	//   date:"October 10, 2025"	
	// 	},
	];
	
    function Blog() {

	return (
		<section id="blog" className="py-12 bg-gray-100">
			<div className="max-w-6xl mx-auto px-4">
				<h2 className="text-3xl font-bold text-black text-center mb-8">Our Blog</h2>

                {/* mobile */}
                <div className="md:hidden">
					<Swiper spaceBetween={20} slidesPerView={1}>
					 {blogs.map((blog) => (
                       <SwiperSlide key={blog.id}>
                       {/* Blog card */}
					   <div  className="bg-white rounded-lg shadow-lg overflow-hidden">
                         <Image src={blog.image} alt={blog.title}
                        width={300}
                        height={100}
                        className="object-cover" />
                        <div className="p-4">
							<h3 className="text-xl text-black font-bold mb-2">{blog.title}</h3>
							<p className="text-gray-600 mb-4">{blog.content.substring(0, 100)}...
							</p>
							<div className="flex items-center mb-2">
								<svg
									className="w-5 h-5 text-gray-500 mr-2"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
									xmlns="http://www.w3.org/2000/svg"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
									/>
								</svg>
                                <span className="text-gray-500 text-sm">{blog.date}</span>
							</div>
							<Link href={`/blogs/${blog.id}`} className="text-blue-500 hover:underline font-semibold">Read More -</Link>
					   </div>
					   </div>
					   </SwiperSlide>
							))}
					</Swiper>
				</div>
						
						{/* desktop grid */}

						<div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

							{blogs.map((blog) => (
								<div key={blog.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
									<Image src={blog.image} alt={blog.title}
                        width={300}
                        height={100}
                        className="object-cover" />
                        <div className="p-4">
							<h3 className="text-xl text-black font-bold mb-2">{blog.title}</h3>
							<p className="text-gray-600 mb-4">{blog.content.substring(0, 100)}...
							</p>
							<div className="flex items-center mb-2">
								<svg
									className="w-5 h-5 text-gray-500 mr-2"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
									xmlns="http://www.w3.org/2000/svg"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
									/>
								</svg>
                                <span className="text-gray-500 text-sm">{blog.date}</span>
							</div>
							<Link href={`/blogs/${blog.id}`} className="text-blue-500 hover:underline">Read More -</Link>
					   </div>
								</div>
							))}
						</div>
          </div>
		</section>
	);
}
export default Blog;
