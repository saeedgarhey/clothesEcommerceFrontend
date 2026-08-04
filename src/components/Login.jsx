import React, { useContext } from 'react'
import Layout from './common/Layout'
import { useForm } from 'react-hook-form';
import { apiurl42 } from './common/http';
import axios from 'axios';
import { toast } from 'react-toastify';
import { UserAuthContext } from './context/Auth';
import { useNavigate } from 'react-router-dom';

const Login = () => {

  const {
      register,
      handleSubmit,
      watch,
      formState: { errors },
    } = useForm();

    const {login} = useContext(UserAuthContext);
    const navigate = useNavigate();

    const handleLogin = async (data) => {
        console.log(data);
        try{
        const res = await axios.post(apiurl42, data);
        console.log(res.data);
        const result = res.data;
        if(result.status === 200){
          toast.success(result.message);
          const userInfo = {
            token: result.token,
            id: result.id,
            name: result.name,
          }
          localStorage.setItem("userInfo", JSON.stringify(userInfo));
          login(userInfo);
          navigate("/account");
       
    }
    }catch(err){
      toast.error(err.response.data.message || "An error occurred during login.");
      
    }
  }
  return (
     <Layout>
      <div className="container py-5">
        <div className="row">
           <form onSubmit={handleSubmit(handleLogin)}>
            <div className="card shadow border-0   mx-auto col-md-3">
              <div className="card-body p-4">
                <h3 className="mb-3 text-center">Login</h3>

               <div className="mb-3">
                  <label className="form-label" htmlFor="">
                    Name
                  </label>
                  <input
                    {...register("name", {
                      required: "The name is required.",
                      minLength: {value:2,message:"Name must be at least 2 characters long."},
                      maxLength: {value:40,message:"Name must be at most 40 characters long."},
                    })}
                    type="text"
                    className={` form-control  ${
                      errors.name && "is-invalid"
                    } `}
                    placeholder="Name"
                  />
                  {errors.name && (
                    <span className="invalid-feedback text-danger">
                      {errors.name.message}
                    </span>
                  )}
                </div>


                <div className="mb-3">
                  <label className="form-label" htmlFor="">
                    Email
                  </label>
                  <input
                    {...register("email", {
                      required: "The email is required.",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address",
                      },
                    })}
                    type="email"
                    className={` form-control  ${
                      errors.email && "is-invalid"
                    } `}
                    placeholder="Email"
                  />
                  {errors.email && (
                    <span className="invalid-feedback text-danger">
                      {errors.email.message}
                    </span>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label" htmlFor="">
                    Password
                  </label>
                  <input
                    {...register("password", {
                      required: "The password is required.",
                      minLength: {value:6,message:"Password must be at least 6 characters long."},
                      maxLength: {value:40,message:"Password must be at most 40 characters long."},
                      //pattern: {
                      //  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,40}$/i,
                      //  message: "Password must contain at least one lowercase letter, one uppercase letter, one digit, and one special character.",
                      //},
                    })}
                    type="password"
                    className={` form-control  ${
                      errors.password && "is-invalid"
                    } `}
                    placeholder="Password"
                  />
                  {errors.password && (
                    <span className="invalid-feedback text-danger">
                      {errors.password.message}
                    </span>
                  )}
                </div>
                  
                <button className="btn btn-secondary w-100">Login</button>
                <div className="text-center mt-2">
                  you don't have an account? <a href="/account/register"> Register</a>
                </div>
                
              </div>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  )
}

export default Login