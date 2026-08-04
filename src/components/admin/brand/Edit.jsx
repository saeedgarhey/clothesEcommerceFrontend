import React, { useEffect, useState } from 'react'
import Layout from '../../common/Layout'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Sidebar from '../../common/Sidebar'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { adminToken, apiurl14, apiurl15 } from '../../common/http'
import { toast } from 'react-toastify'
import Loader from '../../common/Loader'

const Edit = () => {
const [loading,setLoading]=useState(false);
const [disabeld,setDesabeld]=useState(false);
const navigate=useNavigate();
const headers = {
      Authorization: `Bearer ${adminToken()}`,
      "Content-Type": "application/json",
    };

const params=useParams();
  const {
       register,
       handleSubmit,
       watch,
       reset,
       formState: { errors },
     } = useForm({
      defaultValues:{
        name:'',
        status:''
      }

     });

     useEffect(()=>{
      const fetchData = async () => {
        try{
           const response = await axios.get(apiurl15 + "/" + params.id ,{headers});
           const result = response.data;
           console.log(result);
           reset({
            name: result.data.name,
            status:result.data.status
           });
        }catch(err){

        }
        
      }
   fetchData();
     },[params.id,reset]);

     const updateBrand = async (data)=>{
          console.log(data);
          setLoading(true);
          setDesabeld(true);
          try{
              const response= await axios.put(apiurl14 + "/" + params.id,data,{headers});
              console.log(response.data);
              const result=response.data;
              if(result.status===200){
                  toast.success(result.message)
                  setLoading(false);
                  setDesabeld(false);
                  navigate("/admin/brands")
              }else{
                console.log("something went wrong");
              }
          }catch(err){
            const errorMessage = (err.response?.data || err.message);
                 toast.error(errorMessage.message);
          }

     }
  return (
    <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Edit/Brand</h4>
            <Link to="/admin/brands" className="btn btn-primary btn-lg px-5 mb-3">
              Back
            </Link>
          </div>
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
                <div className="card shadow border-0 ">
                    <div className="card-body p-4">
                      {loading && <Loader/>}
                      <form onSubmit={handleSubmit(updateBrand)}>
                      <div className='mb-3'>
                        <label className='form-label' htmlFor="">Name</label>
                         <input {...register("name",{
                          required:"name of brand is required",
                          minLength:{value:3,message:"brand name must be at least 3 characters long."},
                          maxLength:{value:30,message:"brand name must be at least 3 characters long."},
                          pattern:{
                             value:/^[A-Za-z\s]+$/i,
                             message:"Invalid brand name"
                          }
                         })} type="text" placeholder='Brand Name' className={`form-control ${errors.name && 'is-invalid' }`}/>
                         {errors.name && (<span className='invalid-feedback text-danger'>{errors.name.message}</span>) }
                      </div>

                      <div className='mb-3'>
                         <label className='form-label' htmlFor="">Status</label>
                         <select {...register("status",{required:"status of brand is required"})}  className={`form-select ${errors.status && "is-invalid"}`}>
                          <option value="">Select Status</option>
                          <option value="1">Active</option>
                          <option value="0">Block</option>
                         </select>
                         {errors.status && (<span className='invalid-feedback text-danger'>{errors.status.message}</span>) }
                      </div>
                      <button disabled={disabeld} className='btn btn-primary'>Update</button>
                         </form>
                        </div>

                </div>
            </div>
        </div>
      </div>
    </Layout>
  )
}

export default Edit