// import { getMensProducts,getMensProducts1 } from "../allApi/Shopapi"
import { useState,useEffect } from "react"
import { ShopCard } from "./ShopCard"
import { getFakeStoreCategory, getEscuelaProducts } from "../allApi/Shopapi";
import { useSearchParams } from "react-router-dom";
import "./Shop.css"

export const Shop =() => {
    const [lod,setLod] = useState(true)
    const [product,setProduct] = useState([])

    const [ searchParams ]= useSearchParams();
    const q = searchParams.get("q") || "";


    const filtered = product.filter((p) =>
      p.title.toLowerCase().includes(q.toLowerCase())

    );


    useEffect(() => {
        const fetchAllProducts = async () => {
          try {
            // FakeStore categories
            // "mens%20clothing"
            // "jewelery"
            const fakeClothing = await getFakeStoreCategory("men's clothing");
            const fakeJewelry = await getFakeStoreCategory("jewelery");
            

            // Escuela API multiple calls to get 500 products
            const escuela1 = await getEscuelaProducts(100, 0);
            const escuela2 = await getEscuelaProducts(100, 100);
            const escuela3 = await getEscuelaProducts(100, 200);
            const escuela4 = await getEscuelaProducts(100, 300);
            const escuela5 = await getEscuelaProducts(100, 400);

            // Combine all products
            const allProducts = [
              ...fakeClothing.data.map(p => ({ ...p, images: [p.image] })),
              ...fakeJewelry.data.map(p => ({ ...p, images: [p.image] })),
              ...escuela1.data,
              ...escuela2.data,
              ...escuela3.data,
              ...escuela4.data,
              ...escuela5.data,
            ];

            setProduct(allProducts);
          } catch (error) {
            console.log(error);
          } finally {
            setLod(false);
          }
        };

        fetchAllProducts();
    }, []);


 
    if(lod){
        return <h1>logging shop....</h1>
    }
    return(<section className="contener">
        <div className="mens">
            <ul className="main-ul-sop grid grid-4-colum">
                {
                    filtered && filtered.map((valu,index) => {
                        return <ShopCard key={index} valu={valu} index={index}/>
                    })
                }
            </ul>
        </div>

        

    </section>)
}