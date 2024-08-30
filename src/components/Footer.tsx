// import React from "react";
// import Link from "next/link";

// const Footer = () => {
//   return (
//     <>
//       <footer
//         style={{
//           // backgroundImage: 'url("/assets/web-img/footer-bg.jpg")',
//          backgroundColor:"rgba(187, 211, 255, 0.5)",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           width: "100%",
//           height: "auto",
//         }}
//         className="p-11"
//       >
//         <div className="mx-6 py-10 text-left">
//           <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
//             {/* About School section */}
//             <div>
//               <h6
//                 style={{
//                   color: "#0e2c53",
//                   fontWeight: "600",
//                   fontFamily: "sans-serif",
//                 }}
//                 className="mb-4 flex items-center font-semibold uppercase"
//               >
//                 About AIF Horizon
//               </h6>
//               <p style={{ color: "white", fontSize: "16px" }}>
//                 Adarsh Senior Secondary School offers excellent education,
//                 experienced faculty, and modern facilities, ensuring holistic
//                 development and academic success for students.
//               </p>

//               <div style={{ color: "#707070", fontSize: "16px" }}>
//                 <p>
//                   <i
//                     style={{ color: "#0e2c53", marginTop: "1.2rem" }}
//                     className="fa-solid fa-headphones-simple"
//                   />{" "}
//                  <span className="text-white"> +91 9810254290,9671033290</span>
//                 </p>
//                 <p>
//                   <i
//                     style={{ color: "#0e2c53", marginTop: "1.2rem" }}
//                     className="fa-solid fa-house-chimney"
//                   />{" "}
//                 <span className="text-white">  Adarsh Senior Secondary School, Garhi Bazidpur, Gurugram</span>
//                 </p>{" "}
//                 <br />
//                 <a href="www.adarshseniorsecondaryschool.in">
//                   <i
//                     style={{ color: "#0e2c53", marginTop: "1.2rem" }}
//                     className="fa-solid fa-globe"
//                   />
//                   <span className="text-sm text-white">
//                     {" "}
//                     www.adarshseniorsecondaryschool.in{" "}
//                   </span>
//                 </a>
//               </div>
//             </div>

//             {/* Quick Links section */}
//             <div className="mx-6">
//               <h6
//                 style={{
//                   color: "#0e2c53",
//                   fontWeight: "600",
//                   fontFamily: "sans-serif",
//                 }}
//                 className="mb-4 flex font-semibold uppercase"
//               >
//                 Quick Links
//               </h6>

//               <Link href="/" passHref>
//                 <div>
//                   <i
//                     style={{ color: "#8dc63f", fontSize: "14px" }}
//                     className="fa-solid fa-house-user mr-2"
//                   />
//                   <span
//                     style={{
//                       color: "#8dc63f",
//                       fontSize: "14px",
//                       fontWeight: "bolder",
//                     }}
//                   >
//                     HOME
//                   </span>
//                 </div>
//               </Link>

//               <Link href="/directormessage" passHref>
//                 <div className="mt-8">
//                   <i
//                     style={{ fontSize: "14px", color: "#92278f" }}
//                     className="fa-solid fa-user mr-2"
//                   ></i>
//                   <span
//                     style={{
//                       color: "#92278f",
//                       fontSize: "14px",
//                       fontWeight: "bolder",
//                     }}
//                   >
//                     DIRECTOR'S MESSAGE
//                   </span>
//                 </div>
//               </Link>
//             </div>

//             {/* Useful links section */}
//             <div>
//               <h6
//                 style={{
//                   color: "#0e2c53",
//                   fontWeight: "600",
//                   fontFamily: "sans-serif",
//                 }}
//                 className="mb-4 flex font-semibold uppercase"
//               >
//                 Useful links
//               </h6>
//               <Link href="/Event" passHref>
//                 <div>
//                   <i
//                     style={{
//                       color: "#ff5200",
//                       fontSize: "14px",
//                       fontWeight: "bolder",
//                     }}
//                     className="fa-solid fa-book mr-2"
//                   ></i>
//                   <span
//                     style={{
//                       color: "#ff5200",
//                       fontSize: "14px",
//                       fontWeight: "bolder",
//                     }}
//                   >
//                     EVENT
//                   </span>
//                 </div>
//               </Link>

//               <Link href="/Contactus" passHref>
//                 <div className="mt-8">
//                   <i
//                     style={{ color: "#00bfff" }}
//                     className="fa-solid fa-location-dot mr-2 py-1"
//                   ></i>
//                   <span
//                     style={{
//                       color: "#00bfff",
//                       fontSize: "14px",
//                       fontWeight: "bolder",
//                     }}
//                   >
//                     CONTACT US
//                   </span>
//                 </div>
//               </Link>
//             </div>
            
//             {/* Enquier Now section */}
//             <div className="text-black">
//               <h6
//                 style={{
//                   color: "#0e2c53",
//                   fontWeight: "600",
//                   fontFamily: "sans-serif",
//                 }}
//                 className="mb-4 flex font-semibold uppercase"
//               >
//                 Enquier Now
//               </h6>

//               <form className="p-0 rounded-lg min-w-full">
//                 <div>
//                   <label
//                     className="text-gray-800 font-semibold block my-3 text-md"
//                     htmlFor="name"
//                   ></label>

//                   <input
//                     className="w-full bg-gray-100 px-4 py-2 rounded-lg focus:outline-none"
//                     type="text"
//                     name="name"
//                     id="name"
//                     placeholder="Full Name"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     className="text-gray-800 font-semibold block my-3 text-md"
//                     htmlFor="number"
//                   ></label>
//                   <input
//                     className="w-full bg-gray-100 px-4 py-2 rounded-lg focus:outline-none"
//                     type="number"
//                     name="number"
//                     id="number"
//                     placeholder="Phone Number"
//                   />
//                 </div>
//                 <div>
//                   <label
//                     className="text-gray-800 font-semibold block my-3 text-md"
//                     htmlFor="email"
//                   ></label>
//                   <input
//                     className="w-full bg-gray-100 px-4 py-2 rounded-lg focus:outline-none"
//                     type="text"
//                     name="email"
//                     id="email"
//                     placeholder="Email address"
//                   />
//                 </div>

//                 <div className="flex justify-start">
//                   <button
//                     type="submit"
//                     className="w-30 h-10 mt-6 bg-purple-600 rounded-lg px-4 py-2 text-sm text-white tracking-wide font-semibold font-sans uppercase border-b-4 border-purple-900 group hover:border-b-0"
//                   >
//                     <i className="fa-solid fa-award px-2"></i>
//                     Submit
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       </footer>

//       {/* Copyright section */}
//       <div className="bg-neutral-200 p-6 text-center white:bg-neutral-700">
//         <span className="text-neutral-600">
//           © 2024 All Rights Reserved. Designed by{" "}
//         </span>
//         <a
//           style={{ color: "#92278f" }}
//           className="font-semibold"
//           target="blank"
//           href="https://github.com/ankush2093"
//         >
//           {" "}
//          Ankush Kumar
//         </a>
//       </div>
//     </>
//   );
// };

// export default Footer;




import React from 'react'

export default function Footer() {
  return (
    <div>Footer</div>
  )
}
