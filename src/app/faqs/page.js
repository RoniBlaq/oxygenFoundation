'use client';
import React, { useState } from 'react';
import FaqNavbar from '@/components/FaqNavbar';
function FAQItem({ Q, A }) {
      const [isOpen, setIsOpen] = useState(false);   

    return(
        
        <div className="border-b border-gray-200 py-4">
            <button className="flex justify-between w-full text-left"
                onClick={() => setIsOpen(!isOpen)}>
                    <span className=" text-black">{Q}</span>
                    <span className="text-purple-500">{isOpen ? '-' : '+'}</span>
            </button>
            {isOpen && (
               <p className="mt-2 text-purple-500 pl-0">{A}</p>
            )}
        </div>
    );
}
 
function Faqs() {
    const faqs = [
        {
            Q: 'Q: Why was Oxygen Foundation established?',

            A: 'A: Oxygen Foundation was created to address the urgent social, health, and educational challenges faced by vulnerable individuals and communities, starting from the grassroots. We exist to give hope, restore dignity, and empower lives.',
        },
        {
            Q: 'Q: Where does Oxygen Foundation operate? ',

            A: 'A: While we are based in Nigeria, our programs serve both rural and urban communities, with a focus on areas where access to healthcare, education, and empowerment is limited.',
        },

         
         {
            Q: 'Q: What is the mission of your organization?',

            A: 'A: Our mission at Oxygen Foundation is to inform, impact, and inspire individuals—especially young people—by promoting education, healthcare support, social empowerment, and community development. We are committed to building stronger families, healthier communities, and brighter futures.',
        },
         {
            Q: 'Q: What kind of work does your organization do? ',

            A: 'A: We carry out community outreach programs, medical missions, youth empowerment projects, educational campaigns, and advocacy initiatives. Our focus areas include health, education, abuse prevention, and family empowerment.',
        },
                {
            Q: 'Q: Who benefits from your programs and services?',

            A: 'A: Our initiatives primarily benefit children, youth, families, and underserved communities in both urban and rural areas.',
        },
         {
            Q: 'Q: How can I get involved with your organization?',

            A: 'A: You can get involved by volunteering your skills and time, making donations, or partnering with us to expand our reach. You can also support by spreading the word about our initiatives. Contact us to learn more. Donations and Funding',
        },
         {
            Q: 'Q: How do I donate to your organization?',

            A: 'A: You can donate online through our official website, via direct bank transfer, or by contacting our team for more options.',
        },
         {
            Q: 'Q: How do you use donations?',

            A: 'A: Every donation goes directly into sustaining our programs—such as healthcare outreaches, educational campaigns, youth mentorship, family empowerment, and community development—while a small percentage supports operational costs to keep these projects running effectively. Volunteering and Partnerships',
        },
         {
            Q: 'Q: What programs and services does your organization offer?',

            A: 'A: Our programs include free medical outreach, distribution of health and educational materials, menstrual hygiene and self-esteem campaigns, abuse prevention advocacy, youth mentorship and empowerment, and family support workshops.',
        },
        {
            Q: 'Q: Is Oxygen Foundation a religious or political organization?',

            A: 'A: No. We are a non-governmental, non-profit, and non-political organization. However, we collaborate with religious and community leaders who share our mission to positively impact lives.',
        },
        {
            Q: 'Q: Are my donations tax-deductible?',

            A: 'A: Yes, as a registered non-profit, donations to Oxygen Foundation may qualify for tax deductions depending on local tax regulations. Kindly contact us for specific guidance.',
        },
        {
            Q: 'Q: Can I donate items instead of money?',

            A: 'A: Absolutely. We welcome in-kind donations such as books, medical supplies, educational materials, food items, and hygiene products that directly support our programs',
        },
        {
            Q: 'Q: Can I sponsor a specific project?',

            A: 'A: Yes. Donors can choose to support particular initiatives such as medical outreach, girl-child education, family empowerment, or youth mentorship programs.Volunteering and Partnerships',
        },
        {
            Q: 'Q: Do I need prior experience to volunteer? ',
            A: 'A: No. Everyone is welcome. We match volunteers to roles based on their skills, interests, and passion. Training and orientation are also provided.',
        },
        {
            Q: 'Q: Can international volunteers or organizations work with you?',
            A: 'A: Yes, we welcome international volunteers and partnerships. Together, we can broaden our reach and create global networks of change.',
        },
        {
            Q: 'Q: How long do volunteer opportunities last?',
            A: 'A: Opportunities range from one-day community outreaches to long-term projects. Volunteers may choose what fits their availability.Programs and Services',
        },
        {
            Q: 'Q: How do you select the communities you serve?',
            A: 'A: We identify communities based on need assessments, referrals from local leaders, and requests from groups or individuals. We prioritize underserved areas with little or no access to essential services.',
        },
        {
            Q: 'Q: Do you only work with children and youth?',
            A: 'A: No. While children and youth are at the heart of our mission, we also support parents, families, and entire communities through empowerment and awareness programs.',
        },
        {
            Q: 'Q: How do you support victims of abuse?',
            A: 'A: We provide counseling, connect victims with legal and protective services, and create awareness to prevent abuse. We also advocate for child rights and safe family practices.',
        },
        {
            Q: 'Q: Do you charge beneficiaries for your services?',
            A: 'A: No. All our outreach programs, health checks, educational campaigns, and empowerment initiatives are free for beneficiaries, thanks to the generous support of donors and partners.Impact and Accountability',
        },
    ];
    return(  
        <>
           <FaqNavbar />

        <div className="max-w-full mx-auto p-4 mt bg-gray-50">
            <h2 className="text-2xl text-center font-bold mb-4 text-black">Frequently Asked Questions</h2>
            {faqs.map((faq, index) => (
                <FAQItem key={index} Q={faq.Q} A={faq.A} />
            ))}
        </div>
        </>
    );
}
export default Faqs;