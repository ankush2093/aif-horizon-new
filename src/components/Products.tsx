// "use client";
// import Link from "next/link";
// import Image from "next/image";
// interface ProductProps {
//   _id: number;
//   title: string;
//   price: number;
//   previousPrice: number;
//   description: string;
//   category: string;
//   image: string;
//   isNew: boolean;
//   brand: string;
//   quantity: number;
// }

// interface Props {
//   products: ProductProps[];
// }

// const Products = ({ products }: Props) => {
//   // console.log(products);
//   return (
//     <div className="max-w-screen-xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-8 py-10 ">
//     {products.map((item) => (
//       <Link href={`/${item._id}`} key={item._id}>
//         <div style={{ backgroundColor: 'rgba(187, 211, 255, 0.5)' }} className="border-[1px] border-gray-300 rounded-md overflow-hidden">
//           <Image
//             src={item.image}
//             width={400}
//             height={400}
//             alt="products item"
//             className="w-full h-auto object-cover"
//             sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
//           />

  
//         <div className="p-2">
//           <p className="text-sm sm:text-base md:text-lg font-medium">{item.title}</p>
//           <p className="text-sm sm:text-base md:text-lg ">Rs {item.price}/Only</p>
//         </div>

//         <div className="flex items-center font-semibold">
//             <button className="uppercse text-xs hover:text-blue-700 duration-200 m-2 h-9 w-36 bg-blue-950 rounded-sm ">Add to Cart</button>
//             <button className="uppercse text-xs hover:text-blue-700 duration-200 m-2 h-9 w-36 bg-blue-950 rounded-sm ">Learn More</button>
//         </div>
//         </div>
//       </Link>
//     ))}
//   </div>
  
  
//   );
// };

// export default Products;


"use client";
import Link from "next/link";
import Image from "next/image";

interface ProductProps {
  _id: number;
  title: string;
  price: number;
  previousPrice: number;
  description: string;
  category: string;
  image: string;
  isNew: boolean;
  brand: string;
  quantity: number;
}

interface Props {
  products: ProductProps[];
}

const Products = ({ products }: Props) => {
  return (
    <div className="max-w-screen-xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-8 py-10 ">
      {products.map((item) => (
        <Link
          href={{
            pathname: "/singleproduct",
            query: { id: item._id }, // Pass the product ID as query
          }}
          key={item._id} // Ensure you provide the key here
        >
          <div
            style={{ backgroundColor: "rgba(187, 211, 255, 0.5)" }}
            className="border-[1px] border-gray-300 rounded-md overflow-hidden"
          >
            <Image
              src={item.image}
              width={400}
              height={400}
              alt="product item"
              className="w-full h-auto object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />

            <div className="p-2">
              <p className="text-sm sm:text-base md:text-lg font-medium">
                {item.title}
              </p>
              <p className="text-sm sm:text-base md:text-lg ">
                Rs {item.price}/Only
              </p>
            </div>

            <div className="flex items-center font-semibold">
              <button className="uppercase text-xs hover:text-blue-700 duration-200 m-2 h-9 w-36 bg-blue-950 text-white rounded-sm">
                Add to Cart
              </button>
              <button className="uppercase text-xs hover:text-blue-700 duration-200 m-2 h-9 w-36 bg-blue-950 text-white rounded-sm">
                Learn More
              </button>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Products;
