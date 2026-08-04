import React, { useEffect, useState, useRef, useMemo } from "react";
import Layout from "../../common/Layout";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "../../common/Sidebar";
import { set, useForm } from "react-hook-form";
import { adminToken, apiurl1, apiurl11, apiurl22 } from "../../common/http";
import axios from "axios";
import { toast } from "react-toastify";


import JoditEditor from 'jodit-react';

const Create = ({ placeholder }) => {

// Jodit Editor config
const editor = useRef(null);
	const [content, setContent] = useState('');

	const config = useMemo(() => ({
			readonly: false, // all options from https://xdsoft.net/jodit/docs/,
			placeholder: placeholder || 'Start typings...'
		}),
		[placeholder]
	);




  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors },
  } = useForm();

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [sizes,setSizes] = useState([]);
  const [Gallery, setGallery] = useState([]);
  const [Galleryimages, setGalleryimages] = useState([]);
  

  const [disabled, setDisabled] = useState(false);
  const navigate = useNavigate();

  const fetchCategories = async () => {
    try {
      const response = await axios.get(apiurl1, {
        headers: {
          Authorization: `Bearer ${adminToken()}`,
        },
      });
      console.log(response.data);
      const result = response.data;
      if (result.status === 200) {
        setCategories(result.data);
      } else {
        console.log("something went wrong");
      }

    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  }

  const fetchBrands = async () => {
    try {
      const response = await axios.get(apiurl11, {
        headers: {
          Authorization: `Bearer ${adminToken()}`,
        },
      });
      console.log(response.data);
      const result = response.data;
      if (result.status === 200) {
        setBrands(result.data);
      } else {
        console.log("something went wrong");
      }

    } catch (err) {
      console.error("Error fetching brands:", err);
    }
  }

  const featchsizes = async () =>{
    try{

      const res = await axios.get('http://cothesecommercebackend.test/api/sizes',{
        headers: {
            Authorization: `Bearer ${adminToken()}`
        },
      });
      const result = res.data;
      console.log(result);
      if(result.status === 200){
        setSizes(result.data);
      }

    } catch (err){
          console.error("Error fetching sizes:", err);
    }
  }

   const removeImage = (image) => {
     const newGalleryimages = Galleryimages.filter(img => img !== image);
     setGalleryimages(newGalleryimages);
   }

  useEffect(() => {
    fetchCategories();
    fetchBrands();
    featchsizes();
  }, []);

  const saveProduct = async (data) => {
    setDisabled(true);
    //console.log(data);
    data.description = content;
    data.gallery=Gallery;
     //console.log(data);
    try {
      const res = await axios.post(apiurl22, data, {
        headers: {
          Authorization: `Bearer ${adminToken()}`,    
        },
      });
      console.log(res.data);
      const result=res.data;
      if(result.status===200){
        toast.success(result.message);
        setDisabled(false);
        //navigate("/admin/products");
      } 
    } catch (errors) {
      const result = errors.response.data;
     const formErrors = result.errors;
       Object.keys(formErrors).forEach((field) => {
         setError(field, { message: formErrors[field][0] });
       });
        setDisabled(false);
    }
  }
  const handelFile= async (e)=>{
  const formData=new FormData();
  const file=e.target.files[0];
  formData.append('image',file);
 // setDisabled(true);
  try {
    const res = await axios.post('http://cothesecommercebackend.test/api/temp-images', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${adminToken()}`,    
      },
    });
    console.log(res.data); 
    const result=res.data;
    if(result.status===200){
      // Gallery.push(result.data.id);
      // setGallery(Gallery);
      // Galleryimages.push(result.data.image_url);
      // setGalleryimages(Galleryimages);
        setGallery((prev) => [...prev, result.data.id]);
       // console.log(Gallery);
        setGalleryimages((prev) => [...prev, result.data.image_url]);
       // console.log(Galleryimages);
    } 
    //setDisabled(false);
    
    e.target.value = "";   // Clear the file input

  } catch (err) {
    console.error("Error uploading image:", err);
  }
  }
  return (
    <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Products / Create</h4>
            <Link
              to="/admin/products"
              className="btn btn-primary btn-lg px-5 mb-3"
            >
              Back
            </Link>
          </div>
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <form onSubmit={handleSubmit(saveProduct)}>
            <div className="card shadow border-0 ">
              <div className="card-body p-4">
                
                  <div className="mb-3">
                    <label htmlFor="title" className="form-label">
                      Title
                    </label>
                    <input
                      type="text"
                      className={`form-control ${errors.title && "is-invalid"}`}
                      {...register("title", {
                        required: "Product Title is required",
                        minLength: {
                          value: 3,
                          message:
                            "Product title must be at least 3 characters long.",
                        },
                        maxLength: {
                          value: 100,
                          message:
                            "Product title must be at most 100 characters long.",
                        },
                        pattern: {
                          value: /^[A-Za-z0-9\s]+$/i,
                          message: "Invalid product title",
                        },
                      })}
                      placeholder="Product Title"
                    />
                    {errors.title && (
                      <span className="invalid-feedback text-danger">
                        {errors.title.message}
                      </span>
                    )}
                  </div>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="category" className="form-label">
                          Category
                        </label>
                        <select
                          className={`form-select ${errors.category && "is-invalid"}`}
                          {...register("category", {
                            required: "please select category",
                          })}
                        >
                          <option value="">Select Category</option>
                          {categories && categories.map((category) => (
                            <option key={category.id} value={category.id}>
                              {category.name}
                            </option>
                          ))}
                         
                        </select>
                        {errors.category && (
                          <span className="invalid-feedback text-danger">
                            {errors.category.message}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="brand_id" className="form-label">Brand</label>
                        <select
                          className={`form-select ${errors.brand_id && "is-invalid"}`}
                          {...register("brand", {
                            required: "please select brand",
                          })}
                        >
                          <option value="">Select Brand</option>
                          {brands && brands.map((brand) => (
                            <option key={brand.id} value={brand.id}>
                              {brand.name}
                            </option>
                          ))}
                        </select>
                        {errors.brand_id && (
                          <span className="invalid-feedback text-danger">
                            {errors.brand_id.message}
                          </span>
                        )}
                      </div>
                  </div>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="short_description" className="form-label">
                      short_description
                    </label>
                    <input
                      type="text"
                      className={`form-control ${errors.short_description && "is-invalid"}`}
                      {...register("short_description", {
                        required: "Short description is required",
                        minLength: {
                          value: 10,
                          message:
                            "Short description must be at least 10 characters long.",
                        },
                        maxLength: {
                          value: 255,
                          message:
                            "Short description must be at most 255 characters long.",
                        },
                      })}
                      placeholder="Short Description"
                    />
                    {errors.short_description && (
                      <span className="invalid-feedback text-danger">
                        {errors.short_description.message}
                      </span>
                    )}
                  </div>
                  <div className="mb-3">
                    <label htmlFor="" className="form-label">
                      Description
                    </label>
                        <JoditEditor
		                        	ref={editor}
		                        	value={content}
		                        	config={config}
		                        	tabIndex={1} // tabIndex of textarea
		                        	onBlur={newContent => setContent(newContent)} // preferred to use only this option to update the content for performance reasons

		                        />
                  </div>

                  <div className="row">
                    <h3>Pricing</h3>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="price" className="form-label">
                          Price
                        </label>
                        <input
                          type="number"
                          className={`form-control ${errors.price && "is-invalid"}`}
                          {...register("price", {
                            required: "Price is required",
                            min: {
                              value: 0,
                              message: "Price must be a positive number",
                            },
                          })}
                          placeholder="Price"
                        />
                        {errors.price && (
                          <span className="invalid-feedback text-danger">
                            {errors.price.message}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="compare_price" className="form-label" >
                          Discount Price
                        </label>
                        <input
                          type="number"
                          className={`form-control ${errors.compare_price && "is-invalid"}`}
                          {...register("compare_price", {
                            required: "Discount price is required",
                            min: {
                              value: 0,
                              message: "Discount price must be a positive number",
                            },
                          })}
                          placeholder="Discount Price"
                        />
                        {errors.discount_price && (
                          <span className="invalid-feedback text-danger">
                            {errors.compare_price.message}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <h3>Inventory</h3>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="" className="form-label">
                          Sku
                        </label>
                        <input
                          type="text"
                          className={`form-control ${errors.sku && "is-invalid"}`}
                          {...register("sku", {
                            required: "Sku is required",
                            minLength: {
                              value: 3,
                              message: "Sku must be at least 3 characters long.",
                            },
                          })}
                          placeholder="Sku"
                        />
                        {errors.sku && (
                          <span className="invalid-feedback text-danger">
                            {errors.sku.message}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="barcode" className="form-label">
                          Barcode
                        </label>
                        <input
                          type="text"
                          className={`form-control ${errors.barcode && "is-invalid"}`}
                          {...register("barcode", {
                            required: "Barcode is required",
                            minLength: {
                              value: 3,
                              message: "Barcode must be at least 3 characters long.",
                            },
                          })}
                          placeholder="Barcode"
                        />
                        {errors.barcode && (
                          <span className="invalid-feedback text-danger">
                            {errors.barcode.message}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="qty" className="form-label">
                          Quantity
                        </label>
                        <input
                          type="number"
                          className={`form-control ${errors.qty && "is-invalid"}`}
                          {...register("qty", {
                            required: "Quantity is required",
                            min: {
                              value: 0,
                              message: "Quantity must be a positive number",
                            },
                          })}
                          placeholder="Quantity"
                        />
                        {errors.qty && (
                          <span className="invalid-feedback text-danger">
                            {errors.qty.message}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label htmlFor="status" className="form-label">
                          Status
                        </label>
                        <select
                          className={`form-select ${errors.status && "is-invalid"}`}
                          {...register("status", {
                            required: "Status is required",
                          })}
                        >
                          <option value="">Select Status</option>
                          <option value="1">Active</option>
                          <option value="0">Block</option>
                        </select>
                        {errors.status && (
                          <span className="invalid-feedback text-danger">
                            {errors.status.message}
                          </span>
                        )}
                      </div>
                    </div>
                 
                 
                 
               <div className="mb-3" >
                <label htmlFor="" className="form-label fs-4">
                          Sizes
                        </label>
                       {  sizes && sizes.map((size)=>(
                    <div className="form-check-inline ps-4 fs-5" key={size.id}>
                        <input {...register("sizes")} className="form-check-input" type="checkbox" value={size.id} id={size.id} />
                        <label className="form-check-label" htmlFor={size.id}>
                          {size.name}
                         </label>
                     </div>
                      ))}
               </div>
                  


                  </div>
                     <h3>Gallery</h3>
                  <div className="mb-3">
                    <label htmlFor="" className="form-label">
                      Image URL
                    </label>
                    <input
                    onChange={handelFile}
                      type="file"
                      className="form-control"
                      />
                  </div>
                  <div className="mb-3">
                  <div className="row">
                    {Galleryimages?.length > 0 && Galleryimages.map((image,index)=>{
                      return (
                      <div className="col-md-3 mb-3" key={index}>
                        <div className="card shadow border-0 ">
                          <img src={image} alt="Gallery"/>
                          <button className="btn btn-danger" onClick={() => removeImage(image)}>Remove</button>
                        </div>
                      </div>
                      );
          })}
                  </div>
                  </div>
                  <div>
                    <label htmlFor="is_featured" className="form-label">
                      is_featured
                    </label>
                    <select
                      className={`form-select ${errors.is_featured && "is-invalid"}`}
                      {...register("is_featured", {
                        required: "is_featured is required",
                      })}
                    >
                      <option value="">Select is_featured</option>
                      <option value="1">Yes</option>
                      <option value="0">No</option>
                    </select>
                    {errors.is_featured && (
                      <span className="invalid-feedback text-danger">
                        {errors.is_featured.message}
                      </span>
                    )}
                  </div>
              </div>
            </div>
              <button disabled={disabled} className="btn btn-primary mt-3 mb-3">Create</button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Create;
