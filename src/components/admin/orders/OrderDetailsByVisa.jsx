import React, { useContext, useEffect, useState } from "react";
import Layout from "../../common/Layout";
import { Link, useParams } from "react-router-dom";
import Sidebar from "../../common/Sidebar";
import axios from "axios";
import { adminToken, apiurl142, apiurl63 } from "../../common/http";
import NoState from "../../common/NoState";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Loader from "../../common/Loader";

const OrderDetailsByVisa = () => {
  const params = useParams();
  const [order, setOrder] = useState(null);
  const [orderItems, setOrderItems] = useState([]);
  const[error,setError]=useState(null);
  const [loading,setLoding] = useState(false);

 const {
      register,
      handleSubmit,
      watch,
      reset,
      formState: { errors },
    } = useForm({
    defaultValues: {
      status: ''
    }
  });
  const fetchOrderByVisa = async () => {
    setLoding(true);
    try {
      const res = await axios.get(`${apiurl63}/${params.id}`, {
        headers: {
          Authorization: `Bearer ${adminToken()}`,
        },
      });
      console.log(res.data);
      const result = res.data;
      if (result?.status === 200) {
        setOrder(result.data);
        setOrderItems(result.data?.order_items || []);

         reset({
          status: result.data.status
        });
      }
      setLoding(false);
    } catch (err) {
      console.log("something went wrong");
      const errorMessage =
        err.response?.data?.message || err.message || "Unknown error";
      console.log(errorMessage);
      setOrder(null);
      setOrderItems([]);
      //setError(errorMessage);
      setLoding(false);
    }
  };

  useEffect(() => {
     if (params.id) {
    fetchOrderByVisa();
  }
  }, [params.id]);

  const updateOrderStatus = async (data)=>{
    console.log(data);
    try{
        const res = await axios.post(`${apiurl142}/${params.id}`,data,{
           headers: {
            Authorization: `Bearer ${adminToken()}`,
           }
        });
     console.log(res.data);
     const result = res.data;
     if(result?.status === 200){
        toast.success(result?.message);
        fetchOrderByVisa();
     }
    }catch (err){
         // console.log ('something went Wrong');
          console.log('Update failed:', err.response?.data || err.message);
         toast.error(err.response?.data?.message || 'Something went wrong');
    }
    
  }
  return (
    <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Orders By Visa</h4>
            <Link
              to="/admin/orders/visaOrders"
              className="btn btn-primary btn-lg px-5 mb-3"
            >
              Back
            </Link>
          </div>
          <div className="col-md-3">
            <Sidebar />
          </div>

          <div className="col-md-7">
            <div className="card shadow border-0 ">
            {loading && <Loader/>}
              {order ? (
                <div className="card-body p-4">
                  <div className="row">
                    <h3 className="col-md-4">Order ID: #{order.id}</h3>
                    <h3 className="col-md-4">CustomerID: #{order.user_id}</h3>
                    <div className="col-md-4">
                      <div>Date</div>
                      <h4>{order.created_at}</h4>
                    </div>
                  </div>

                  <div className="row py-3">
                    <div className="col-md-4">
                      <div>
                        <strong>{order.name}</strong>
                      </div>
                      <div>{order.email}</div>
                      <div>
                        {order.address},{order.state},{order.city}
                      </div>
                      <div>{order.mobile}</div>
                    </div>
                    <div className="col-md-4 pt-3">
                      <div> Order Status</div>
                      <div>
                        {order.status === "pending" && (
                          <span className="badge bg-warning">
                            {order.status}
                          </span>
                        )}
                        {order.status === "shipped" && (
                          <span className="badge bg-warning">
                            {order.status}
                          </span>
                        )}
                        {order.status === "delivered" && (
                          <span className="badge bg-success">
                            {order.status}
                          </span>
                        )}
                        {order.status === "cancelled" && (
                          <span className="badge bg-danger">
                            {order.status}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="row ">
                    <h3>
                      <strong>Items</strong>
                    </h3>
                    {orderItems.map((orderItem) => (
                      <div
                        key={orderItem.id}
                        className="col-md-12 d-flex justify-content-between  border-bottom pb-2 mb-2 "
                      >
                        <div className="d-flex">
                          <div>
                            <img
                              src={orderItem.product.image_url}
                              width={70}
                              alt="img"
                            />
                          </div>
                          <div className="ms-3">
                            <h3>{orderItem.name}</h3>
                            <span>{orderItem.size}</span>
                          </div>
                        </div>
                        <div className="d-flex">
                          <div className="pe-5"> x {orderItem.quantity}</div>
                          <div className="">{orderItem.unit_price}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="row ">
                    <div className="col-md-12">
                      <div className="d-flex justify-content-between border-bottom pb-2 mb-2 ">
                        <div>subtotal</div>
                        <div className="">{order.subtotal}</div>
                      </div>
                      <div className="d-flex justify-content-between border-bottom pb-2 mb-2 ">
                        <div>shipping</div>
                        <div>{order.shipping}</div>
                      </div>
                      <div className="d-flex justify-content-between border-bottom pb-2 mb-2 ">
                        <div>grandtotal</div>
                        <div>{order.grand_total}</div>
                      </div>
                    </div>
                  </div>
                </div>
              
               ) : (
                 <NoState title={"Order Not Found!"} />
              )}
            </div>
          </div>
          <div className="col-md-2">
            <div className="card shadow border-0">
              <div className="card-body p-4">
              <form onSubmit={handleSubmit(updateOrderStatus)} >
                <label className="form-label" htmlFor="order_status">Order Status</label>
                <select {...register('status')} className="form-select" id="order_status">
                    <option value="pending">pending</option>
                    <option value="shipped">shipped</option>
                    <option value="delivered">delivered</option>
                    <option value="cancelled">cancelled</option>

                </select>
                <button type="submit" className="btn btn-lg btn-primary mt-3 px-5">Update</button>
              </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default OrderDetailsByVisa;
