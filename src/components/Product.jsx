import React, { useContext, useEffect, useState } from "react";
import Layout from "./common/Layout";
import { Link, useParams } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Thumbs, FreeMode, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { Rating } from "react-simple-star-rating";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import { apiurl36 } from "./common/http";
import axios from "axios";
import { CartContext } from "./context/Cart ";
import { toast } from "react-toastify";

const Product = () => {
  const params = useParams();

  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [rating, setRating] = useState(4);
  const [product, setProduct] = useState([]);
  const [productImages, setProductImages] = useState([]);
  const [productSizes, setProductSizes] = useState([]);
  const [sizeSelected, setSizeSelected] = useState(null);
  const {addToCart} = useContext(CartContext);
  const featchProduct = async () => {
    try {
      const res = await axios.get(`${apiurl36}/${params.id}`);
      // console.log(res.data);
      const result = res.data;
      console.log(result.data);
      if (result.status === 200) {
        setProduct(result.data);
        setProductImages(result.data.product_images);
        setProductSizes(result.data.product_sizes);
      }
    } catch (err) {
      console.log("some thing went wrong", err);
    }
  };

  const handleAddToCart = ()=>{
    if(productSizes.length > 0){
      if(sizeSelected == null){
        toast.error("Please select a size");
    }else{
      addToCart(product,sizeSelected);
      toast.success("Product added to cart");
    }
  }else{
    addToCart(product,null);
    toast.success("Product added to cart");
  }
  }
  useEffect(() => {
    featchProduct();
  }, []);
  return (
    <Layout>
      <div className="container product-detail">
        <div className="row">
          <div className="col-md-12">
            <nav aria-label="breadcrumb" className="py-4">
              <ol className="breadcrumb">
                <li className="breadcrumb-item">
                  <Link to="/">Home</Link>
                </li>
                <li className="breadcrumb-item" aria-current="page">
                  <Link to="/shop">Shop</Link>
                </li>
                <li className="breadcrumb-item active" aria-current="page">
                  {product.title}
                </li>
              </ol>
            </nav>
          </div>
        </div>
        <div className="row mb-5">
          <div className="col-md-5">
            <div className="row">
              <div className="col-2">
                <Swiper
                  style={{
                    "--swiper-navigation-color": "#000",
                    "--swiper-pagination-color": "#000",
                  }}
                  onSwiper={setThumbsSwiper}
                  loop={false}
                  direction={`vertical`}
                  spaceBetween={10}
                  slidesPerView={4}
                  freeMode={true}
                  watchSlidesProgress={true}
                  slideToClickedSlide={true}
                  modules={[FreeMode, Navigation, Thumbs]}
                  className="mySwiper mt-2"
                >
                  {productImages &&
                    productImages.map((img) => (
                      <SwiperSlide key={img.id}>
                        <div className="content">
                          <img
                            src={img.image_url}
                            alt=""
                            height={100}
                            className="w-100"
                          />
                        </div>
                      </SwiperSlide>
                    ))}
                </Swiper>
              </div>
              <div className="col-10">
                <Swiper
                  style={{
                    "--swiper-navigation-color": "#514d4d",
                    "--swiper-pagination-color": "#514d4d",
                  }}
                  loop={false}
                  spaceBetween={0}
                  navigation={true}
                  slideToClickedSlide={true}
                  thumbs={{
                    swiper:
                      thumbsSwiper && !thumbsSwiper.destroyed
                        ? thumbsSwiper
                        : null,
                  }}
                  modules={[FreeMode, Navigation, Thumbs]}
                  className="mySwiper2"
                >
                  {productImages &&
                    productImages.map((img) => (
                      <SwiperSlide key={img.id}>
                        <div className="content">
                          <img src={img.image_url} alt="" className="w-100" />
                        </div>
                      </SwiperSlide>
                    ))}
                </Swiper>
              </div>
            </div>
          </div>
          <div className="col-md-7">
            <h2>{product.title}</h2>
            <div>
              <Rating size={20} readonly initialValue={rating} />
              <span className="ps-2">10 Reviews</span>
            </div>
            <div className="price h3 py-3">
              ${product.price}{" "}
              <span className="text-decoration-line-through">
                ${product.compare_price}
              </span>
            </div>
            <div>{product.short_description}</div>
            <div className="sizes">
              
              {productSizes && productSizes.length > 0 &&
              <>
                <strong className="d-block pt-2 pb-1 ">Select size </strong>
                {productSizes.map((productsize) => (
                  <button
                    key={productsize.size.id}
                    onClick={() => setSizeSelected(productsize.size.name)}
                    className={`btn btn-size me-2 ${sizeSelected === productsize.size.name ? 'active' : ''}`}
                    
                  >
                    {productsize.size.name}
                  </button>
                ))}
                </>}
            </div>
            <div className="add-to-cart mt-4">
              <button onClick={()=>handleAddToCart()} className="btn btn-primary text-uppercase">
                Add to cart
              </button>
            </div>
            <hr />
            <div>
              <strong>SKU:</strong>
              {product.sku}
            </div>
          </div>
        </div>
        <div className="row pb-5">
          <div className="col-md-12">
            <Tabs
              defaultActiveKey="profile"
              id="uncontrolled-tab-example"
              className="mb-3"
            >
              <Tab eventKey="discription" title="Description">
               <div dangerouslySetInnerHTML={{__html:product.description}}>
               
               </div>
              </Tab>
              <Tab eventKey="reviews" title="Reviews (10)">
                Reviews area
              </Tab>
            </Tabs>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Product;
