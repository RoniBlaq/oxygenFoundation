import React from 'react';
import Link from 'next/link';

function Faq () {

    return (
      <Link href="/faqs">
    <button className="fixed bottom-5 right-5 bg-purple-500 hover:bg-purple-100 text-white font-bold py-2 px-4 rounded">FAQS</button>
    </Link>
    );
}

export default Faq;
