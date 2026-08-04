import React, { useContext } from "react";
import { AdminAuthContext } from "../context/AdminAuth";
import { Link } from "react-router-dom";

const Sidebar = () => {
    const {logout} = useContext(AdminAuthContext);
  return (
    <div className="card shadow border-0 p-3 mb-5 sidebar ">
      <div className="card-body">
        <ul className="list-unstyled">
          <li>
            <a href="/admin/dashboard" className="text-decoration-none">
              Dashboard
            </a>
          </li>
          <li>
            <Link to="/admin/categories" className="text-decoration-none">
              Categories
            </Link>
          </li>
          <li>
            <Link to="/admin/brands" className="text-decoration-none">
              Brands
            </Link>
          </li>
          <li>
            <Link to="/admin/products" className="text-decoration-none">
              Products
            </Link>
          </li>
          <li>
            <a href="/admin/orders" className="text-decoration-none">
              Orders
            </a>
          </li>
          <li>
            <a href="/admin/users" className="text-decoration-none">
              Users
            </a>
          </li>
          <li>
            <a href="/admin/shipping" className="text-decoration-none">
              Shipping
            </a>
          </li>
          <li>
            <a href="/admin/changePassword" className="text-decoration-none">
              Change Password
            </a>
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
  );
};

export default Sidebar;
