import React, { useEffect, useState } from 'react'
import Layout from '../../common/Layout'
import Sidebar from '../../common/Sidebar'
import axios from 'axios'
import { adminToken, apiurl141 } from '../../common/http'
import { Link } from 'react-router-dom'

const ShowOrdersByVisa = () => {

const [orders,setOrders] = useState([]);

  const fethOrderByStripe = async () =>{
    try{
      const res =await axios.get(apiurl141,{
        headers:{
          Authorization:`Bearer ${adminToken()}`,
        },
      });
      console.log(res.data);
      const result = res.data;
      if(result.status ===200){
        setOrders(result.data);
      }
    }catch{
      console.log('something went wrong');
    }
  }

  useEffect(()=>{
fethOrderByStripe();
  });
  return (
      <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Orders By Visa</h4>
            {/* <Link to="" className="btn btn-primary btn-lg px-5 mb-3">
              Button
            </Link> */}
          </div>
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
                <div className="card shadow border-0 ">
                    <div className="card-body p-4">
                      <table className="table table-striped">
                        <thead>
                          <tr>
                            <th>#ID</th>
                            <th>User_ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Address</th>
                            <th>Mobile</th>
                            <th>Status</th>
                            <th>Date</th>
                            <th>Grand_Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {orders.map((order)=>(
                          <tr key={order.id}>
                            <td><Link to={`/admin/orders/visaOrders/updateOrdeStatus/${order.id}`}>{order.id}</Link></td>
                            <td>{order.user_id}</td>
                            <td>{order.name}</td>
                            <td>{order.email}</td>
                            <td>{order.address},{order.state},{order.city},{order.zip}</td>
                            <td>{order.mobile}</td>
                            <td>
                              
                              {order.status === 'pending' && <span className="badge bg-warning">Pending</span>}
                              {order.status === 'shipped' && <span className="badge bg-warning">Shipped</span>}
                              {order.status === 'delivered' && <span className="badge bg-success">Delivered</span>}
                              {order.status === 'cancelled' && <span className="badge bg-danger">Cancelled</span>}
                              
                            </td>
                            <td>{order.created_at}</td>
                            <td>{order.grand_total.toFixed(2)}</td>
                          </tr>
                          ))}
                        </tbody>
                      </table>
                        </div>

                </div>
            </div>
        </div>
      </div>
    </Layout>
  )
}

export default ShowOrdersByVisa