import { createContext, useEffect, useState } from "react";
import { apiurl100 } from "../common/http";
import axios from "axios";


export const CartContext = createContext();
 export const CartProvider =({children}) => {
    const [cart,setCart] = useState(JSON.parse(localStorage.getItem('cart')) || []);
    const [shippingCost,setShippingCost]=useState(0);

    const addToCart = (product,size=null) => {
        const updatedCart = [...cart];
        if(cart.length === 0) {  // in first time if cart is empty then add product directly // this block of if condation is not important i can delete it but i leave it  to understand the logic easily
            updatedCart.push({
                id:`${product.id}-${Math.floor(Math.random() * 1000000)}`,
                product_id: product.id,
                size: size,
                title:product.title,
                price: product.price,
                image_url: product.image_url,
                quantity: 1
            });
        }else{
          if(size != null){  
                            // increse quantity if product exist and size of product exist 
            const isProductExist =  updatedCart.find(item => item.product_id === product.id && item.size === size);//search in the cart
            if(isProductExist){  // if product exist in the cart 
                isProductExist.quantity += 1; // then increase quantity
            }else{ // if product not exist in the cart then add to cart
                updatedCart.push({
                    id:`${product.id}-${Math.floor(Math.random() * 1000000)}`,
                    product_id: product.id,
                    size: size,
                    title:product.title,
                    price: product.price,
                    image_url: product.image_url,
                    quantity: 1
                });
            }
          }else{ // if product exist in the cart and size = null then increse quantity
            const isProductExist =  updatedCart.find(item => item.product_id === product.id);
             if(isProductExist){
                isProductExist.quantity += 1;
            }else{ // if product not exist in the cart then add to cart
                updatedCart.push({
                    id:`${product.id}-${Math.floor(Math.random() * 1000000)}`,
                    product_id: product.id,
                    size: size,
                    title:product.title,
                    price: product.price,
                    image_url: product.image_url,
                    quantity: 1
                });
            } 
          }
        }


        setCart(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));

    }

     const shipping = ()=>{
         let shippingAmount = 0;
            cart.forEach(item => {
                shippingAmount +=  item.quantity * shippingCost;
            });
            return shippingAmount;
           
        }
        const subTotal = () => {
            let total = 0;
            cart.forEach(item => {
                total += item.price * item.quantity;
            });
            return total;
        }

        const grandTotal = () => {
            return shipping() + subTotal();
        }

        const updateQuantity = (itemId, newQuantity) => {
            const updatedCart = cart.map(item => {
                if (item.id === itemId) {
                    return { ...item, quantity: newQuantity };
                }
                return item;
            });
            setCart(updatedCart);
            localStorage.setItem('cart', JSON.stringify(updatedCart));
        };

        const removeFromCart = (itemId) => {
            const updatedCart = cart.filter(item => item.id !== itemId);
            setCart(updatedCart);
            localStorage.setItem('cart', JSON.stringify(updatedCart));
        }

        const getCartCount = () => {
            let count = 0;
            cart.forEach(item => {
                count += item.quantity;
            });
            return count;
        };

        useEffect(()=>{
            const fetchShipping = async () =>{
        try{
           const res = await axios.get(apiurl100);
        console.log(res.data);
        const result =res.data;
        if(result.status === 200){

            setShippingCost(result.data.shipping_charge);
            
        }
        }catch(err){
             console.log('something went wrong');
             setShippingCost(0);
        }
      };
      
      fetchShipping();
        },[]);

  return (
    <CartContext.Provider value={{ cart, addToCart,shipping,subTotal,grandTotal,updateQuantity,removeFromCart,getCartCount,setCart }}>
      {children}
    </CartContext.Provider>
  );
}