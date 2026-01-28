"use client";
 import React from "react";
 import Image from "next/image"; 
import { useParams } from "next/navigation"; 
import Link from "next/link";
 const blogs = [
 { 
 id: 1,
 title: "Building a Stronger Community: Where Unity Meets Opportunity 🌟", 
 content: ` At Oxygen Foundation, we believe that strong communities are built through unity, compassion, and collective action. Across many regions, communities continue to face challenges like limited access to basic infrastructure, unemployment, and lack of social support systems – barriers that hinder growth and hope. Our Work in Action 💪 Over the past year, Oxygen Foundation has actively collaborated with local leaders and volunteers to initiate community-driven projects aimed at improving living conditions: - *Revitalizing Public Spaces*: We've transformed neglected areas into vibrant community hubs where children play, neighbors connect, and local art thrives. - *Supporting Local Businesses*: We're empowering entrepreneurs with resources, mentorship, and markets to boost economic resilience. - *Reaching Families in Need*: Our outreach programs ensure vulnerable groups get food, healthcare access, and a listening ear. No One Left Behind 🙏 We prioritize inclusivity: - *Food Distribution*: Nourishing families, restoring dignity. - *Health Awareness*: Promoting wellness, prevention, and access to medical services. - *Skill-Building Workshops*: Equipping individuals with digital skills, vocational training, and entrepreneurship tools to shape their future. Impact in Numbers 📊 - 500+ families supported through outreach - 10+ public spaces transformed - 50+ local businesses mentored Join the Movement 🌈 We invite community members, partners, and well-wishers to join hands with us. Together, we can build resilient communities where hope, opportunity, and dignity are accessible to all.`,
 image: "/images/joining-hands.JPG", 
 date: "October 12, 2025",
 }, 
 {
 id: 2,
 title: "Empowering Girls in Our Community: Unlocking Potential, Transforming Lives 🌟",
 content: `Girls are powerful agents of change, yet many continue to face barriers that limit their potential. At Oxygen Foundation, we’re committed to breaking these barriers by creating safe spaces for education, mentorship, and personal growth. Our Approach 💡 Our girls’ empowerment initiative focuses on: - *Quality Education*: Access to learning resources and STEM opportunities. - *Leadership Training*: Building confidence, public speaking, and decision-making skills. - *Life Skills Development*: Teaching financial literacy, health awareness, and self-defense.Mentorship Matters 🌈 We connect young girls with inspiring role models – women leaders, entrepreneurs, and activists – who ignite ambition and resilience. Our mentors guide them to dream big and navigate challenges. Breaking Barriers 🚧 We work with families and community leaders to: - Combat early school dropout and child marriage - Promote equal access to resources and opportunities - Shift mindsets toward gender equality Impact in Numbers 📊 - 200+ girls mentored in the past year - 90% increase in girls pursuing STEM interests - Community partnerships in 5+ regions  Ripple Effect 🌊 Empowering girls isn’t just changing individual lives – it transforms entire communities. When girls succeed: - Families grow stronger - Societies move forward - Future leaders emergen Join Us 🙌 Support our mission to empower girls. Together, we can create a world where every girl can thrive, lead, and inspire.`,
 image: "/images/img1.jpg", 
 date: "October 11, 2025", 
 }, 
 { 
 id: 3,
 title: "Empowering Youth for a Bright Future: Building Skills, Unlocking Potential 🚀", 
 content: ` Youth represent the future of every society. But many young people face challenges like unemployment, lack of skills, and limited growth opportunities – roadblocks to their success. At Oxygen Foundation, we’re bridging this gap. Our Approach 💡 Our youth empowerment programs focus on: - *Vocational Training*: Equipping youth with in-demand skills for today’s job market. - *Leadership Development*: Building confidence, decision-making, and problem-solving abilities. - *Mentorship*: Pairing youth with industry experts and role models.Beyond Skills: Building Character 🌟 We nurture: - Teamwork and collaboration - Civic responsibility and community engagement - Innovation and entrepreneurial mindset Why It Matters 🔥 Empowered youth drive positive change. By investing in them today, we’re building a more sustainable, inclusive future. Our Commitment 🙌 Oxygen Foundation creates platforms where: - Young voices are heard - Talents are nurtured - Dreams turn into reality`,
  image: "/images/hands-growth.JPG", 
 date: "October 10, 2025",
 },
 ]; 
 export default function BlogPage() {
 const params = useParams(); 
// grabs id from URL 
 const blog = blogs.find((b) => b.id === Number(params.id));
 if (!blog) { 
 return ( 
 <div className="text-center p-10 text-red-500"> Blog not found </div>
 ); 
 } 
 return (
 <section className="py-12 bg-gray-100"> 
 <div className="max-w-4xl mx-auto px-4"> 
 {/* Blog Title */}
 <h1 className="text-3xl font-bold mb-4 text-black text-center">{blog.title}</h1>

 {/* Blog Image */}
 <div className="flex justify-center mb-8">
 <Image src={blog.image} alt={blog.title} width={400} height={400} className="object-cover rounded-lg" />
 </div>
 {/* Date */} 
 <p className="text-gray-500 mb-4">{blog.date}</p>

 {/* Full Content */}
 <div className="text-gray-700 leading-relaxed space-y-2 whitespace-pre-line">
 {blog.content}
 </div>
 {/* Back link */}
 <Link href="/blogs" className="text-blue-500 hover:underline font-semibold" > ← Back to Blogs </Link> 
 </div>
 </section> 
 );
 }