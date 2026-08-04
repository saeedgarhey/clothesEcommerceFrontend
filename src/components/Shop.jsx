import React, { useEffect, useState } from "react";
import Layout from "./common/Layout";
import eight from "../assets/images/eight.jpg";
import { Link, useSearchParams } from "react-router-dom";
import axios from 'axios';
import { apiurl33, apiurl34, apiurl35 } from "./common/http";


const Shop = () => {

  const [categories,setCategories] = useState([]);
  const [brands,setBrands]= useState([]);
  const [products,setProducts] = useState([]);

  const [SearchParams,setSearchParams] = useSearchParams();
  const [catCheked,setCatCheked] = useState(()=>{
    const category = SearchParams.get('category');
    return category ? category.split(',') : [] ;
  });

   const [BrandCheked,setBrandCheked] = useState(()=>{
    const brand = SearchParams.get('brand');
    return brand ? brand.split(',') : [] ;
  });
  
const featchCategories = async () => {
    try{
      const res = await axios.get(apiurl33);
      console.log(res.data);
     const result = res.data;
      if(result.status === 200){
        setCategories(result.data);
      }
      

    }catch{
       console.log('some thing went wrong');
    }
  }

  const featchBrands = async ()=>{
    try{
      const res = await axios.get(apiurl34);
         console.log(res.data);
         const result = res.data;
         if(result.status===200){
          setBrands(result.data)
         }
    }catch{

    }
  }


  const handelCategory = (e)=>{
    const {checked,value} = e.target;
    if(checked){
      setCatCheked(pre=>[...pre,value])
    }else{
      setCatCheked(catCheked.filter(id=> id != value))
    }
  }

  const handelBrand = (e) => {
    const {checked,value} = e.target;
    if(checked){
      setBrandCheked(pre=>[...pre,value]);
    }else{
      setBrandCheked(BrandCheked.filter(id=> id != value));
    }

  }

  const featchProducts = async () =>{
   // console.log(catCheked);
   // console.log(BrandCheked);
    const search = [];
    let params = '';
    if(catCheked.length > 0 ){
      search.push(['category', catCheked]);
    }
    if(BrandCheked.length > 0){
      search.push(['brand',BrandCheked]);
    }

    if(search.length > 0){
      params = new URLSearchParams(search);
      // console.log(params.toString());
      setSearchParams(params);   
    }else{
      setSearchParams([]);
    }
   
  try{
      
       const res = await axios.get(apiurl35 +'?'+ params );
       console.log(res);
       const result= res.data;
       console.log(result);
       if(result.status===200){
          setProducts(result.data);
       }
      
  }catch{
      console.log('something went wrong');
  }
}


useEffect(()=>{
featchCategories();
featchBrands();
featchProducts();
},[catCheked,BrandCheked])


  return (
    <Layout>
      <div className="container">
        <nav aria-label="breadcrumb" className="py-4">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <a href="#">Home</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Shop
            </li>
          </ol>
        </nav>

        <div className="row">
          <div className="col-md-3">
            <div className="card shadow border-0 mb-3">
              <div className="card-body p-4">
                <h3 className="mb-3">Categories</h3>
                <ul>
                  {categories.map((category)=>(
                  <li className="mb-2" key={category.id}>
                    <input  defaultChecked={SearchParams.get('category') ?  SearchParams.get('category').includes(category.id) : false }
                     type="checkbox" id={category.id} value={category.id} onClick={handelCategory} />
                    <label className="ps-2" htmlFor={category.id}  style={{ cursor: "pointer" }}>
                      {category.name}
                    </label>
                  </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card shadow border-0 mb-3">
              <div className="card-body p-4">
                <h3 className="mb-3">Brands</h3>
                <ul>
                  {brands.map((brand)=>(
                  <li className="mb-2" key={brand.id}>
                    <input  defaultChecked={SearchParams.get('brand') ?  SearchParams.get('brand').includes(brand.id) : false }
                     type="checkbox" id={brand.id} value={brand.id}  onClick={handelBrand}/>
                    <label className="ps-2" htmlFor={brand.id}  style={{ cursor: "pointer" }}>
                     {brand.name}
                    </label>
                  </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="col-md-9">
            <div className="row pb-5">
              {products.map((product)=>(
              <div className="col-md-4 col-6" key={product.id}>
                <div className="product-card border-0">
                  <div className="product-image">
                 <Link to={`/product/${product.id}`}>  <img src={product.image_url} alt="" className="w-100 " />  </Link>
                  </div>
                  <div className="card-body pt-3">
                    <Link to={`/product/${product.id}`}>{product.title}</Link>
                  </div>
                  <div className="price">
                    ${product.price}{" "}
                    <span className="text-decoration-line-through">${product.compare_price}</span>
                  </div>
                </div>
              </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Shop;
