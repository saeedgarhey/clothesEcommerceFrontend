import React, { useEffect } from 'react'
import Layout from '../../common/Layout'
import Sidebar from '../../common/Sidebar'
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { adminToken, apiurl91, apiurl92 } from '../../common/http';
import { toast } from 'react-toastify';

const Shipping = () => {

    const {
        register,
        handleSubmit,
        watch,
        reset,
        setError,
        formState: { errors },
      } = useForm({
        defaultValues: {
         shipping_charge: "",
          
        },
      });


      const fetchShipping = async () =>{
        try{
           const res = await axios.get(apiurl91,{
            headers:{
             Authorization:`Bearer ${adminToken()}`
            },
        });
        console.log(res.data);
        const result =res.data;
        if(result.status === 200){
            reset({
                shipping_charge:result.data.shipping_charge,
            });
        }
        }catch(err){
             console.log('something went wrong');
        }
      }
      useEffect(()=>{
        fetchShipping();
      },[reset]);

      const updateShipping = async (data) => {
        console.log(data);
        try{
            const res = await axios.post(apiurl92,data,{
                headers:{
                 Authorization:`Bearer ${adminToken()}`,
                },
            });
            console.log(res.data);
            const result= res.data;
            if(result.status === 200){
                toast.success(result.message);
            }
            
        }catch(err){
                console.log('something went wrong');
            }
       
      }
  return (
    <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Shipping</h4>
            {/* <Link to="" className="btn btn-primary btn-lg px-5 mb-3">
              Button
            </Link> */}
          </div>
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
             <form onSubmit={handleSubmit(updateShipping)}>
                <div className="card shadow border-0 ">
                    <div className="card-body p-4">
                        <div className="mb-3">
                            <label className='form-label' htmlFor="shipping">shipping charge</label>
                            <input {...register('shipping_charge',{
                                required:"shipping-charge is required",
                                maxLength:{
                                    value:3,
                                    message:'max length 3 digits'
                                },
                                minLength:{
                                    value:1,
                                    message:'min length 1 digit'
                                },
                                pattern:{
                                    value: /^[0-9]+$/,
                                    message: "Only numbers are allowed"
                                }

                            })} className={`form-control ${errors.shipping_charge && 'is-invalid'}`} type="number" id='shipping' placeholder='Enter Your Shipping Value'/>
                            {errors.shipping_charge && <span className='invalid-feedback text-danger'>{errors.shipping_charge.message}</span>}
                        </div>
                        </div>
                </div>
                <button className='btn btn-lg btn-primary mt-2'>Update</button>
                        </form>
            </div>
        </div>
      </div>
    </Layout>
  )
}

export default Shipping