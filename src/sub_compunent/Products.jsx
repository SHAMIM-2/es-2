import { useParams } from "react-router-dom"
import meinProduct from "../allApi/jsondata/mainProduct.json"
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { BiDollar } from "react-icons/bi";
// import { useState } from "react";
import "./Products.css"
// import { useState } from "react";
import { useNavigate } from "react-router-dom";
export const Products = () => {
    // const [pro,serPro] = useState(true)
    const back = useNavigate()
    const { id } = useParams();
    const backfun = () => {
        return back(-1)
    }
    const product = meinProduct.find(p => p.id === (Number(id)));
    console.log(product)
    
    if (!product) {
        return <h2>loding....</h2>;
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

    return(
    <div className="onproduct contener ">
        <p className="category1" style={{ background: getCategoryColor(product.category) }}>{product.category.slice(0,7)}</p>
        <div className="onproduct-sub">
            
            <div className="home-main-product-section-all-pructs-section-top1">
              <img src={product.image} alt={product.title}/>
            </div>
            <div className="home-main-product-section-all-pructs-section-bottom1">
              <p className="title1">{product.title}</p>
              <p className="description1">{product.description}</p>
              <Rating rate={product.rating.rate} />
              <p className="stock1">stock : {product.rating["count"]}</p>
              <p><BiDollar className="icon1"/> <span className="price11">{parseInt(product.price)}</span>  <span className="price22"><BiDollar className="icon1" />{`${parseInt(Number(product.price)*3)}`}</span></p>
             
              <button  onClick={backfun}>go back</button >
            </div>
        </div>
    </div>)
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