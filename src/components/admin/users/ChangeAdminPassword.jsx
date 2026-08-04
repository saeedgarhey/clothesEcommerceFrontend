import React, { useState } from "react";
import Layout from "../../common/Layout";
import Sidebar from "../../common/Sidebar";
import { useForm } from "react-hook-form";
import axios from "axios";
import { adminToken, apiurl104 } from "../../common/http";
import { toast } from "react-toastify";
import Loader from "../../common/Loader";

const ChangeAdminPassword = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const [loading,setLoading] =useState(false);

  const changePassword= async (data) => {
    console.log(data);
    setLoading(true);
    try {
      const res = await axios.post(apiurl104, data, {
        headers: {
          Authorization: `Bearer ${adminToken()}`,
        },
      });
        console.log(res.data);
        const result = res.data;
        if(result.status ===200){
            toast.success(result.message);
            setLoading(false);
        }
    } catch (err) {
      console.log("something went wrong");
      setLoading(false);
    }
  };
  return (
    <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Change Password</h4>
            {/* <Link to="" className="btn btn-primary btn-lg px-5 mb-3">
              Button
            </Link> */}
          </div>
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            {loading && <Loader />}
            <form onSubmit={handleSubmit(changePassword)}>
              <div className="card shadow border-0 ">
                <div className="card-body p-4">
                  <div className="mb-3">
                    <label className="form-label" htmlFor="currentPassword">
                      Current Password
                    </label>
                    <input
                      {...register("old_password", {
                        required: "Current password is required",
                        maxLength: {
                          value: 50,
                          message: "Current password is too long.",
                        },
                        minLength: {
                          value: 6,
                          message:
                            "Current password must be at least 6 characters long.",
                        },
                        pattern: {
                          value: /^(?!.*<|>)(?!.*<script)[A-Za-z\d\s]{6,50}$/,
                          message:
                            "Password must be 6-50 characters, contain letters and numbers, and cannot include <, >.",
                        },
                      })}
                      type="password"
                      id="currentPassword"
                      className={`form-control ${errors.old_password && "is-invalid"}`}
                      placeholder="Enter old password"
                    />
                    {errors.old_password && (
                      <span className="invalid-feedback text-danger">
                        {errors.old_password.message}
                      </span>
                    )}
                  </div>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="newPassword">
                      New Password
                    </label>
                    <input
                      {...register("new_password", {
                        required: "New password is required",
                        maxLength: {
                          value: 50,
                          message: "New password is too long.",
                        },
                        minLength: {
                          value: 6,
                          message:
                            "New password must be at least 6 characters long.",
                        },
                        pattern: {
                          value: /^(?!.*<|>)(?!.*<script)[A-Za-z\d\s]{6,50}$/,
                          message:
                            "Password must be 6-50 characters, contain letters and numbers, and cannot include <, >.",
                        },
                      })}
                      type="password"
                      id="newPassword"
                      className={`form-control ${errors.new_password && "is-invalid"}`}
                      placeholder="Enter new password"
                    />
                    {errors.new_password && (
                      <span className="invalid-feedback text-danger">
                        {errors.new_password.message}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <button type="submit" className="btn btn-lg btn-primary mt-2">
                update Password
              </button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ChangeAdminPassword;
