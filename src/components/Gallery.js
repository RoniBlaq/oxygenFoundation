'use client';
import React, {useState, useEffect } from 'react';
import Image from 'next/image';

function Gallery () {
//   const [images, setImages] = useState ([]);
//  const [loading, setLoading] = useState([]);
//  const [error, setError] = useState(null);
//   useEffect(() => {
//     const fetchImages = async () => {
//       try{
//       const response = await fetch('');
//       const data = await response.json();
//       setImages(data);
//     }catch (error) {
//       setError(error);
//     } finally {
//       setLoading(false);
//     }
//     };
//     fetchImages();
//   }, []);
//    if (loading) {
//     return <div> loading...</div>;
//    }
//    if (error) {
//     return <div>Error: {error.message}</div>;
//    }

const images =[
{
  id: 1,
  url:"/images/growthng.JPG",
  caption:"Image 1"
},
{
  id: 2,
  url:"/images/hearthand.JPG",
  caption:"Image 2"
},
{
  id: 3,
  url:"/images/helper.JPG",
  caption:"Image 3"
},
{
  id: 4,
  url:"/images/outreach-5.JPG",
  caption:"Image 4"
},
{
  id: 5,
  url:"/images/outreach-7.JPG",
  caption:"Image 5"
},
{
  id: 6,
  url:"/images/outreach-8.JPG",
  caption:"Image 6"
}
];

    return(
      //  <div className="container mx-auto p-4">
      //   <h1 className="text-3xl font-bold mb-4">Gallery</h1>
      //  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      //  {images.map((image) => (
      //   <div key={image.id} className="bg-white rounded-lg shadow-md">
      //     <Image src={image.url} alt={image.caption} width={300} height={300} className=" object-cover"/>
      //     <p className="text-lg font-bold mt-2">{image.caption}</p>
      //   </div>
      //  ))}
      //  </div>
      //  </div>

       <div className="container mx-auto p-4">
        <h1 className="text-4xl font-bold mb-8 text-gray-400 text-center">Gallery</h1>
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
       {images.map((image) => (
        <div key={image.id} className="group relative overflow-hidden rounded-lg shadow-lg">
          <Image src={image.url} alt={image.caption} width={300} height={300}  className="object-cover transition-transform duration-300 group-hover:scale-110"/>
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent text-white">
          <p className="text-lg font-bold mt-2">{image.caption}</p>
          </div>
        </div>
       ))}
       </div>
       </div>

    );
}
export default Gallery;