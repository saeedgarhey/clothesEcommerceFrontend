import React, { useContext, useState } from 'react'
import Layout from './common/Layout'
import { Link } from 'react-router-dom'
import { CartContext } from './context/Cart '
const Cart = () => {
    const {cart,subTotal,grandTotal,shipping,updateQuantity,removeFromCart} = useContext(CartContext);
     
    
    const handelQuantity = (e, itemId) => {
        const newQuantity = Number(e.target.value);
             updateQuantity(itemId, newQuantity);
    }

    const handleDelete = (itemId) => {
    const confirm =  window.confirm('Are you sure you want to remove this item from the cart?') ;
    if(confirm){
        removeFromCart(itemId);
    }
    }
  return (
    <Layout>
        <div className="container pb-5">
          {cart.length > 0 ? (
            <>
             <div className="row">
          <div className="col-md-12">
            <nav aria-label="breadcrumb" className="py-4">
              <ol className="breadcrumb">
                <li className="breadcrumb-item">
                  <Link to="/">Home</Link>
                </li>
               
                <li className="breadcrumb-item active" aria-current="page">
                 Cart
                </li>
              </ol>
            </nav>
          </div>
          <div className="col-md-12">
            <h2 className='border-bottom pb-3'>Cart</h2>
            <table className='tabel'>
                      <tbody>
                        {cart.map((item) => ( 
                        <tr className='border-bottom' key={item.id}>
                            <td width={100}><img src={item.image_url} alt="" width={80}/></td>
                            <td width={600} valign='top' >
                                <h4 >{item.title}</h4> 
                                <div className='d-flex align-items-center pt-1'>
                                
                                <span>${item.price}</span>
                                <div className='ps-3'>
                                    {item.size &&
                                    <button className='btn btn-size'>{item.size}</button>
                               }
                                </div>
                                </div>
                            </td>
                            <td width={600} >
                                <input min={1} max={10} style={{width:'100px'}} type="number" value={ item.quantity} onChange={(e)=>{handelQuantity(e,item.id)}} className='form-control' />
                                </td>
                            <td>
                              <Link to="#" onClick={()=>{handleDelete(item.id)}}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-trash3" viewBox="0 0 16 16">
                                  <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5"/>
                               </svg>
                              </Link>
                            </td>
                        </tr>
                         ))}
                      </tbody>
            </table>
          </div>
          
        </div>
        <div className="row justify-content-end ">
            <div className="  col-md-3">
                <div className="d-flex  justify-content-between border-bottom py-2 ">
                    <div>  Sub Total  </div>
                    <div>${subTotal().toFixed(2)}</div>
                </div>
                <div className="d-flex  justify-content-between  border-bottom py-2">
                    <div> Shipping</div>
                        <div>${shipping().toFixed(2)}</div>
                    
                </div>
                <div className="d-flex  justify-content-between  border-bottom py-2">
                    <div><strong> Grand Total</strong></div>
                        <div>${grandTotal().toFixed(2)}</div>
                </div>
                <div className="d-flex justify-content-end py-3">
                    <Link to="/checkout">   <button className='btn btn-primary text-uppercase'>Proceed TO CHECKOUT</button></Link>
                       </div>
            </div>
        </div>
            </>
          ) : (
            <div className='text-center py-5'>
                <h2>Your Cart is Empty</h2>
                <Link to="/" className='btn btn-primary text-uppercase'>Continue Shopping</Link>
            </div>
          )} 
          
        </div>
    </Layout>
  )
}

export default Cart