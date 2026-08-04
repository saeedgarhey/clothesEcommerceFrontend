import axios from "axios";
import Layout from "../common/Layout";
import Sidebar from "../common/Sidebar";
import { adminToken, apiurl103, apiurl120, apiurl130, apiurl140 } from "../common/http";
import { useEffect, useState } from "react";


const Dashbord = () => {

  const [usersCount, setUsersCount] = useState(0);
  const [ordersCount,setOrdersCount] = useState(0);
  const [productsCount,setProductsCount] = useState(0);
  const [orderByVisa,setOrderByVisa] = useState(0);
  const fetchUsersCount = async () => {
    try{
      const res =await axios.get(apiurl103,{
        headers:{
          Authorization:`Bearer ${adminToken()}`,
        },
      })
      console.log(res.data);
      const result = res.data;
      if(result.status === 200){
        setUsersCount(result.usersCount);
      }
    } catch (err) {
      console.log('something went wrong');
    }
  }

const fetchOrdersCount = async()=>{
  try{
const res = await axios.get(apiurl120,{
  headers:{
    Authorization:`Bearer ${adminToken()}`,
  },
});
console.log(res.data);
const result=res.data;
if(result.status === 200){
  setOrdersCount(result.ordersCount);
}
  }catch (err){
console.log('something went wrong');
  }
}

const fetchProductsCount = async () =>{
  try{
  const res = await axios.get(apiurl130,{
    headers:{
      Authorization:`Bearer ${adminToken()}`
    },
  });
  console.log(res.data);
  const result =res.data;
  if(result.status=== 200){
  setProductsCount(result.productsCount);
  }
  }catch (err){
    console.log('something went wrong');
  }
}

const fetchOrdersByVisa = async ()=>{
  try{
    const res = await axios.get(apiurl140,{
      headers:{
         Authorization:`Bearer ${adminToken()}`,
      },
    });
    console.log(res.data);
    const result= res.data;
    if(result.status === 200){
          setOrderByVisa(result.ordersByVisaCount);
    }

  }catch (err){
    console.log('something went wrong');
}
}
  useEffect(()=>{
    fetchUsersCount();
    fetchOrdersCount();
    fetchProductsCount();
    fetchOrdersByVisa();
  },[]);



  return (
    <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Dashboard</h4>
          </div>
          <div className="col-md-3">
            <Sidebar />
          </div>
          <div className="col-md-9">
            <div className="row text-center">
              <div className="col-md-4">
                <div className="card shadow border-0 p- mb-5 ">
                  <div className="card-body ">
                    <h1>{usersCount}</h1>
                    <span>users</span>
                  </div>
                  <div className="card-footer">
                    <a href="/admin/users">View users</a>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card shadow border-0 p- mb-5">
                  <div className="card-body">
                    <h1>{ordersCount}</h1>
                    <span>Orders</span>
                  </div>
                  <div className="card-footer">
                    <a href="/admin/orders">View Orders</a>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card shadow border-0 p- mb-5">
                  <div className="card-body">
                    <h1>{productsCount}</h1>
                    <span>Products</span>
                  </div>
                  <div className="card-footer">
                    <a href="/admin/products">View Products</a>
                  </div>
                </div>
              </div>
            </div>




            <div className="row text-center">
              <div className="col-md-4">
                <div className="card shadow border-0 p- mb-5 ">
                  <div className="card-body ">
                    <h1>{orderByVisa}</h1>
                    <span>Orders By Visa</span>
                  </div>
                  <div className="card-footer">
                    <a href="/admin/orders/visaOrders">View Orders</a>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card shadow border-0 p- mb-5">
                  <div className="card-body">
                    <h1>{ordersCount}</h1>
                    <span>Orders</span>
                  </div>
                  <div className="card-footer">
                    <a href="/admin/orders">View Orders</a>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card shadow border-0 p- mb-5">
                  <div className="card-body">
                    <h1>{productsCount}</h1>
                    <span>Products</span>
                  </div>
                  <div className="card-footer">
                    <a href="/admin/products">View Products</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashbord;
