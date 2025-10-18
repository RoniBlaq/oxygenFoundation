/** @format */
"use client";
import React from "react";
import Image from 'next/image';

function Blogs() {
	return (
		<section id="blog" className="py-12 bg-gray-100">
			<div className="max-w-6xl mx-auto px-4">
				<h2 className="text-3xl font-bold text-black text-center mb-8">Our Blog</h2>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{/* <!-- Blog Post 1 -->  */}
					<div className="bg-white rounded-lg shadow-lg overflow-hidden">
						<Image src={`/images/joining-hands.JPG`} alt="image-1" 
                        width={300}
                        height={100}
                        className="object-cover" />
						<div className="p-4">
							<h3 className="text-xl text-black font-bold mb-2">Title:Building a Stronger Community</h3>
							<p className="text-gray-600 mb-4">
								Content:Our community is facing many challenges, but we believe that together, we can make a difference. we are working on projects to improve our local infrastructure, support small businesses, and provide services for those in need.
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
								<span className="text-gray-500 text-sm">October 12, 2025</span>
							</div>
							{/* <button className="bg-purple-500 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded">
								Read More
							</button> */}
						</div>
					</div>
					{/* <!-- Blog Post 2 -->  */}
					<div className="bg-white rounded-lg shadow-lg overflow-hidden"> 
    <Image src={`/images/helper.JPG`} alt="image-2"
	width={300}
    height={100}
	className=" object-cover"/>
 <div className="p-4">
 <h3 className="text-xl font-bold mb-2 text-black">Tittle: Empowering Girls in Our Community</h3> 
<p className="text-gray-600 mb-4">Content: In communities, we believe that every girl deserves the opportunity to thrive. that&apos;s why we&apos;re launching a new initiative to provide mentorship, education, and support to girls in need. Our goal is to empower them with the skills and confidence they need to succeed.</p> 
<div className="flex items-center s, mb-2"> 
    <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
</svg>
 <span className="text-gray-500 text-sm">October 11, 2025</span> 
</div>
 {/* <button className="bg-purple-500 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded">Read More</button>  */}
</div>
 </div> 
					{/* <!-- Blog Post 3 -->  */}

                   
					<div className="bg-white rounded-lg shadow-lg overflow-hidden">
						<Image src={`/images/hands-growth.JPG`} alt="image-3" 
						width={300}
                        height={100}
						className="-cover"/>
                       
						<div className="p-4">
							<h3 className="text-xl font-bold mb-2 text-black"> Tittle: Empowering Youth for a Bright Future</h3>
							<p className="text-gray-600 mb-4">
								Content: The youth are the future leaders of out community, and it essential that we invest in their development. Our youth empowerment program provides training, memtorship, and opportunities for young people to make a positive impact. join us in shaping the next generation of leaders.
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
								<span className="text-gray-500 text-sm">October 10, 2025</span>
							</div>
							{/* <button className="bg-purple-500 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded">
								Read More
							</button> */}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
export default Blogs;
