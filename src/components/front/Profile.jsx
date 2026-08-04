import React, { useEffect, useState } from "react";
import Layout from "../common/Layout";
import { Link } from "react-router-dom";
import UserSidebar from "../common/UserSidebar";
import axios from "axios";
import { apiurl81, apiurl82, userToken } from "../common/http";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Loader from "../common/Loader";

const Profile = () => {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      address: "",
      city: "",
      state: "",
      zip: "",
      mobile: "",
    },
  });

  const fetchAccount = async () => {
    try {
      const res = await axios.get(apiurl81, {
        headers: {
          Authorization: `Bearer ${userToken()}`,
        },
      });
      console.log(res.data);
      const result = res.data;
      if (result.status === 200) {
        reset({
          name: result.data.name,
          email: result.data.email,
          address: result.data.address,
          city: result.data.city,
          state: result.data.state,
          zip: result.data.zip,
          mobile: result.data.mobile,
        });
      }
    } catch (err) {
      console.log("something went wrong");
      const errorMessage =
        err.response?.data?.message || err.message || "Unknown error";
      console.log(errorMessage);
    }
  };

  useEffect(() => {
    fetchAccount();
  }, [reset]);

  const updateAccount = async (data) => {
    console.log(data);
    setLoading(true);
    try {
      const res = await axios.post(apiurl82, data, {
        headers: {
          Authorization: `Bearer ${userToken()}`,
        },
      });
      console.log(res.data);
      const result = res.data;
      if (result.status === 200) {
        setLoading(false);
        toast.success(result.message);
      }
    } catch (error) {
      setLoading(false);
      const result = error.response.data;
      const formErrors = result.errors;
      Object.keys(formErrors).forEach((field) => {
        setError(field, { message: formErrors[field][0] });
      });

      toast.error(result?.message || "Something went wrong");
    }
  };
  return (
    <Layout>
      <div className="container">
        <div className="row mb-5">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">My Account</h4>
            {/* <Link to="" className="btn btn-primary btn-lg px-5 mb-3">
              Button
            </Link> */}
          </div>
          <div className="col-md-3">
            <UserSidebar />
          </div>
          <div className="col-md-9">
            <form onSubmit={handleSubmit(updateAccount)}>
              <div className="card shadow border-0 ">
                <div className="card-body p-4">
                  {loading && <Loader />}
                  <div className="row">
                    <div className="col-md-7 mb-3">
                      <label className="form-label" htmlFor="name">
                        Name
                      </label>
                      <input
                        {...register("name", {
                          required: "name is required",
                          minLength: {
                            value: 3,
                            message: "name must be at least 3 characters long.",
                          },
                          maxLength: {
                            value: 40,
                            message: "name must be at most 40 characters long.",
                          },
                          pattern: {
                            value: /^[A-Za-z\s]+$/i,
                            message: "Invalid name",
                          },
                        })}
                        className={`form-control ${errors.name && "is-invalid"}`}
                        type="text"
                        id="name"
                        placeholder="Enter Your Name"
                      />
                      {errors.name && (
                        <span className='invalid-feedback text-danger"'>
                          {errors.name.message}
                        </span>
                      )}
                    </div>

                    <div className="col-md-5  mb-3 ">
                      <label className="form-label" htmlFor="email">
                        Email
                      </label>
                      <input
                        {...register("email", {
                          required: "email is required",
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: "Invalid email address",
                          },
                        })}
                        className={`form-control ${errors.email && "is-invalid"}`}
                        type="email"
                        id="email"
                        placeholder="enter your email"
                      />
                      {errors.email && (
                        <span className="invalid-feedback  text-danger">
                          {errors.email.message}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label" htmlFor="address">
                      Address
                    </label>
                    <input
                      {...register("address", {
                        required: "address is required",
                        pattern: {
                          value: /^[a-z0-9\s,/-]+$/i,
                          message: "invalid address",
                        },
                        maxLength: {
                          value: 200,
                          message: "max length 200 characters",
                        },
                        minLength: {
                          value: 3,
                          message: "min length 3 charecters",
                        },
                      })}
                      className={`form-control ${errors.address && "is-invalid"}`}
                      type="text"
                      id="address"
                      placeholder="Enter your Address"
                    />
                    {errors.address && (
                      <span className="invalid-feedback text-danger">
                        {errors.address.message}
                      </span>
                    )}
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label" htmlFor="city">
                        City
                      </label>
                      <input
                        {...register("city", {
                          required: "city is required",
                          pattern: {
                            value: /^[a-z0-9\s,/-]+$/i,
                            message: "invalid city",
                          },
                          maxLength: {
                            value: 40,
                            message: "max length 20 characters",
                          },
                          minLength: {
                            value: 3,
                            message: "min length 3 charecters",
                          },
                        })}
                        className={`form-control ${errors.city && "is-invalid"}`}
                        type="text"
                        id="city"
                        placeholder="Enter Your City"
                      />
                      {errors.city && (
                        <span className="invalid-feedback text-danger">
                          {errors.city.message}
                        </span>
                      )}
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label" htmlFor="state">
                        State
                      </label>
                      <input
                        {...register("state", {
                          required: "state is required",
                          pattern: {
                            value: /^[a-z0-9\s,/-]+$/i,
                            message: "invalid state",
                          },
                          maxLength: {
                            value: 40,
                            message: "max length 20 characters",
                          },
                          minLength: {
                            value: 3,
                            message: "min length 3 charecters",
                          },
                        })}
                        className={`form-control ${errors.state && "is-invalid"}`}
                        type="text"
                        id="state"
                        placeholder="Enter your State"
                      />
                      {errors.state && (
                        <span className="invalid-feedbaxk text-danger">
                          {errors.state.message}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label" htmlFor="zip">
                        Zip
                      </label>
                      <input
                        {...register("zip", {
                          required: "zip is required",
                          pattern: {
                            value: /^[a-z0-9\s,/-]+$/i,
                            message: "invalid zip",
                          },
                          maxLength: {
                            value: 20,
                            message: "max length 20 characters",
                          },
                          minLength: {
                            value: 2,
                            message: "min length 3 charecters",
                          },
                        })}
                        className={`form-control ${errors.zip && "is-invalid"}`}
                        type="text"
                        id="zip"
                        placeholder="Enter Your Zip-Code"
                      />
                      {errors.zip && (
                        <span className="invalid-feedback text-dange ">
                          {errors.zip.message}
                        </span>
                      )}
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label" htmlFor="mobile">
                        Mobile
                      </label>
                      <input
                        {...register("mobile", {
                          required: "mobile is required",
                          pattern: {
                            value: /^[0-9]+$/,
                            message: "invalid mobile number",
                          },
                          maxLength: {
                            value: 20,
                            message: "max length 20 digits",
                          },
                          minLength: {
                            value: 10,
                            message: "min length 10 digits",
                          },
                        })}
                        className={`form-control ${errors.mobile && "is-invalid"}`}
                        type="text"
                        id="mobile"
                        placeholder="Ente Your Mobile"
                      />
                      {errors.mobile && (
                        <span className="invalid-feedback text-danger">
                          {errors.mobile.message}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <button type="submit" className="btn btn-lg btn-primary mt-2">
                Update
              </button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
