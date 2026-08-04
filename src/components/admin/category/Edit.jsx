import React, { useEffect, useState } from 'react'
import Layout from '../../common/Layout'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Sidebar from '../../common/Sidebar'
import { set, useForm } from 'react-hook-form'
import axios from 'axios'
import { adminToken, apiurl1,  } from '../../common/http'
import { toast } from 'react-toastify'
import Loader from '../../common/Loader'

const Edit = () => {
  const navigate = useNavigate();
    const parms = useParams();
    const [loading, setLoading] = useState(false);
    const [disabled, setDisabled] = useState(false);

    const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      status: ''
    }
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(apiurl1 + `/${parms.id}`, {
          headers: {
            'Authorization': `Bearer ${adminToken()}`,
          }
        });
        const result = response.data;
        reset({
          name: result.data.name,
          status: result.data.status
        });
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, [parms.id, reset]);



  //console.log(parms.id);


const updateData = async (data) => {
  setLoading(true);
  setDisabled(true);
  try {
    const response = await axios.put(apiurl1 + `/${parms.id}`, data, {
      headers: {
        'Authorization': `Bearer ${adminToken()}`
      }
    });
    console.log(response.data);
    const result = response.data;
    if (result.status === 200) {
      setLoading(false);
      setDisabled(false);
      toast.success(result.message);
      navigate('/admin/categories');
      
    } else {
      console.log("something went wrong");
    }
  } catch (err) {
    const errorMessage = (err.response?.data || err.message);
    toast.error(errorMessage.message);
  }
};

  return (
    <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Categories / Edit</h4>
            <Link to="/admin/categories" className="btn btn-primary btn-lg px-5 mb-3">
              Back
            </Link>
          </div>
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <form onSubmit={handleSubmit(updateData)}>
                <div className="card shadow border-0 ">
                  {loading && <Loader />}
                    <div className="card-body p-4">
                        <div className="mb-3">
                            <label className="form-label">Name</label>
                            <input  {...register('name',{required:"Name is required",minLength: {value:3,message:"category name must be at least 3 characters long."},
                             maxLength: {value:40,message:"category name must be at most 40 characters long."},
                                pattern:{
                                    value:/^[A-Za-z\s]+$/i,
                                    message:"Invalid category name",
                                },})} type="text" className={`form-control ${errors.name && 'is-invalid' }`} placeholder="Category Name" />
                                 {errors.name && (
                                    <span className="invalid-feedback text-danger">{errors.name.message}</span>
                                )}
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Status</label>
                            <select   {...register("status", { required:"status is required."})} className={`form-select ${errors.status && 'is-invalid' }`}>
                                <option value="">Select Status</option>
                                <option value="1">Active</option>
                                <option value="0">Block</option>
                            </select>
                            {errors.status && (
                                <span className="invalid-feedback text-danger">{errors.status.message}</span>
                            )}
                        </div>
                        </div>

                </div>
                            <button disabled={disabled} className="btn btn-primary mt-3">Update</button>
                </form>
            </div>
        </div>
      </div>
    </Layout>
  )
}

export default Edit