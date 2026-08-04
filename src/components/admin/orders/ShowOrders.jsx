import React, { useEffect, useState } from 'react'
import Layout from '../../common/Layout'
import { Link } from 'react-router-dom'
import Sidebar from '../../common/Sidebar'
import axios from 'axios'
import { adminToken, apiurl62 } from '../../common/http'
import Loader from '../../common/Loader'

const ShowOrders = () => {
    const [orders,setOrders] = useState([]);
    const [loading,setLoading] =useState(false);

    const featchOrders = async () =>{
        setLoading(true);
        try{
        const res =  await axios.get(apiurl62,{
            headers:{
            Authorization:`Bearer ${adminToken()}`
            },
        } );
        console.log(res.data);
        const result = res.data;
        if(result.status === 200){
          setOrders(result.data);
          setLoading(false);
        }

        }catch(err){
           console.log( 'something went wrong');
        }
    }
    useEffect(()=>{
        featchOrders();
    },[])
  return (
   <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Orders</h4>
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
                         {loading && <Loader/>}
                        <table className='table table-striped '>
                            <thead >
                                <tr>
                                    <th>#ID</th>
                                    <th>Customer</th>
                                    <th>Email</th>
                                    <th>Amount</th>
                                    <th>Date</th>
                                    <th>Payment Status</th>
                                    <th>Order Status</th>
                                </tr>
                            </thead>
                            
                            <tbody>
                               
                            {orders && orders.map((order)=>(
                                <tr key={order.id}>
                                <td><Link to={`/admin/order/${order.id}`}>{order.id}</Link></td> 
                                <td>{order.name}</td>
                                <td>{order.email}</td>
                                <td>${order.grand_total?.toFixed(2)}</td>
                                <td>{order.created_at}</td>
                                <td>{order.payment_status ==='paid' ? <span className='badge bg-success'>Paid</span> : <span className='badge bg-danger'>Not Paid</span>}</td>
                                <td>
                                    {order.status ==='pending' && <span className='badge bg-warning'>Pending</span> }
                                    {order.status ==='shipped'&& <span className='badge bg-warning'>Shipped</span>}
                                    {order.status ==='delivered' && <span className='badge bg-success'>Delevered</span>}
                                    {order.status === 'cancelled'&& <span className='badge bg-danger'>Canceled</span>}
                                </td>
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

export default ShowOrders