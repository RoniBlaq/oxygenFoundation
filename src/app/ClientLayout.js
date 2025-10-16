
'use client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { usePathname } from 'next/navigation';

export default function ClientLayout({ children }) {
const pathname = usePathname();

  return (
      <>
       {pathname !== '/faqs' && <Navbar />}
        {children}
        <Footer />
      </>
  );
}