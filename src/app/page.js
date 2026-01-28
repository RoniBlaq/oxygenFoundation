'use client';
import React, {useState } from "react";
import Hero from '@/components/Hero';
 import About from '@/components/About';
import Section from '@/components/Section';
import 'boxicons/css/boxicons.min.css';
import Mission from '@/components/Mission';
import Gallery from '@/components/Gallery';
import Blog from '@/components/Blog';
import Faq from '@/components/Faq';
import Donate from '@/components/Donate';
import Link from 'next/link';
import {useRouter} from 'next/navigation';

export default function Home() {
const router= useRouter();
  return (
    <React.Fragment>
       <Hero/>
        <About/>
       <Section/>
       <Mission/>
       <Gallery/>
       <Blog/>
       <Faq/>
       <Donate/>
      
     
    </React.Fragment>
  );
}

