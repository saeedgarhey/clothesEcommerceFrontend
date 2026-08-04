import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "./context/Cart ";
import { useForm } from "react-hook-form";
import axios from "axios";
import { apiurl51, apiurl81, apiurlPayment, userToken } from "./common/http";
import { toast } from "react-toastify";
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

const CheckoutForm = () => {
  const navigate = useNavigate();
  const { cart, subTotal, shipping, grandTotal,setCart} = useContext(CartContext);
  const [paymentMethod, SetPaymentMethod] = useState("COD");

  // Stripe
const [loading, setLoading] = useState(false);
const stripe = useStripe();
const elements = useElements();
const [paymentStatus, setPaymentStatus] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      address: "",
      city: "",
      state: "",
      zip: "",
      mobile: "",
    },
  });


 const fetchAccount = async () => {
    try {
      const res = await axios.get(apiurl81, {
        headers: {
          Authorization: `Bearer ${userToken()}`,
        },
      });
      console.log(res.data);
      const result = res.data;
      if (result.status === 200) {
        reset({
          name: result.data.name,
          email: result.data.email,
          address: result.data.address,
          city: result.data.city,
          state: result.data.state,
          zip: result.data.zip,
          mobile: result.data.mobile,
        });
      }
    } catch (err) {
      console.log("something went wrong");
      const errorMessage =
        err.response?.data?.message || err.message || "Unknown error";
      console.log(errorMessage);
    }
  };

  useEffect(() => {
    fetchAccount();
  }, [reset]);



  const handelPaymentMethod = (e) => {
    SetPaymentMethod(e.target.value);
  };

 
  const processOrder = async (data) => {
   console.log(data);

   setLoading(true);
   setPaymentStatus("");

   if(paymentMethod === "COD"){
   await saveOrder(data, 'not paid');

   //setLoading(false);
   }else{
                          

    // Fetch the client secret from the server
const response = await fetch(apiurlPayment, {
    method: "POST",
    headers: {
        'Content-type': 'application/json',
            'Accept': 'application/json',
            'Authorization' : `Bearer ${userToken()}`
        },
        body: JSON.stringify({ amount: grandTotal()*100 }), 
});

const result = await response.json();

if (!result.clientSecret) {
    setPaymentStatus("Unable to process payment. Please try again.");
    setLoading(false);
    return;
}

// Ensure Stripe and Elements are loaded
if (!stripe || !elements) {
    setPaymentStatus("Stripe is not ready. Please try again later.");
    setLoading(false);
    return;
}

const clientSecret = result.clientSecret;
const cardElement = elements.getElement(CardElement);

const paymentResult = await stripe.confirmCardPayment(clientSecret, {
    payment_method: {
        card: cardElement,
        billing_details: {
            name: data.name,
            email: data.email,
            address: {
                line1: data.address,
                city: data.city,
                state: data.state,
                postal_code: data.zip,
            },
        },
    },
});

if (paymentResult.error) {
    setPaymentStatus(`Payment failed: ${paymentResult.error.message}`);
} else if (paymentResult.paymentIntent.status === "succeeded") {
    saveOrder(data,'paid');
    setPaymentStatus("Payment successful!");
}

   }
  };

  
   const saveOrder = async (orderData,paymentStatus) => {
    const newOrderData = {
      ...orderData,
       grand_total: grandTotal(),
       subtotal: subTotal(),
       shipping: shipping(),
       discount: 0,
       payment_methode: paymentMethod,
       payment_status: paymentStatus,
       status: 'pending',
       cart: cart
    };
  try {
    const res = await axios.post(apiurl51, newOrderData, {
      headers: {
        Authorization: `Bearer ${userToken()}`
      }
    });
    console.log(res.data);
      const result = res.data;
      //console.log(result)
      if (result.status === 200) {
        toast.success(result.message);
        localStorage.removeItem('cart');
         setCart([]);
        setLoading(false);
       navigate(`/order/confirmation/${result.order_id}`);
        
      }
    } catch (error) {
     // toast.error("Error saving order:", error.message);
      toast.error(error.message);

    }

  }
  return (
   <div className="container pb-5">
        <div className="row">
          <div className="col-md-12">
            <nav aria-label="breadcrumb" className="py-4">
              <ol className="breadcrumb">
                <li className="breadcrumb-item">
                  <Link to="/">Home</Link>
                </li>

                <li className="breadcrumb-item active" aria-current="page">
                  CheckOut
                </li>
              </ol>
            </nav>
          </div>
        </div>

        <form onSubmit={handleSubmit(processOrder)}>
          <div className="row">
            <div className="col-md-7">
              <h3 className="border-bottom pb-3">
                <strong>Billing Details</strong>
              </h3>

              <div className="row pt-3">
                <div className="col-md-6">
                  <div className="mb-3">
                    <input
                      {...register("name", { required: "Name is required" })}
                      type="text"
                      className={`form-control ${errors.name && "is-invalid"}`}
                      placeholder=" Name"
                    />
                    {errors.name && (
                      <p className="invalid-feedback text-danger">
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mb-3">
                    <input
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Invalid email address",
                        },
                      })}
                      type="email"
                      className= {`form-control ${errors.email && "is-invalid"}`}
                      placeholder="Email"
                    />
                    {errors.email && (
                      <p className="invalid-feedback text-danger"> {errors.email.message} </p>  )}
                  </div>
                </div>

                <div className="mb-3">
                  <textarea
                      {...register("address", { required: "Address is required" })}
                    className={`form-control ${errors.address && "is-invalid"}`}
                    rows={3}
                    placeholder="Address"
                  ></textarea>
                  {errors.address && (
                    <p className="invalid-feedback text-danger">
                      {errors.address.message}
                    </p>
                  )}
                </div>

                <div className="col-md-6">
                  <div className="mb-3">
                    <input
                        {...register("city", { required: "City is required" })}
                      type="text"
                      className={`form-control ${errors.city && "is-invalid"}`}
                      placeholder="City"
                    />
                    {errors.city && (
                      <p className="invalid-feedback text-danger">
                        {errors.city.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mb-3">
                    <input
                      {...register("state", { required: "State is required" })}
                      type="text"
                      className={`form-control ${errors.state && "is-invalid"}`}
                      placeholder="State"
                    />
                    {errors.state && (
                      <p className="invalid-feedback text-danger">
                        {errors.state.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mb-3">
                    <input
                      {...register("zip", { required: "Zip code is required" })}
                      type="number"
                      className={`form-control ${errors.zip && "is-invalid"}`}
                      placeholder="Zip Code"
                    />
                    {errors.zip && (
                      <p className="invalid-feedback text-danger">
                        {errors.zip.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mb-3">
                    <input
                      {...register("mobile", { required: "Mobile number is required" })}
                      type="number"
                      className={`form-control ${errors.mobile && "is-invalid"}`}
                      placeholder="Mobile Number"
                    />
                    {errors.mobile && (
                      <p className="invalid-feedback text-danger">
                        {errors.mobile.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-5">
              <h3 className="border-bottom pb-3">
                <strong>Items</strong>
              </h3>

              <table className="tabel">
                <tbody>
                  {cart &&
                    cart.map((item) => {
                      return (
                        <tr className="border-bottom" key={item.id}>
                          <td className="pb-2 pt-2" width={100}>
                            <img src={item.image_url} alt="" width={80} />
                          </td>
                          <td width={600} valign="top">
                            <h4>{item.title}</h4>
                            <div className="d-flex align-items-center pt-1">
                              <span>${item.price.toFixed(2)}</span>
                              <div className="ps-3">
                                {item.size && (
                                  <button className="btn btn-size">
                                    {item.size}
                                  </button>
                                )}
                              </div>
                            </div>
                          </td>
                          <td width={600}>x{item.quantity}</td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>

              <div className="row ">
                <div className="  ">
                  <div className="d-flex  justify-content-between border-bottom py-2 ">
                    <div> Sub Total </div>
                    <div>${subTotal().toFixed(2)}</div>
                  </div>
                  <div className="d-flex  justify-content-between  border-bottom py-2">
                    <div> Shipping</div>
                    <div>${shipping().toFixed(2)}</div>
                  </div>
                  <div className="d-flex  justify-content-between  border-bottom py-2">
                    <div>
                      <strong> Grand Total</strong>
                    </div>
                    <div>${grandTotal().toFixed(2)}</div>
                  </div>
                </div>
              </div>
              <h3 className="border-bottom pb-3 pt-3">
                <strong>Payment Method</strong>
              </h3>

              <div>
                <input
                  type="radio"
                  onChange={handelPaymentMethod}
                  checked={paymentMethod == "stripe"}
                  value={"stripe"}
                />
                <label className="form-label ps-1" htmlFor="">
                  Stripe
                </label>

                <input
                  type="radio"
                  className="ms-5"
                  onChange={handelPaymentMethod}
                  checked={paymentMethod == "COD"}
                  value={"COD"}
                />
                <label className="form-label ps-1 " htmlFor="">
                  COD
                </label>
              </div>


                   {
                        paymentMethod == "stripe" && <div className='border p-3'>
                                    <CardElement />
                                </div>
                   }



              <div className="d-flex ">
                <button disabled={loading} className="btn btn-primary text-uppercase">
                  
                  {loading ? 'Please Wait ...' : 'Pay Now'}
                </button>
              </div>

                 {paymentStatus && <p className="alert alert-info mt-3">{paymentStatus}</p>}
            </div>
          </div>
        </form>
      </div>
  )
}

export default CheckoutForm