import React, { useContext } from 'react'
import { UserAuthContext } from '../context/Auth';
import { Link } from 'react-router-dom';

const UserSidebar = () => {
    const {logout} = useContext(UserAuthContext);
  return (
   <div className="card shadow border-0 p-3 mb-5 sidebar ">
      <div className="card-body">
        <ul className="list-unstyled">
          
          <li>
            <Link to="/account" className="text-decoration-none">
              Account
            </Link>
          </li>
          <li>
            <Link to="/account/orders" className="text-decoration-none">
                Orders
            </Link>
          </li>
          <li>
            <Link to="/account/changePassword" className="text-decoration-none">
                Change Password
            </Link>
          </li>
          <li>
            <button
              className="btn btn-danger btn-lg px-5 mt-3"
              onClick={logout}
            >
              Log out
            </button>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default UserSidebar