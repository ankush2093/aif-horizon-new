// import { log } from 'console';
// import React from 'react'
// import Products from './Products';
// import {getSingleProduct} from '../helpers/index'

// const products =getSingleProduct;


// export default async function ProductMain() {
   
//   return (
//     <main>
//       <Products products={products}/>
//     </main>
//   )
// }


import React from 'react';
import Products from './Products';
import { getData } from '@/helpers/index';

export default async function ProductMain() {
  const products = await getData(); // Fetch all products

  return (
    <main>
      <Products products={products} /> {/* Pass the fetched products */}
    </main>
  );
}
