// import { useParams } from "react-router-dom"
// import { useEffect, useState } from "react"
// import { getEscuelaProducts } from "../allApi/Shopapi"
// import { useLocation } from "react-router-dom";

// export const Shopcardsub = () => {
//     const { id } = useParams()
//     const [product, setProduct] = useState(null)

//     useEffect(() => {
//         const fetchProduct = async () => {
//             try {
//                 const res = await getEscuelaProducts(id) // অথবা সব product state থেকে filter করতে পারিস
//                 const single = res.data.find(p => p.id === Number(id))
//                 setProduct(single)
//             } catch (err) {
//                 console.log(err)
//             }
//         }
//         fetchProduct()
//     }, [id])
    // const navi = useNavigate();
    // const back = () => {
    //     return navi(-1)
    // }

//     if (!product) return <h1>Loading single product...</h1>

//     return (
//         <div className="shopcardsubmaindiv-contener contener">
//            {  
//             product &&<div className="shopcardsubmaindiv">
//                    <div className="img">
//                         <img id="myimage" src={product.images} alt={product.title}/>
//                     </div>
                      
                    
//                    <div className="contents">
//                         <h1>{product.title}</h1>
//                         <p>{product.description}</p>
//                         <pre ><span className="price"><BiDollar />{product.price}  </span><span className="mainprice"><BiDollar />{product.price*10}</span></pre>
//                        <div className="-btn">
//                             <button >buy</button>
//                             <button onClick={ back}> Go back</button>
//                        </div>
//                    </div>
//                 </div>
//             }
//         </div>
//     )
// }






import { BiDollar } from "react-icons/bi"
import { useNavigate } from "react-router-dom"
import { useLocation } from "react-router-dom";
import { useState } from "react";
import "./Shopcardsub.css"
export const Shopcardsub = () => {
  const [b,setB] = useState("")
  const { state } = useLocation();
  const product = state?.product;
  const navi = useNavigate();
  const back = () => {
      return navi(-1)
  }
  const buy = () => {
  setB(product); // এখানে state এ product save হলো
  console.log("Selected Product:", b);
  };

  if (!product) return <h1 className="contener" >Product not found...</h1>;

  return (
    <div className="shopcardsubmaindiv-contener contener">
      <div className="shopcardsubmaindiv">
        <div className="img">
          <img src={product.images[0]} alt={product.title} />
        </div>
        <div className="contents">
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <pre>
            <span className="price"><BiDollar />{parseInt(product.price)}</span>
            <span className="mainprice"><BiDollar />{product.price*10}</span>
          </pre>
          <div className="-btn">
            <button onClick={ buy }>buy</button>
            <button onClick={back}>go back</button>
          </div>
          
        </div>
      </div>
    </div>
  );
};

