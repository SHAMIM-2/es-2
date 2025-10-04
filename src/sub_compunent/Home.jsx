import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { IoIosSend } from "react-icons/io";
import { NavLink } from "react-router-dom"
import { useState,useEffect } from "react";
import axios from "axios";
import benar_data from "../allApi/jsondata/benar.json"
import meinProduct from "../allApi/jsondata/mainProduct.json"
import { BiDollar } from "react-icons/bi";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";

import "./Home.css"


import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

function NextArrow(props) {
  const { onClick } = props;
  return (
    <button className="arrow next" onClick={onClick}>
      <FaArrowRight />
    </button>
  );
}

function PrevArrow(props) {
  const { onClick } = props;
  return (
    <button className="arrow prev" onClick={onClick}>
      <FaArrowLeft />
    </button>
  );
}
export  const Home = () => {
    const[sidebar_main_content_img_pro_add,setSidebar_main_content_img_pro_add] = useState(false)
    const sidebar_main_content_img_pro_add_fun = () => {
      setSidebar_main_content_img_pro_add(!sidebar_main_content_img_pro_add)
    }
    const getCategoryColor = (category) => {
      let color;
      switch(category) {
        case "men's clothing":
          color = "red";
          break;
        case "jewelery":
          color = "gray";
          break;
        case "electronics":
          color = "yellow";
          break;
        case "women's clothing":
          color = " pink";
          break;
        default:
          color = "aqua";
      }
      return color;
    };
    const [lodin,setLodin] = useState(true);
    const [foods,setFood] = useState([]);
    useEffect(() =>{
      async function fun (){
        try{
          const res = await axios.get("https://world.openfoodfacts.org/category/dairies.json");
          const data = res.data.products;
          console.log(data)
          setFood(data)
        }catch(error){
          console.log(error)
        }finally{
          setLodin(false)
        }
      }
      fun();
    },[])
    if (lodin) {
      return (
        <section>
          <h1>Loading Home content...</h1>
        </section>
      ); // loading শুধু Home এর জন্য
    }
    const settings = { dots: false, infinite: true, slidesToShow: 1, slidesToScroll: 1, autoplay: true, nextArrow: <NextArrow />,prevArrow: <PrevArrow />,autoplaySpeed: 6000, speed: 1500,cssEase: "linear" };
    // const settings2 = { dots: false, infinite: true, slidesToShow: 7,responsive:[{breakpoint:1200,settings:{slidesToShow:5}},{breakpoint:800,settings:{slidesToShow:5}},{breakpoint:700,settings:{slidesToShow:4}},{breakpoint:600,settings:{slidesToShow:1}},{breakpoint:500,settings:{slidesToShow:1}},{breakpoint:400,settings:{slidesToShow:1}},{breakpoint:300,settings:{slidesToShow:1}}], slidesToScroll: 1, autoplay: true, nextArrow: <NextArrow />,prevArrow: <PrevArrow />,autoplaySpeed: 6000, speed: 1500,cssEase: "linear"};
    
    const settings2 = {
      dots: false,
      infinite: true,
      slidesToShow: 7,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 6000,
      speed: 1500,
      cssEase: "linear",
      nextArrow: <NextArrow />,
      prevArrow: <PrevArrow />,
      responsive:[
      {breakpoint:1200,settings:{slidesToShow:5}},
      {breakpoint:800,settings:{slidesToShow:5}},
      {breakpoint:700,settings:{slidesToShow:4}},
      {breakpoint:600,settings:{slidesToShow:1}},
      {breakpoint:500,settings:{slidesToShow:1}},
      {breakpoint:400,settings:{slidesToShow:1}},
      {breakpoint:300,settings:{slidesToShow:1}},
      {breakpoint:200,settings:{slidesToShow:1}}
    ]
    };

    return(<section className="contener home---">
       <Slider {...settings} className="Slider">
            <div className="img-div"> 
              <img src="1.jpeg" alt="1" />
              <div className="img-text">
                <h1>fresh vegetble big <br />discount</h1>
                <p>save up to 50% off your first order</p>
                <div className="img-text-div-btn">
                  <button><IoIosSend className="icon"/><input type="text"  placeholder="your email address"/></button>
                </div>
              </div>
            </div>
            <div className="img-div"> 
              <img src="2.jpeg" alt="1" />
              <div className="img-text">
                <h1>fresh vegetble big <br />discount</h1>
                <p>save up to 50% off your first order</p>
                <div className="img-text-div-btn">
                  <button><IoIosSend className="icon"/><input type="text"  placeholder="your email address"/></button>
                </div>
              </div>
            </div>
            <div className="img-div"> 
              <img src="3.jpeg" alt="1" />
              <div className="img-text">
                <h1>fresh vegetble big <br />discount</h1>
                <p>save up to 50% off your first order</p>
                <div className="img-text-div-btn">
                  <button><IoIosSend className="icon"/><input type="text"  placeholder="your email address"/></button>
                </div>
              </div>
            </div>
            <div className="img-div"> 
              <img src="4.jpg" alt="1" />
              <div className="img-text">
                <h1>fresh vegetble big <br />discount</h1>
                <p>save up to 50% off your first order</p>
                <div className="img-text-div-btn">
                  <button><IoIosSend className="icon"/><input type="text"  placeholder="your email address"/></button>
                </div>
              </div>
            </div>
           
        </Slider><br /><br /><br />
        <div className="featurd-categories">
          <div className="featurd-categories-text grid grid-2-colum">
            <h2>featured categories</h2>
            <ul>
              <li><NavLink to="#">coke & milk</NavLink></li>
              <li><NavLink to="#">coffes & teas</NavLink></li>
              <li><NavLink to="#">pet foods</NavLink></li>
              <li><NavLink to="#">vegetables</NavLink></li>
            </ul>
          </div>
        </div>
        <div className="featurd-categories-slider">
          <Slider {...settings2} className="ssss">
            {foods.slice(0, 10).map((item, index) => (
              <div className="featurd-categories-slider-box" key={index}>
                {/* <strong>{item.product_name || "No name"}</strong> */}
                {item.brands && <span className="featurd-categories-slider-box-name" >Brand: {item.brands.slice(0,10)}</span>}
                {item.image_url && (
                  <img  className="featurd-categories-slider-box-img"
                    src={item.image_url} 
                    alt={item.product_name} 
                    
                    
                  />
                )}
              </div>
            ))}
          </Slider>
        </div>

        {/* benar start ...... */}

        <div className="home-benar-div grid grid-3-colum">
          {benar_data.map((benar) => {
            return<> 
              <div key={benar.id} className="home-benar-div-box grid grid-2-colum" >
                <div>
                  <h3 className="home-benar-div-box-title">{benar.title}</h3>
                  <button className="home-benar-div-box-btn">{benar.btn}</button>
                </div>
                <div>
                  <img src={benar.img} alt="benar"  width="20" className="home-benar-div-box-img"/>
                </div>
              </div>
            </>
          })
          
          }
        </div>  


        {/* benar ends ...... */}


          {/* home-main-product-section start */}
        <div className="home-main-product-section">

          <div className="home-main-product-section-main-header">
            <h4>popular products</h4>
          </div>
          
          <div className="home-main-product-section-all-pructs grid grid-4-colum">
            {
              meinProduct && meinProduct.map((product) =>{
                return(  
                  <div className="home-main-product-section-all-pructs-section" key={product.id}>
                    <p className="category" style={{ background: getCategoryColor(product.category) }}>{product.category.slice(0,7)}</p>
                    <div className="home-main-product-section-all-pructs-section-top">
                      <img src={product.image} alt={product.title} width="30px" />
                    </div>
                    <div className="home-main-product-section-all-pructs-section-bottom">
                      <p className="title">{product.title.slice(0,25)}</p>
                      <p className="description">{product.description.slice(0,150)}</p>
                      <p><span className="rating">{product.rating["rate"]}</span></p>
                      <Rating rate={product.rating.rate} />
                      <p className="stock">stock : {product.rating["count"]}</p>
                      <p><BiDollar className="icon"/> <span className="price1">{parseInt(product.price)}</span>  <span className="price2"><BiDollar className="icon" />{`${parseInt(Number(product.price)*3)}`}</span></p>
                      <button><NavLink to={`/${product.id}`}>add to cat</NavLink></button>
                    </div>
                  </div>
                )
              })
            }
           
          </div>
        </div>

        {/* home-main-product-section ends */}


        {/* daily best sells  srat*/}
        
        <div className="daily-best-sells-main-section">
          <div className="daily-best-sells-main-section-title">
            <h5>daliy best sells</h5>
          </div>
          <div className="daily-best-sells-main-section-sidebar ">
            <div className="sideber">
              <img className="ii" src="8.png" alt="8" />
              <p>bring nature <br />into your home</p>
              <button onClick={sidebar_main_content_img_pro_add_fun}>shop now <FaArrowRightLong /></button>
            </div>
            <div className={`sidebar-main-content-img ${sidebar_main_content_img_pro_add?"sidebar-main-content-img-pro-remove":" sidebar-main-content-img-pro-add"}`}>
              <ul>
                {
                  meinProduct && meinProduct.map((valu) => {
                    return(<li key={valu.id} className="sidebar-main-content-img-pro">
                      <NavLink to={`/${valu.id}`} ><img src={valu.image} alt={valu.title} width="50px" /></NavLink>
                    </li>)
                  })
                }
              </ul>
            </div>
          </div>
        </div>

        {/* daily best sells  ends*/}


    </section>)
}


const Rating = ({ rate }) => {
  const fullStars = Math.floor(rate);      // 3
  const halfStar = rate % 1 >= 0.5;        // true
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0); // 1

  return (
    <div className="rating">
      {[...Array(fullStars)].map((_, i) => <FaStar key={"full"+i} color="gold" />)}
      {halfStar && <FaStarHalfAlt color="gold" />}
      {[...Array(emptyStars)].map((_, i) => <FaRegStar key={"empty"+i} color="gold" />)}
    </div>
  )
}