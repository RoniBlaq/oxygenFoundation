'use client';
import React from 'react';
import Link from 'next/link';

function About() {

    return(
    <section id="about" className="py-10 bg-purple-50">
        <div className="container mx-auto p-4 md:p-6 lg:p-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4 text-black ">About Oxygen Foundation</h2>
            <p className="text-sm lg:text-md text-black text-center mb-5">Oxygen Foundation is a non-governmental, non-profit organization committed to building healthier, stronger, and more empowered communities. Our mission is to inform, impact, and inspire individuals—especially young people—through education, healthcare support, social empowerment, and community outreach. From rural medical interventions to awareness campaigns on hygiene, abuse prevention, and youth development, Oxygen Foundation is driven by the belief that every life deserves a chance to breathe freely, grow fully, and thrive abundantly. We collaborate with passionate volunteers, capable medical teams, and like-minded partners to deliver life-changing programs, including: Free medical outreaches (health checks, supplies, supplements, and glasses distribution) Educational and awareness campaigns on menstrual hygiene, self-esteem, and body positivity Advocacy against abuse and social injustice Grassroots empowerment projects to uplift vulnerable communities</p>
             <Link href="/about-us" className="bg-purple-500 p-2 cursor-pointer">Read More</Link>
             </div>
            
    </section>
    );
}

export default About;