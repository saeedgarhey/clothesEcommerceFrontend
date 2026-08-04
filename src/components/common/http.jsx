export const apiUrl="http://cothesecommercebackend.test/api/admin/login"
export const apiurl1="http://cothesecommercebackend.test/api/categories"
export const apiurl2="http://cothesecommercebackend.test/api/categories"
export const apiurl3="http://cothesecommercebackend.test/api/categories"

export const apiurl11="http://cothesecommercebackend.test/api/brands"
export const apiurl12="http://cothesecommercebackend.test/api/brands"
export const apiurl13="http://cothesecommercebackend.test/api/brands"
export const apiurl14="http://cothesecommercebackend.test/api/brands"
export const apiurl15="http://cothesecommercebackend.test/api/brands"

export const apiurl21="http://cothesecommercebackend.test/api/products"
export const apiurl22="http://cothesecommercebackend.test/api/products"

//front end
export const apiurl31="http://cothesecommercebackend.test/api/latest-products"
export const apiurl32='http://cothesecommercebackend.test/api/featured-products'
export const apiurl33='http://cothesecommercebackend.test/api/get-categories'
export const apiurl34='http://cothesecommercebackend.test/api/get-brands'
export const apiurl35='http://cothesecommercebackend.test/api/get-products'
export const apiurl36="http://cothesecommercebackend.test/api/get-product"

export const apiurl41="http://cothesecommercebackend.test/api/register"
export const  apiurl42="http://cothesecommercebackend.test/api/login"

export const apiurl51="http://cothesecommercebackend.test/api/save-order"
export const apiurl52="http://cothesecommercebackend.test/api/order-details"

export const apiurl62='http://cothesecommercebackend.test/api/orders'
export const apiurl63="http://cothesecommercebackend.test/api/order"
export const apiurl64="http://cothesecommercebackend.test/api/update-order"

export const apiurl71="http://cothesecommercebackend.test/api/my-orders"

export const apiurl81="http://cothesecommercebackend.test/api/get-account-details"
export const apiurl82="http://cothesecommercebackend.test/api/update-profile"

export const apiurl91="http://cothesecommercebackend.test/api/get-shipping"
export const apiurl92="http://cothesecommercebackend.test/api/update-shipping"

export const apiurl100="http://cothesecommercebackend.test/api/get-shipping-front"

export const apiurlPayment="http://cothesecommercebackend.test/api/create-payment-intent"

export const apiurl101="http://cothesecommercebackend.test/api/get-users"
export const apiurl102="http://cothesecommercebackend.test/api/delete-user"
export const apiurl103="http://cothesecommercebackend.test/api/users-count"
export const apiurl104="http://cothesecommercebackend.test/api/change-password"


export const apiurl110="http://cothesecommercebackend.test/api/change-user-password"


export const apiurl120="http://cothesecommercebackend.test/api/orders-count"

export const apiurl130="http://cothesecommercebackend.test/api/products-count"

export const apiurl140="http://cothesecommercebackend.test/api/orders-count-stripe"
export const apiurl141="http://cothesecommercebackend.test/api/orders-by-stripe"

export const apiurl142="http://cothesecommercebackend.test/api/update-status-order-stripe"

export const adminToken = ()=>{
                const admininfo = JSON.parse(localStorage.getItem("adminInfo"));
                 return admininfo.token
 
}

export const userToken = ()=>{
  const userinfo = JSON.parse(localStorage.getItem("userInfo"));
   return userinfo.token
}

export  const STRIPE_PUBLIC_KEY='pk_test_51SDgQoDc6NnAZj0CXDoMatDIGfIEDjzpqmeCr5KDb90S7Ozd7gqepvbh6Sc5ccRLaFotYSmlro2KZ6crQc4kR9DN00eGPtc6BL'