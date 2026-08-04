import React, { useEffect, useState } from 'react'
import Layout from '../../common/Layout'
import Sidebar from '../../common/Sidebar'
import axios from 'axios'
import { adminToken, apiurl101, apiurl102 } from '../../common/http'
import NoState from '../../common/NoState'
import { set } from 'react-hook-form'
import Loader from '../../common/Loader'
import { Link } from 'react-router-dom'


const Users = () => {

  const [users,setUsers] = useState([]);
  const [loading,setLoading] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
  try{
     const res = await axios.get(apiurl101,{
      headers:{
        Authorization:`Bearer ${adminToken()}`,
      },
     });
      console.log(res.data);
      const result = res.data;
      if(result.status === 200){
        setUsers(result.data);
        setLoading(false);
      }
  }catch (err){
    console.log('something went wrong');
    setLoading(false);
  }
}

useEffect(()=>{
fetchUsers();
},[]);

const deleteUser = async (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete "+`${users.find(user=>user.id===id)?.name} user permanently?`);
  if(confirmDelete){
    try{
      const res = await axios.delete(apiurl102 + `/${id}`,{
        headers:{
          Authorization:`Bearer ${adminToken()}`,
        },
      });
      setUsers(users.filter(user => user.id !== id));
      //toast.success(res.data.message);

    }catch (err){
      console.log('something went wrong');
    }
  }

}

  return (
      <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Users</h4>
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
                      {users && users.length > 0 ? (

                        <table className="table table-hover">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Address</th>
                                    <th>Contact Number</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                              {users && users.map((user)=>(
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.address}, {user.city}, {user.state}, {user.zip}</td>
                                    <td>{user.mobile}</td>
                                    <td>
                                      <Link className='text-danger ms-3' onClick={()=>deleteUser(user.id)}>
                                         {/* **** Trash Icon ********** */}
                                          <svg
                                              xmlns="http://www.w3.org/2000/svg"
                                              width="18"
                                              height="18"
                                              fill="currentColor"
                                              className="bi bi-trash3"
                                              viewBox="0 0 16 16"
                                            >
                                              <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5" />
                                            </svg>
                                            </Link>
                                    </td>

                                </tr>
                                ))}
                            </tbody>
                        </table>
                      ) : (
                        <NoState title="No users found."/>
                      )}
                    </div>
                </div>
            </div>
        </div>
      </div>
    </Layout>
  )
}

export default Users