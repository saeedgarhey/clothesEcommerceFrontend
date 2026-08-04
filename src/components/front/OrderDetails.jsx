import React, { useEffect, useState } from 'react'
import Layout from '../common/Layout'
import UserSidebar from '../common/UserSidebar'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'
import { apiurl52, userToken } from '../common/http'
import Loader from '../common/Loader'
import NoState from '../common/NoState'

const OrderDetails = () => {
const params=useParams();
const [order,setOrder] = useState([]);
const [orderItems,setOrderItems] = useState([]);
const [loading,setLoading] = useState(false);
    const fetchOrderDetails = async () =>{
      setLoading(true);
        try{
            const res = await axios.get(`${apiurl52}/${params.id}`,{
                headers:{
                 Authorization: `Bearer ${userToken()}`
                },
            });
            const result = res.data;
            console.log(result);
            if(result.status === 200){
              setLoading(false);
                setOrder(result.data);
                setOrderItems(result.data.order_items);
            }
        }catch(err){
           console.log('something went wrong');
           const errorMessage =
        err.response?.data?.message || err.message || "Unknown error";
      console.log(errorMessage);
      setOrder(null);
      setLoading(false);
        }
    }
    useEffect(()=>{
       fetchOrderDetails();
    },[]);
  return (
     <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">My Orders</h4>
            <Link to="/account/orders" className="btn btn-primary btn-lg px-5 mb-3">
              Back
            </Link>
          </div>
          <div className="col-md-3">
            <UserSidebar />
          </div>
          <div className="col-md-9">
                <div className="card shadow border-0  mb-5">
                  {loading &&   <Loader />}
                  {order ? (
                    <div className="card-body p-4">
                      <div className="row ms-1">
                        <div className="col-md-4 ">
                          <h3>Order ID: #{order.id}</h3>
                          {order.status === "pending" && (
                            <span className="badge bg-warning">Pending</span>
                          )}
                          {order.status === "shipped" && (
                            <span className="badge bg-warning">Shipped</span>
                          )}
                          {order.status === "delivered" && (
                            <span className="badge bg-success">Delivered</span>
                          )}
                          {order.status === "cancelled" && (
                            <span className="badge bg-danger">Cancelled</span>
                          )}
                        </div>
                        <div className="col-md-4">
                          <div className="text-secondary">Date</div>
                          <h4 className="pt-2">{order.created_at}</h4>
                        </div>
                        <div className="col-md-4">
                          <div className="text-secondary">Payment Status</div>
                          {order.payment_status === "paid" ? (
                            <span className="badge bg-success">Paid</span>
                          ) : (
                            <span className="badge bg-danger">Not Paid</span>
                          )}
                        </div>
                      </div>
                      <div className="row ms-1 py-3">
                        <div className="col-md-4">
                          <div className="py-3">
                            <strong>{order.name}</strong>
                            <div>{order.email}</div>
                            <div>{order.mobile}</div>
                            <div>
                              {order.address} ,{order.city}
                              {order.state}
                              {order.zip}
                            </div>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="pt-3">Payment Methode</div>
                          {order.payment_methode === 'stripe' ? <span className='badge bg-success fs-6 mt-1'>{order.payment_methode}</span> : <span className='badge bg-warning fs-6 mt-1'>{order.payment_methode}</span>}
                        </div>
                      </div>

                      <div className="row ms-1 py-3">
                        <h3 className="pb-2 ">
                          <strong>Items</strong>
                        </h3>
                        {orderItems &&
                          orderItems.map((orderItem) => (
                            <div
                              className="row justify-content-end"
                              key={orderItem.id}
                            >
                              <div className="col-md-12">
                                <div className="d-flex justify-content-between border-bottom pb-2 mb-2">
                                  <div className="d-flex">
                                    {orderItem.product.image && (
                                      <img
                                        width="70"
                                        className="me-3"
                                        src={orderItem.product.image_url}
                                        alt=""
                                      />
                                    )}
                                    <div className="d-flex flex-column">
                                      <div className="mb-2">
                                        <span>{orderItem.name}</span>
                                      </div>
                                      <div>
                                        {orderItem.size != null && (
                                          <button className="btn btn-size">
                                            {orderItem.size}
                                          </button>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                  <div className="d-flex">
                                    <div>X {orderItem.quantity}</div>
                                    <div className="ps-3">
                                      ${orderItem.unit_price?.toFixed(2)}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        <div className="row justify-content-end">
                          <div className="col-lg-12">
                            <div className="d-flex  justify-content-between border-bottom pb-2 mb-2">
                              <div>Subtotal</div>
                              <div>${order.subtotal?.toFixed(2)}</div>
                            </div>
                            <div className="d-flex  justify-content-between border-bottom pb-2 mb-2">
                              <div>Shipping</div>
                              <div>${order.shipping?.toFixed(2)}</div>
                            </div>
                            <div className="d-flex  justify-content-between border-bottom pb-2 mb-2">
                              <div>
                                <strong>Grand Total</strong>
                              </div>
                              <div>${order.grand_total?.toFixed(2)}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <NoState title={"Order Not Found!"} />
                  )}
                </div>
            </div>
        </div>
      </div>
    </Layout>
  )
}

export default OrderDetails