'use client';
import React, {useState, useEffect} from 'react';
import Image from 'next/image';

function Hero() {

const [showMore, setShowMore] = useState(false);
const handleMore = "Read More";

const [date, setDate] = useState(new Date());

    useEffect(() => {
      setDate(new Date());
    }, []);

    const day = date.getDate();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear()).slice(2);

    return(
    <section id="hero" className=" bg-black h-94 bg-cover bg-center flex items-center justify-between p-4" style={{
      backgroundImage:'url(/images/joining-hands.JPG)',
    }}>
      <div className="text-center lg:ml-10 md:ml-4">
        <h1 className="text-3xl font-bold text-gray-200 font-bold mb-4 animate-fade-in-down w-50">Empowering </h1>
          <p className="text-lg text-gray-200 w-60  lg:w-70  md:w-60 text-opacity-50 animate-fade-in-up">every children through education and awareness.</p>
            <p className="text-sm md:text-sm lg:text-md text-purple-50 w-60 lg:w-80 md:w-70  mb-2">Capacity building for youth and marginalize groups,</p>
              <p className="text-sm md:text-sm lg:text-md w-60 text-purple-50  mb-4">And development-oriented engagement at both community and continental levels.</p>
           <div className="mt-8 flex gap-4">
              <a className="bg-purple-500 text-white text-sm md:text-sm lg:text-sm px-4 py-3 rounded-full hover:bg-transparent hover:border border-purple-500"href="/donation">Donate Now</a>  
                  </div>

                   <div className="text-lg mt-4 w-50">
                <span className="text-purple-500">{day}</span>
                <span className="text-gray-300"> / {month} / {year}</span>
               </div>
               </div>

              
    </section>
    );
}

export default Hero;








//  {showMore && (
//                 <p className="text-sm md:text-sm  text-purple-50 mb-2">Dissemination of accurate and empowering information, promotion of morale and ethical values.</p>
//                )}
//                <button className="bg-transparent border border-purple-900 text-sm hover:bg-purple-500 text-white font-bold py-1 px-2 rounded-full" onClick={() => setShowMore(!showMore)}>
//                {showMore ? "Read Less" : "Read More"}
//                </button>