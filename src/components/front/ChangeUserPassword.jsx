import React, { useState } from 'react'
import Layout from '../common/Layout'
import UserSidebar from '../common/UserSidebar'
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { apiurl110, userToken } from '../common/http';
import { toast } from 'react-toastify';
import Loader from '../common/Loader';

const ChangeUserPassword = () => {

    const [loading,setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
      } = useForm();
       
      const ChangePassword = async (data) =>{
        console.log(data);
        setLoading(true);
        try{
            const res = await axios.post(apiurl110,data,{
                headers:{
                    Authorization:`Bearer ${userToken()}`,
                },
            });
            console.log(res.data);
            const result = res.data;
            if(result.status ===200){
                toast.success(result.message);
                setLoading(false);
            }
    
        }catch (err){
          console.log('something went wrong');
          setLoading(false);
        }
      }



  return (
      <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">My Password</h4>
            {/* <Link to="" className="btn btn-primary btn-lg px-5 mb-3">
              Button
            </Link> */}
          </div>
          <div className="col-md-3">
            <UserSidebar />
          </div>
          <div className="col-md-9">
            {loading && (<Loader/>)}
            <form onSubmit={handleSubmit(ChangePassword)} >
                <div className="card shadow border-0 ">
                    <div className="card-body p-4">
                        <div className="mb-3">
                            <label className='form-label' htmlFor="current_password">Current Password</label>
                            <input {...register('current_password',{
                                required:'current password is required',
                                maxLength:{value:50,message:'max length or charecters must be 50 or less'},
                                minLength:{value:6,message:'min length or charecters must be 6 or less tahn 50 '},
                                pattern:{value: /^(?!.*<|>)(?!.*<script)[A-Za-z\d\s]{6,50}$/,
                                message:"Password must be 6-50 characters, contain letters and numbers, and cannot include <, >."}

                            })} className={`form-control ${errors.current_password && 'is-invalid'}`} type="password" id='current_password' placeholder='Enter your Current Password '/>
                            {errors.current_password && (<span className='invalid-feedback text-danger'>{errors.current_password.message}</span>)}
                        </div>

                        <div className="mb-3">
                            <label className='form-label' htmlFor="new_password">New Password</label>
                            <input {...register('new_password',{
                                required:'new passwordis required',
                                maxLength:{value:50,message:'max length or charecters must be 50 or less'},
                                minLength:{value:6,message:"min length or charecters must be 6 or less tahn 50"},
                                pattern:{value: /^(?!.*<|>)(?!.*<script)[A-Za-z\d\s]{6,50}$/,
                                message:"Password must be 6-50 characters, contain letters and numbers, and cannot include <, >."}
                                
                            })} className={`form-control ${errors.new_password && 'is-invalid'}`} type="password" id='new_password' placeholder='Enter Your New Password' />
                              {errors.new_password && (<span className='invalid-feedback text-danger'>{errors.new_password.message}</span>)}
                        </div>
                        </div>

                </div>
                        <button type='submit' className='btn btn-lg btn-primary mt-2'>Update Password</button>
                </form>
            </div>
        </div>
      </div>
    </Layout>
  )
}

export default ChangeUserPassword