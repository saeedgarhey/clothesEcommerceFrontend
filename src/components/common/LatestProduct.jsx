import React, { useEffect, useState } from 'react'
import eight from "../../assets/images/eight.jpg";
import axios from 'axios';
import { apiurl31 } from './http';
import { Link } from 'react-router-dom';
const LatestProduct = () => {

  const [latestProducts,setlatestProducts] = useState([]);

const featchLatestProducts = async () => {
   try{
    const res = await axios.get(apiurl31);
    const result=res.data;
    console.log(result);
    
    if(result.status===200){
     setlatestProducts(result.data);
    }

   }catch{
    console.log(res.data.message);

   }
}

useEffect(()=>{
  featchLatestProducts();
},[])


  return (
    <section className="section-2 py-5">
            <div className="container">
              <h2>New Arrivals</h2>
              
                
              <div className="row mt-4">
                {latestProducts.map((latestproduct)=>(
                <div className="col-md-3 col-6 text-center mb-3"  key={latestproduct.id}>
                  
                  <div className="product-card border-0 ">
                    <div className="product-image">
                     <Link to={`/product/${latestproduct.id}`}> <img src={latestproduct.image_url} alt="" className="w-100 " /> </Link>
                    </div>
                    <div className="card-body pt-3">
                      <Link to={`/product/${latestproduct.id}`}>{latestproduct.title}</Link>
                    </div>
                    <div className="price">
                      {latestproduct.price} <span className="text-decoration-line-through ms-2 ">{latestproduct.compare_price}</span>
                    </div>
                  </div>
                  
                </div>
                 ))}
              </div>
             
            </div>
          </section>
  )
}

export default LatestProduct