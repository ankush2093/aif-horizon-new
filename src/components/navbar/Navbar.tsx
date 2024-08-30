// "use client";
// import React, { useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { FaBars, FaTimes } from "react-icons/fa";

// const Navbar = () => {
//   const [nav, setNav] = useState(false);

//   return (
//     <header className="bg-blue-800 shadow-md fixed top-0 w-full z-50">
//       <div className="container mx-auto flex justify-between items-center py-4 px-6">
//         <div className="flex items-center">
//           <div className="relative w-44 h-11 mr-4">
//             <Image
//               src="/assets/web-img/logo.png"
//               alt="School Logo"
//               fill
//               style={{ objectFit: "contain" }}
//             />
//           </div>
//         </div>

//         <nav className="hidden md:flex space-x-8 text-lg">
//           <Link href="/" passHref>
//             <div className="flex items-center">
//               <i
//                 style={{ color: "#8dc63f", fontSize: "14px" }}
//                 className="fa-solid fa-house-user mr-2"
//               />
//               <span
//                 style={{
//                   color: "#8dc63f",
//                   fontSize: "14px",
//                   fontWeight: "bolder",
//                 }}
//               >
//                 HOME
//               </span>
//             </div>
//           </Link>

//           <Link href="/directormessage" passHref>
//             <div className="flex items-center text-purple-500 hover:text-purple-700">
//               <i
//                 style={{ fontSize: "14px", color: "#92278f" }}
//                 className="fa-solid fa-user mr-2"
//               ></i>
//               <span
//                 style={{
//                   color: "#92278f",
//                   fontSize: "14px",
//                   fontWeight: "bolder",
//                 }}
//               >
//                Interships
//               </span>
//             </div>
//           </Link>

//           <Link href="/Event" passHref>
//             <div className="flex items-center hover:text-orange-700">
//               <i
//                 style={{
//                   color: "#ff5200",
//                   fontSize: "14px",
//                   fontWeight: "bolder",
//                 }}
//                 className="fa-solid fa-book mr-2"
//               ></i>
//               <span
//                 style={{
//                   color: "#ff5200",
//                   fontSize: "14px",
//                   fontWeight: "bolder",
//                 }}
//               >
//                Blogs
//               </span>
//             </div>
//           </Link>

//           <Link href="/Contactus" passHref>
//             <div className="flex">
//               <i
//                 style={{ color: "#00bfff" }}
//                 className="fa-solid fa-location-dot mr-2 py-1"
//               ></i>
//               <span
//                 style={{
//                   color: "#00bfff",
//                   fontSize: "14px",
//                   fontWeight: "bolder",
//                 }}
//               >
//                About Us
//               </span>
//             </div>
//           </Link>
//         </nav>

//         <div
//           onClick={() => setNav(!nav)}
//           className="cursor-pointer md:hidden z-10"
//         >
//           {nav ? <FaTimes size={30} /> : <FaBars size={30} />}
//         </div>

//         {nav && (
//           <nav
//             style={{ marginTop: "-0.3rem" }}
//             className="md:hidden absolute top-20 left-0 w-full bg-green-300 flex flex-col items-start shadow-md z-10"
//           >
//             <Link href="/" passHref>
//               <div
//                 onClick={() => setNav(false)}
//                 className="flex items-center py-4 w-full border-b-2 border-gray-200 px-6"
//                 style={{ width: "100vw" }}
//               >
//                 <i
//                   style={{ color: "#8dc63f", fontSize: "14px" }}
//                   className="fa-solid fa-house-user mr-2"
//                 />
//                 <span
//                   style={{
//                     color: "#8dc63f",
//                     fontSize: "14px",
//                     fontWeight: "bolder",
//                   }}
//                 >
//                   HOME
//                 </span>
//               </div>
//             </Link>

//             <Link href="/directormessage" passHref>
//               <div
//                 onClick={() => setNav(false)}
//                 className="flex items-center py-4 w-full border-b-2 border-gray-200 px-6"
//                 style={{ width: "100vw" }}
//               >
//                 <i
//                   style={{ fontSize: "14px", color: "#92278f" }}
//                   className="fa-solid fa-user mr-2"
//                 ></i>
//                 <span
//                   style={{
//                     color: "#92278f",
//                     fontSize: "14px",
//                     fontWeight: "bolder",
//                   }}
//                 >
//                   DIRECTOR'S MESSAGE
//                 </span>
//               </div>
//             </Link>

//             <Link href="/Event" passHref>
//               <div
//                 onClick={() => setNav(false)}
//                 className="flex items-center py-4 w-full border-b-2 border-gray-200 px-6"
//                 style={{ width: "100vw" }}
//               >
//                 <i
//                   style={{
//                     color: "#ff5200",
//                     fontSize: "14px",
//                     fontWeight: "bolder",
//                   }}
//                   className="fa-solid fa-book mr-2"
//                 ></i>
//                 <span
//                   style={{
//                     color: "#ff5200",
//                     fontSize: "14px",
//                     fontWeight: "bolder",
//                   }}
//                 >
//                   EVENT
//                 </span>
//               </div>
//             </Link>

//             <Link href="/Contactus" passHref>
//               <div
//                 onClick={() => setNav(false)}
//                 className="flex items-center py-4 w-full border-b-2 border-gray-200 px-6"
//                 style={{ width: "100vw" }}
//               >
//                 <i
//                   style={{ color: "#00bfff" }}
//                   className="fa-solid fa-location-dot mr-2 py-1"
//                 ></i>
//                 <span
//                   style={{
//                     color: "#00bfff",
//                     fontSize: "14px",
//                     fontWeight: "bolder",
//                   }}
//                 >
//                   CONTACT US
//                 </span>
//               </div>
//             </Link>
//           </nav>
//         )}
//       </div>
//     </header>
//   );
// };

// export default Navbar;



import React from 'react'

const Navbar = () => {
  return (
    <div>Navbar</div>
  )
}

export default Navbar