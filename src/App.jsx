import { useState } from "react";
import Home from "./components/Home";
import Shop from "./components/Shop";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Product from "./components/Product";
import Cart from "./components/Cart";
import CheckOut from "./components/CheckOut";
import Login from "./components/admin/Login";
import { ToastContainer, toast } from "react-toastify";
import Dashbord from "./components/admin/Dashbord";
import { AdminRequireAuth } from "./components/admin/AdminRequireAuth";
import { default as ShowCategories } from "./components/admin/category/Show";
import { default as CreateCategory } from "./components/admin/category/Create";
import { default as EditCategory } from "./components/admin/category/Edit";
import { default as ShowBrands } from "./components/admin/brand/Show";
import { default as CreateBrand } from "./components/admin/brand/Create";
import { default as EditBrand } from "./components/admin/brand/Edit";
import { default as ShowProducts } from "./components/admin/product/Show";
import { default as CreateProducts } from "./components/admin/product/Create";
import { default as EditProducts } from "./components/admin/product/Edit";
import Register from "./components/Register";
import { default as UserLogin } from "./components/Login";
import Profile from "./components/front/Profile";
import { UserRequireAuth } from "./components/UserRequireAuth";
import Confirmation from "./components/Confirmation";
import  ShowOrders  from "./components/admin/orders/ShowOrders";
import OrderDetails from "./components/admin/orders/OrderDetails";
import MyOrders from "./components/front/MyOrders";
import {default as UserOrderDetails} from "./components/front/OrderDetails";
import Shipping from "./components/admin/shipping/Shipping";
import Users from "./components/admin/users/Users";
import ChangeAdminPassword from "./components/admin/users/ChangeAdminPassword";
import ChangeUserPassword from "./components/front/ChangeUserPassword";
import ShowOrdersByVisa from "./components/admin/orders/ShowOrdersByVisa";
import OrderDetailsByVisa from "./components/admin/orders/OrderDetailsByVisa";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />

          <Route path="/account/register" element={<Register />} />
          <Route path="/account/login" element={<UserLogin />} />

          <Route
            path="/checkout"
            element={
              <UserRequireAuth>
                <CheckOut />
              </UserRequireAuth>
            }
          />

          <Route
            path="/account"
            element={
              <UserRequireAuth>
                <Profile />
              </UserRequireAuth>
            }
          />

          <Route
            path="/account/orders"
            element={
              <UserRequireAuth>
                <MyOrders />
              </UserRequireAuth>
            }
          />

           <Route
            path="/account/orders/details/:id"
            element={
              <UserRequireAuth>
                <UserOrderDetails />
              </UserRequireAuth>
            }
          />

          <Route
            path="/order/confirmation/:id"
            element={
              <UserRequireAuth>
                <Confirmation />
              </UserRequireAuth>
            }
          />

          <Route
          path="/account/changePassword"
          element={
            <UserRequireAuth>
              <ChangeUserPassword />
            </UserRequireAuth>
          }
           />



          <Route path="/admin/login" element={<Login />} />
          <Route
            path="admin/dashboard"
            element={
              <AdminRequireAuth>
                <Dashbord />
              </AdminRequireAuth>
            }
          />
          <Route
            path="/admin/categories"
            element={
              <AdminRequireAuth>
                <ShowCategories />
              </AdminRequireAuth>
            }
          />
          <Route
            path="/admin/categories/create"
            element={
              <AdminRequireAuth>
                <CreateCategory />
              </AdminRequireAuth>
            }
          />
          <Route
            path="/admin/categories/edit/:id"
            element={
              <AdminRequireAuth>
                <EditCategory />
              </AdminRequireAuth>
            }
          />

          <Route
            path="/admin/brands"
            element={
              <AdminRequireAuth>
                <ShowBrands />
              </AdminRequireAuth>
            }
          />
          <Route
            path="/admin/brands/create"
            element={
              <AdminRequireAuth>
                <CreateBrand />
              </AdminRequireAuth>
            }
          />
          <Route
            path="/admin/brands/edit/:id"
            element={
              <AdminRequireAuth>
                <EditBrand />
              </AdminRequireAuth>
            }
          />
          <Route
            path="/admin/products"
            element={
              <AdminRequireAuth>
                <ShowProducts />
              </AdminRequireAuth>
            }
          />
          <Route
            path="/admin/products/create"
            element={
              <AdminRequireAuth>
                <CreateProducts />
              </AdminRequireAuth>
            }
          />
          <Route
            path="/admin/products/edit/:id"
            element={
              <AdminRequireAuth>
                <EditProducts />
              </AdminRequireAuth>
            }
          />
          <Route
          path="/admin/orders" 
          element={
            <AdminRequireAuth>
              <ShowOrders />
            </AdminRequireAuth>
          }
          />
          <Route
          path="/admin/order/:id" 
          element={
            <AdminRequireAuth>
              <OrderDetails />
            </AdminRequireAuth>
          }
          />

          <Route
          path="/admin/shipping" 
          element={
            <AdminRequireAuth>
              <Shipping />
            </AdminRequireAuth>
          }
          />

          <Route
          path="/admin/users" 
          element={
            <AdminRequireAuth>
              <Users />
            </AdminRequireAuth>
          }
          />

           <Route
          path="/admin/changePassword" 
          element={
            <AdminRequireAuth>
              <ChangeAdminPassword />
            </AdminRequireAuth>
          }
          />

          <Route
          path="/admin/orders/visaOrders"
            element={
              <AdminRequireAuth>
                <ShowOrdersByVisa />
              </AdminRequireAuth>
            }
           /> 


           <Route
           path="/admin/orders/visaOrders/updateOrdeStatus/:id"
           element={
         <AdminRequireAuth >
           <OrderDetailsByVisa />
         </AdminRequireAuth>
           }
            />

        </Routes>
      </BrowserRouter>

      <ToastContainer />
    </>
  );
}

export default App;
