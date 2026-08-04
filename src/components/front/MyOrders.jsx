import React, { useEffect, useState } from 'react'
import Layout from '../common/Layout'
import UserSidebar from '../common/UserSidebar'
import axios from 'axios'
import { apiurl71, userToken,  } from '../common/http'
import Loader from '../common/Loader'
import NoState from '../common/NoState'
import { Link } from 'react-router-dom'

const MyOrders = () => {
        

  const [loading,setLoading] = useState(false);
  const [myOrders,setMyOrders] = useState([]);
  
  const fetchMyOrders = async () =>{
    setLoading(true);
    try{
         const res = await axios.get(apiurl71,{
          headers:{
         Authorization: `Bearer ${userToken()}`
          },
        });
        console.log(res.data);
        const result = res.data;
        if(result.status===200){
         setLoading(false);
         setMyOrders(result.data);
        
        }
    }catch(err){
       console.log('something went wrong');
      
    }
  }
  useEffect(()=>{
 fetchMyOrders();
  },[]);
  return (
     <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">My Orders</h4>
            {/* <Link to="" className="btn btn-primary btn-lg px-5 mb-3">
              Button
            </Link> */}
          </div>
          <div className="col-md-3">
            <UserSidebar />
          </div>
          <div className="col-md-9">
                <div className="card shadow border-0 ">
                    <div className="card-body p-4">
                      {loading && <Loader/>}
                    
                      {myOrders && myOrders.length > 0 ? (
                      
                      <table className='table table-striped'>
                        
                          
                        <thead>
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
                             {  myOrders.map((myOrder)=>(
                              <tr  key={myOrder.id}>
                               <td>
                                <Link to={`/account/orders/details/${myOrder.id}`}>{myOrder.id}</Link>
                                </td> 
                               <td>{myOrder.name}</td>
                               <td>{myOrder.email}</td>
                               <td>${myOrder.grand_total?.toFixed(2)}</td>
                               <td>{myOrder.created_at}</td>
                               <td>
                                {myOrder.payment_status === 'paid' ? <span className='badge bg-success'>Paid</span> : <span className='badge bg-danger'>Not Paid</span>}
                               </td>
                               <td>
                                {myOrder.status ==='pending' ? <span className='badge bg-warning'>Pending</span> : 
                                myOrder.status ==='shipped'? <span className='badge bg-warning'>Shipped</span> :
                                 myOrder.status ==='delivered'? <span className='badge bg-success'>Delivered</span> :
                                 <span className='badge bg-danger'>cancelled</span>}
                                </td>
                              </tr>
                                ))}
                            </tbody>
                           
                           
                      </table>
                      
                              ):( <NoState title={'no orders found!'}/>)}
                        </div>

                </div>
            </div>
        </div>
      </div>
    </Layout>
  )
}

export default MyOrders