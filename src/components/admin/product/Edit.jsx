
import React, { useEffect, useState, useRef, useMemo } from "react";
import Layout from '../../common/Layout';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Sidebar from '../../common/Sidebar';

import JoditEditor from 'jodit-react';
import axios from 'axios';
import { adminToken, apiurl1, apiurl11, apiurl21 } from '../../common/http';
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const Edit = ({ placeholder }) => {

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
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: '',
      category: '',
      brand: '',
      short_description: '',
      description: '',
      price: '',
      compare_price: '',
      sku: '',
      barcode: '',
      qty: '',
      status: '',
      is_featured: '',
    }
  });

const params = useParams();

   const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  


   const [productImage, setProductImage] = useState([]);
    const [sizes, setSizes] = useState([]);

    const [SizesCheked,setSizesCheked] = useState([]);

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


  const featchSizes = async () => {
  try { 
    const response = await axios.get(`http://cothesecommercebackend.test/api/sizes`, {
      headers: { 
        Authorization: `Bearer ${adminToken()}`,
      },
    });
    const result = response.data;
    console.log(result);
    if (result.status === 200) {
      console.log(result.data);
      setSizes(result.data);
  
    } 
  } catch (err) {
    console.error("Error fetching sizes:", err);
  }
}

   

  useEffect(() => {
    const featchProduct = async () => {
      try {
        const response = await axios.get(`${apiurl21}/${params.id}`, 
          { headers: {
            Authorization: `Bearer ${adminToken()}`,
          }});
        const result = response.data;
        console.log(result);
        reset({
          title: result.data.title,
          category: result.data.category_id,
          brand: result.data.brand_id,
          short_description: result.data.short_description,
          description: result.data.description,
          price: result.data.price,
          compare_price: result.data.compare_price,
          sku: result.data.sku,
          barcode: result.data.barcode,
          qty: result.data.qty,
          status: result.data.status,
          is_featured: result.data.is_featured,
        })
        setContent(result.data.description);
        setProductImage(result.data.product_images);
        setSizesCheked(result.productSizes);
      } catch (err) {
        console.error("Error fetching product:", err);
      }
    };
    featchProduct();
    fetchCategories();
    fetchBrands();
    featchSizes();
  }, [params.id,reset]);

  

const  removeImage = async (imageId)  =>{
  const confirmDelete = window.confirm('are you sure to delete this image ?');
  if(confirmDelete){
try{
  const res = await axios.delete(`http://cothesecommercebackend.test/api/delete-Product-Image/${imageId}`, {
      headers: {
        Authorization: `Bearer ${adminToken()}`   
      },
    });
  const result = res.data;
  console.log(result);
   if(result.status===200)
   {
    toast.success(result.message);
    const newProductImages = productImage.filter(img => img.id !== imageId);
     setProductImage(newProductImages);
   }
}catch{
toast.error(result.message);
}
  }
}





  const handelFile= async (e)=>{
  const formData=new FormData();
  const file=e.target.files[0];
  formData.append('image',file);
  formData.append('product_id',params.id);
 // setDisabled(true);
  try {
    const res = await axios.post('http://cothesecommercebackend.test/api/save-product-image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${adminToken()}`,   
        
      },
    });
    
    console.log(res.data); 
    const result=res.data;
    if(result.status===200){
      
        setProductImage((prev) => [...prev, result.data]);
       
    } 
    setDisabled(false);
    
    e.target.value = "";   // Clear the file input

  } catch (err) {
    const result=err.response.data;
   toast.error(result.message);
  }
   e.target.value = "";   // Clear the file input

  }

const updateDefaultImage = async(prodimage) => {
  try {
    const res = await axios.post(`http://cothesecommercebackend.test/api/update-product-default-image`, {
      image: prodimage,
      product_id: params.id,
    },
      
      
     {
      headers: {
        Authorization: `Bearer ${adminToken()}`,
        
      }
    });
    console.log(res.data);
    const result = res.data;
    console.log(result);
    if (result.status === 200) {
      toast.success(result.message);
    }
  } catch (err) {
   toast.error(err?.response?.data?.message || "Failed to update default image");
  }
}


const UpdateProduct = async (data) => {
  data.description = content;
  console.log(data);
  try {
    const res = await axios.put(`http://cothesecommercebackend.test/api/products/${params.id}`, data, {
      headers: {
        Authorization: `Bearer ${adminToken()}`,
      },
    });
    console.log(res.data);
    const result = res.data;
    console.log(result);
    if (result.status === 200) {
      toast.success(result.message);
      setTimeout(() => {
        navigate("/admin/products");
      }, 1500);
    }
  } catch (err) {
   toast.error(err?.response?.data?.message || "Failed to update product");
  }
}




  return (
   <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Products / Edit</h4>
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
            <form onSubmit={handleSubmit(UpdateProduct)}>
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
                        required: "ProductTitle is required",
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
                  <div className="row mb-3">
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
                  </div>
                   

                 <div className="mb-4 border p-3 fs-5">
                    <label htmlFor="" className="form-label">
                          Sizes
                        </label>
                   {sizes && sizes.map((size) => (
                 <div className="form-check-inline ps-4 fs-5 " key={size.id}>
                    <input {...register("sizes")} className="form-check-input" type="checkbox" value={size.id} id={`${size.id}`}
                    checked={SizesCheked.includes(size.id)}
                    onChange={(e)=>{
                           if(e.target.checked){
                                 setSizesCheked([...SizesCheked,size.id])
                           }else{
                               setSizesCheked(SizesCheked.filter(sid=>size.id != sid))
                           }
                    }}
                     />
                    <label className="form-check-label " htmlFor={`${size.id}`}>
                       {size.name}
                    </label>
                    </div>
                    ))}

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
                    {productImage?.length > 0 && productImage.map((prodimage)=>{
                      return (
                      <div className="col-md-3 mb-3" key={prodimage.id}>
                        <div className="card shadow border-0 ">
                          <img src={prodimage.image_url} alt="Gallery"/>
                          <button type="button" className="btn btn-danger mb-1" onClick={() => removeImage(prodimage.id)}>Remove</button>
                          <button type="button" className="btn btn-secondary " onClick={() => updateDefaultImage(prodimage.image)}>Set as Default</button>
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
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                    {errors.is_featured && (
                      <span className="invalid-feedback text-danger">
                        {errors.is_featured.message}
                      </span>
                    )}
                  </div>
              </div>
            </div>
              <button disabled={disabled} className="btn btn-primary mt-3 mb-3">Update</button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Edit