
import Layout from "../common/Layout";
import {  useForm } from "react-hook-form";
import { apiUrl } from "../common/http";
import axios from 'axios';
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AdminAuthContext } from "../context/AdminAuth";

const Login = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

//   const handle = async (data) => {
//     //console.log(data);
//     const res= await fetch(apiUrl,{
//     method : "POST",
//     headers : {
//       "Content-Type" : "application/json",
//     },
//     body: JSON.stringify(data),
//   }).then(res=>res.json())
//   .then(result=>{console.log(result)})
//   };



// const handle = async (data) => {
//   try {
//     const response = await axios.post(apiUrl, data, {
//       headers: {
//         "Content-Type": "application/json",
//       },
//     });

//     console.log(response.data);
//   } catch (error) {
//     console.error("Error:", error.response?.data || error.message);
//   }
// };


const navigate = useNavigate();
const {login} = useContext(AdminAuthContext);
const handleLogin = async (data) => {
   // console.log(data);  //data in form
  try {
    const res = await axios.post(apiUrl, data);
   // console.log(res.data);     //response from server
    const result=res.data;
    //console.log(result);
    if(result.status===200){
        toast.success(result.message);
            const adminInfo= {
              token: result.token,
              id: result.id,
              name: result.name,
            }  
            localStorage.setItem("adminInfo", JSON.stringify(adminInfo));
            login(adminInfo);
            navigate('/admin/dashboard');
    }

    
  } catch (err) {
   const errorMessage=(err.response?.data || err.message );
     toast.error(errorMessage.message);
    
        
    
  }
};

  return (
    <Layout>
      <div className="container py-5">
        <div className="row">
          <form onSubmit={handleSubmit(handleLogin)}>
            <div className="card shadow border-0   mx-auto col-md-3">
              <div className="card-body p-4">
                <h3 className="mb-3 text-center">Admin Login</h3>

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
                  
                <button className="btn btn-secondary ">Login</button>
                
              </div>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default Login;
