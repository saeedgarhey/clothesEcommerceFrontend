import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Sidebar from '../../common/Sidebar'
import Layout from '../../common/Layout'
import { useForm } from 'react-hook-form'
import { adminToken, apiurl13 } from '../../common/http'
import axios from 'axios'
import { toast } from 'react-toastify'
import Loader from '../../common/Loader'

const Create = () => {

  const [loading,setLoading] = useState(false);
  const [disabeld,setDesabeld] =useState(false);

  const navegate = useNavigate();
 const headers={
        Authorization: `Bearer ${adminToken()}`,
        "Content-Type": "application/json",
  };
  const {
     register,
     handleSubmit,
     watch,
     formState: { errors },
   } = useForm();

   const saveBrand = async (data) =>{
    //console.log(data)
    setLoading(true);
    setDesabeld(true);
    try{
        const res= await axios.post(apiurl13,data,{headers});
             //console.log(res.data);
             const result=res.data;
             if(result.status===200)
             {
              toast.success(result.message);
              setLoading(false);
              setDesabeld(false);
              navegate('/admin/brands');

             }
    }catch(err){
      setLoading(false);
            const errorMessage=(err.response?.data || err.message );
                    toast.error(errorMessage.message);
            

    }
   }
  return (
     <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Brands / Create</h4>
            <Link to="/admin/brands" className="btn btn-primary btn-lg px-5 mb-3">
              Back
            </Link>
          </div>
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
                <div className="card shadow border-0 ">
                  {loading && <Loader/>}
                    <div className="card-body p-4">
                      <form onSubmit={handleSubmit(saveBrand)} >
                         <div className='mb-3'>
                            <label className='form-label ' htmlFor="">Name</label>
                            <input  {...register("name",{
                              required:"name of brand is required",
                              minLength:{value:3,message:"brand  name must be at least 3 characters long."},
                              maxLength:{value:30,message:"brand  name must be at most 30 characters long."},
                              pattern:{
                                 value:/^[A-Za-z\s]+$/i,
                                 message:"Invalid brand name",
                              }
                            })}  type="text" className={`form-control ${errors.name && 'is-invalid'}`} placeholder='Brand Name' />
                            {errors.name && (
                                    <span className="invalid-feedback text-danger">{errors.name.message}</span>
                                )}
                         </div>
                             
                         <div className='mb-3'>
                             <label className='form-label ' htmlFor="">Status</label>
                             <select  {...register("status", { required:"status is required."})} className={`form-select ${errors.status && 'is-invalid' }`}>
                              <option value="">select Status</option>
                              <option value="1">Active</option>
                              <option value="0">Block</option>
                             </select>
                             {errors.status && (
                                <span className="invalid-feedback text-danger">{errors.status.message}</span>
                            )}
                         </div>
                          <button disabled={disabeld}  className="btn btn-primary mt-3">Create</button>
                      </form>
                        </div>

                </div>
            </div>
        </div>
      </div>
    </Layout>
  )
}

export default Create