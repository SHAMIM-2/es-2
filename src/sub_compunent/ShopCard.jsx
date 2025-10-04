import "./ShopCard.css"
import { BiDollar } from "react-icons/bi";
import { NavLink } from "react-router-dom";
export const ShopCard = ({valu}) => {
    const{description,images,price,title} = valu;
    return(<li className="main-li-sop-card" >
        {
         images&& <img src={images} alt={title} ></img>
        }
        <h1>{title.slice(8,title.length)}</h1>
        <p className="description">{description}</p>
        <pre className="price"><span className="pppp"><BiDollar />{price}  </span><span className="mainprice"><BiDollar />{price*10}</span></pre>
        <NavLink to={`/shop/${valu.id}`} state={{ product: valu }}><button >buy</button></NavLink>
            
    </li>)
}

