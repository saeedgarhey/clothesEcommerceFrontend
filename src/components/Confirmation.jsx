import React, { useEffect, useState } from "react";
import Layout from "./common/Layout";
import axios from "axios";
import {  apiurl52, userToken } from "./common/http";
import { Link, useParams } from "react-router-dom";
import Loader from "./common/Loader";

const Confirmation = () => {
  const [order, setOrder] = useState([]);
  const [orderItems,setOrderItems]=useState([]);
  const params = useParams();
  const [loading,setloading]=useState(false);
 const featchOrder = async () =>{
  setloading(true);
  try {
       const res = await axios.get(apiurl52 + `/${params.id}`, {
        headers: {
          Authorization: `Bearer ${userToken()}`,
        },
      });
      console.log(res.data);
      const result = res.data;
      if(result.status === 200){
        setloading(false);
        setOrder(result.data);
        setOrderItems(result.data.order_items);
      }
  } catch (error) {
    console.error("Error fetching order:", error);
    if(order.id != params.id){setOrder(null)}
  }
  }

  useEffect(() => {
    featchOrder();
  }, []);
  return (
    <Layout>
       {loading && <Loader />}
       {order  ? (
      <div className="container py-5">
        <div className="row">
          <h1 className="text-center fw-bold  text-success">Thank You!</h1>
          <p className="text-muted text-center">Your order has been placed successfully.</p>
        </div>
        <div className="card shadow   mt-2">
          <div className="card-body ">
            <h3 className="fw-bold">Order Summary</h3>
            <hr />
           
            <div className="row">
             
              <div className="col-md-6" key={order.id}>
                <p><strong className="w-25 float-start">Order ID</strong>: {order.id}</p>
                <p><strong className="w-25 float-start">Order Date</strong>: {order.created_at}</p>

                <p><strong className="w-25 float-start">Order Status</strong>:   
                  {order.status === 'pending' && <span className="badge bg-warning fs-6"> Pending</span> }</p>
                  {order.status === 'shipped' && <span className="badge bg-warning fs-6"> Shipped</span>}
                  {order.status === 'delivered' && <span className="badge bg-success fs-6"> Dlivered</span>}
                   {order.status === 'canceled' && <span className="badge bg-danger fs-6"> Canceled</span>}
                  
                <p><strong className="w-25 float-start">Payment Method</strong>: 
                {order.payment_methode ==='stripe' ? <span className="badge fs-6 bg-success">{order.payment_methode}</span> : <span className="badge fs-6 bg-warning">{order.payment_methode}</span>}
               </p>
                </div>
               
              <div className="col-md-6">
                <p><strong className="w-25 float-start">Customer Name</strong>: {order.name}</p>
                <p><strong className="w-25 float-start">Customer Address</strong>: {order.address}, {order.city} {order.state} {order.zip}</p>
                <p><strong className="w-25 float-start">Contact Number</strong>: {order.mobile}</p>
                </div>
            </div>
           
            <div className="row">
              <div className="col-md-12">
                <table className="table table-striped table-bordered">
                  <thead className="table-light">
                    <tr>
                      <th className="w-75">Item</th>
                      <th>Size</th>
                      <th>Quantity</th>
                      <th>Price</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orderItems.map((item)=>(
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>{item.size}</td>
                      <td>{item.quantity}</td>
                      <td>${item.unit_price}</td>
                      <td>${item.price}</td>
                    </tr>
                    ))}
                    </tbody>
                    <tfoot>
                      <tr>
                        <td className="text-end fw-bold" colSpan={3}><strong>Subtotal</strong></td>
                        <td>${order.subtotal}</td>
                      </tr>
                        <tr>
                        <td className="text-end fw-bold" colSpan={3}><strong>Shipping</strong></td>
                        <td>${order.shipping}</td>
                      </tr>
                      <tr>
                        <td className="text-end fw-bold" colSpan={3}><strong>Grand Total</strong></td>
                        <td><strong>${order.grand_total}</strong></td>
                      </tr>
                    </tfoot>
                </table>
              </div>
              <div className="text-center">
                 <Link to={`/account/orders/details/${order.id}`}><button className="btn btn-primary">View Order Details</button></Link>
              <Link to="/">  <button className="btn btn-outline-secondary ms-2">Continue Shopping</button> </Link>
              </div>
            </div>
            </div>
        </div>
      </div>
       ) : (<div className="container py-5"><h1 className="card shadow text-center text-muted fs-bold py-5">Order Not Found!</h1></div>)}
    </Layout>
  );
};

export default Confirmation;
