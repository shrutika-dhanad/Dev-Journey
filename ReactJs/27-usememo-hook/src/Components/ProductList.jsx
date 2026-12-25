import React, { useMemo, useState } from 'react'


// const products=[
//     {id:1, name:"bag", price:200},
//     {id:2, name:"sandel" , price:900},
//     {id:3, name:"shoes" , price:500},
//     {id:4, name:"chair" , price:250},
//     {id:5, name:"laptop" , price:600},
//     {id:6, name:"Mobile" , price:7000}
// ]

// const ProductList = () => {
// const [count , setCount]= useState(0)

// const [maxPrice, setMaxPrice]= useState(500);

// const filteredProducts =useMemo(() =>{ 
//     console.log("products List ")
//     return products.filter((prod)=>prod.price <= maxPrice);
// },
//  [maxPrice, products])


//   return (
//     <div>
//         <h1>Product List </h1>


// <h2>Count : {count}</h2>
// <br />
// <button onClick={()=>setCount(count+1)}>couter Button</button>
// <hr />
// <br />

// <h2>maxPrice : {maxPrice}</h2>
// <button onClick={()=>setMaxPrice(maxPrice+50)}>Increase Price</button>


// {filteredProducts.map((prod) => (
//     <p key={prod.id}>
//         {prod.name} - Rs {prod.price}
//     </p>
// ))
// }

//     </div>
//   );
// }

// export default ProductList



// import React from 'react'

const student=[
    {id:11, name:"shrutika", priceOfProduct:600},
    {id:12, name:"tanu", priceOfProduct:20},
    {id:13, name:"manu", priceOfProduct:300},
    {id:14, name:"sanu", priceOfProduct:200},
    {id:15, name:"ranu", priceOfProduct:250},

]

const ProductList = () => {
const [maxPrice , setMaxPrice]= useState(500);
 
const filteredProductList= useMemo((stud) => {
console.log("hello students")
return student.filter((stud)=>stud.priceOfProduct <= maxPrice)
},
 [maxPrice,student])

  return (
    <div>
    <h1>Max Price : {maxPrice}</h1>
    <button onClick={()=>setMaxPrice(maxPrice+ 100)}> Click Me </button>
 {
    filteredProductList.map((stud)=>(

      //  <p key={stud.id}>
      //  {stud.name} -- {stud.priceOfProduct} 

      //  </p>

      <p key={stud.id}> 
      {stud.name}--Rs{stud.priceOfProduct}
      </p>
   
    ))
 }
 
    </div>
  )
}

export default ProductList