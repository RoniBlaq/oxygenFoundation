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
  url:"/images/img1.jpg",
  caption:"Image 1"
},
{
  id: 2,
  url:"/images/img12.jpg",
  caption:"Image 2"
},
{
  id: 3,
  url:"/images/img3.jpg",
  caption:"Image 3"
},
{
  id: 4,
  url:"/images/img4.jpg",
  caption:"Image 4"
},
{
  id: 5,
  url:"/images/img5.jpg",
  caption:"Image 5"
},
{
  id: 6,
  url:"/images/img6.jpg",
  caption:"Image 6"
},
{
  id: 7,
  url:"/images/img7.jpg",
  caption:"Image 7"
},

{
  id: 8,
  url:"/images/img8.jpg",
  caption:"Image 8"
},
{
  id: 9,
  url:"/images/img9.jpg",
  caption:"Image 9"
},

{
  id: 10,
  url:"/images/img10.jpg",
  caption:"Image 10"
},

{
  id: 11,
  url:"/images/img11.jpg",
  caption:"Image 11"
},
{
  id: 12,
  url:"/images/img2.jpg",
  caption:"Image 12"
},

{
  id: 13,
  url:"/images/img13.jpg",
  caption:"Image 13"
},

{
  id: 14,
  url:"/images/img14.jpg",
  caption:"Image 14"
},

{
  id: 15,
  url:"/images/img15.jpg",
  caption:"Image 15"
},

{
  id: 16,
  url:"/images/img16.jpg",
  caption:"Image 16"
},

{
  id: 17,
  url:"/images/img17.jpg",
  caption:"Image 17"
},

{
  id: 18,
  url:"/images/img18.jpg",
  caption:"Image 18"
},

{
  id: 19,
  url:"/images/img19.jpg",
  caption:"Image 19"
},
{
  id: 20,
  url:"/images/img20.jpg",
  caption:"Image 20"
}
];


const [currentPage, setCurrentPage] = useState(1);
const imagesPerPage =2;
const indexOfLastImage = currentPage * imagesPerPage;
const indexOfFirstImage = indexOfLastImage - imagesPerPage;
const currentImages = images.slice(indexOfFirstImage, indexOfLastImage);
const paginate = (pageNumber) => setCurrentPage(pageNumber);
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

       <div className="container mx-auto p-4 max-w-6xl">
        <h1 className="text-4xl font-bold mb-8 text-gray-400 text-center">Gallery</h1>
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
       {currentImages.map((image) => (
        <div key={image.id} className="group relative h-64 w-full overflow-hidden rounded-lg shadow-lg">
          <Image src={image.url} alt={image.caption} layout="fill" className=" object-cover transition-transform duration-300 group-hover:scale-110"/>
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent text-white">
          <p className="text-lg font-bold mt-2">{image.caption}</p>
          </div>
        </div>
       ))}
       </div>
       <div className="flex justify-center mt-4">
        {Array(Math.ceil(images.length  / imagesPerPage)).fill().map((_, i) =>(
          <button key={i+1} onClick={() => paginate(i+1)} className={`mx-1 px-2 py-2 rounded ${
            currentPage === i+1
            ? 'bg-blue-500 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}>
            {i+1}
          </button>
        ))}
       </div>
       </div>

    );
}
export default Gallery;