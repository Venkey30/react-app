import React, { use, useEffect } from 'react'
import { useParams } from 'react-router-dom';
import { useState } from 'react';

function CategoryProducts() {
    var {cslug}=useParams();
    var [products, setProducts]= useState([]);
        useEffect(()=>{
            fetch(`https://dummyjson.com/products/category/${cslug}`)
            .then((res)=>res.json())
            .then((data)=>{
                // console.log(data);
                setProducts(data.products);
            });
        },[cslug])
  return (
    <div>
        <h1>Category Products</h1>
        <ul>
            {products.map((pr) => (
                <li>{pr.title}</li>
            ))}
        </ul>
    </div>
  );
}

export default CategoryProducts;