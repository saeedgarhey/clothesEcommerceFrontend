import React, { useEffect, useState } from 'react'
import eleven from "../../assets/images/eleven.jpg";
import axios from 'axios';
import { apiurl32 } from './http';
import { Link } from 'react-router-dom';
const FeaturedProducts = () => {

    const [featuredProducts,setFeaturedProducts]= useState([]);

  const fetchFeatcherdProducts = async () =>{
    try{
         const res = await axios.get(apiurl32);
         console.log(res.data)
         const result=res.data;
         console.log(result)
         if(result.status===200){
          setFeaturedProducts(result.data);
         }
    }catch{
        console.log(res.data.message);
    }
  }

  useEffect(()=>{
    fetchFeatcherdProducts();
  },[])
  return (
   <section className="section-2 py-5">
               <div className="container">
                 <h2>Featured Products </h2>
                 <div className="row mt-4">
                  {featuredProducts.map((featuredProduct)=>(
                   <div className="col-md-3 col-6 mb-3 text-center" key={featuredProduct.id}>
                     <div className="product-card border-0">
                       <div className="product-image">
                        <Link to={`/product/${featuredProduct.id}`}> <img src={featuredProduct.image_url} alt="" className="w-100 " /> </Link>
                       </div>
                       <div className="card-body pt-3">
                         <Link to={`/product/${featuredProduct.id}`}>{featuredProduct.title}</Link>
                       </div>
                       <div className="price">
                         {featuredProduct.price} <span className="text-decoration-line-through ms-2">{featuredProduct.compare_price}</span>
                       </div>
                     </div>
                   </div>
                   ))}
                 </div>
               </div>
             </section>
  )
}

export default FeaturedProducts