import { CiSearch } from "react-icons/ci";
import product_data from "../allApi/jsondata/projuct.json"
import { coutrydata } from "../allApi/Country"
import { useState,useEffect } from "react";
import { FaLocationDot } from "react-icons/fa6";
import { FaCreativeCommonsNd } from "react-icons/fa6";
import { GiSelfLove } from "react-icons/gi";
import { BsCartFill } from "react-icons/bs";
import { RiAccountCircleFill } from "react-icons/ri";
import { BiSolidGridAlt } from "react-icons/bi";
import { FaFireAlt } from "react-icons/fa";
import { NavLink } from "react-router-dom"
import { ImHeadphones } from "react-icons/im";
import { useSearchParams } from "react-router-dom";
import "./Header.css"


export  const Header = () => {

    const [searchParams, setSearchParams] = useSearchParams();
    const searchmainheader = searchParams.get("q") || "";
    const [on,setOn] = useState(false);
    const [onl,setOnl] = useState(false);
    const [on3,setOn3] = useState(false)
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const[desh,setDesh] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [ search2,setSearch2] = useState("")
    const [ filter2,setFilter2] = useState([]);

    const onfun = () => {
        setOn(!on)
    }
    const locfun = () => {
        setOnl(!onl)
    }

    useEffect(() => {
        async function fetchData() {
            try{
                setLoading(true);
                const res = await coutrydata();
                const data =  res.data.data;
                console.log(data);
                setDesh(data)

            }catch(error){
                console.log(error)
            }finally{
                setLoading(false);
            }
        }
        fetchData()
        
    },[])

    // county useeffact
    useEffect(() => {
    const results = desh.filter((e) =>
        e.country.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(results);
    }, [search, desh]);

    // county useeffact


    // 
    // producr useeffact
    useEffect(() =>{
        const result = product_data.products.filter((e) =>{
            return e.name.toLowerCase().includes(search2.toLowerCase())
        })
        setFilter2(result) 
    },[search2,product_data.products])
    // producr useeffact 
    
    const productheandelar = (name) => {
        setSearch2(name)
    }
    const handleSelectCountry = (name) =>{
        setSearch(name)
    }
    const header_b_l_m_btn_contal = () => {
        setOn3(!on3)
    }
    return(<>
        <header>
            <nav className="contener">

                    {/* header top start  */}
                <div className="header-top grid grid-3-colum">
                    <div className="header-top-left">
                        <p>es</p>
                    </div>



                    <div className="header-top-center">
                        <div className="perent">
                            <p onClick={onfun} >clothing & beauty</p>
                            <div className={`header-top-center-input ${on?"on":"off"}`} >
                                <input type="text" value={search2}  onChange={(e) => setSearch2(e.target.value)}/>
                                <ul>
                                    {
                                        filter2.map((valu) => {
                                            return <li key={valu.id} onClick={() => productheandelar(valu.name)}>{`${valu.name.slice(0,15)}...`}</li>
                                        })
                                    }
                                </ul>
                            </div>
                        </div>
                        <div className="search-div">
                            <input type="text" placeholder="search for items"value={searchmainheader}  onChange={(e) => setSearchParams({ q: e.target.value })} /> <span className="search-div-span" ><CiSearch /></span>
                        </div>
                    </div>



                    <div className="header-top-right">
                        <div className="locaton-div-header-top-right">
                            <p>{loading}</p>
                            <p className="locaton-div-header-top-right-name" onClick={locfun}>📍location</p>
                            <div  className={`locaton-div-header-top-right-box ${onl?"on":"off"}`}>
                                <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} />
                                <ul>
                                    {
                                        filtered.map((valu,index) => {
                                            return <li key={index} onClick={() => handleSelectCountry(valu.country)}><FaLocationDot />{`${valu.country.slice(0,15)}...`}</li>
                    
                                        })
                                    }
                                </ul>
                            </div>

                        </div>
                        <div className="header-top-right-ends">
                            <ul>
                                <li>
                                    <span><FaCreativeCommonsNd /></span>compara
                                </li>
                                <li>
                                    <span><GiSelfLove /></span>wishlish
                                </li>
                                <li>
                                    <span><BsCartFill /></span>cart
                                </li>
                                <li>
                                    <span><RiAccountCircleFill /></span> account
                                </li>
                            </ul>
                        </div>

                    </div>
                </div>
                {/* header top ends  */}


                {/* header Buttom start  */}
                {/* <br /><br /><br /> */}
                <div className="header-buttom grid grid-3-colum">
                    <div className="header-b-l-m">
                        <div className="header-b-l-m-btn" onClick={header_b_l_m_btn_contal}>
                            <span><BiSolidGridAlt /></span><button>browse all categories</button>
                        </div>
                        <div className={` header-b-l-m-ul ${on3? "add":"remove"}`}>
                            <ul>
                               <li>ok</li>
                               <li>ok</li>
                               <li>ok</li>
                               <li>ok</li>
                               <li>ok</li>
                               <li>ok</li>
                               <li>ok</li>
                            </ul>
                        </div>
                    </div>

                    <div className="header-b-c-m">
                        <ul>
                            <li><FaFireAlt /><span>deals</span></li>
                            <li><NavLink  to="/"><span>home</span></NavLink></li>
                            <li><NavLink  to="/aboute"><span>about</span></NavLink></li>
                            <li><NavLink  to="/shop"><span>shop</span></NavLink></li>
                           
                            <li><NavLink  to="/blog"><span>blog</span></NavLink></li>
                            <li><NavLink  to="/contact"><span>contact</span></NavLink></li>
                        </ul>
                    </div>

                    <div className="header-b-r-m">
                        <div className="header-b-r-m-icon"><ImHeadphones /></div>
                        <div>
                            <p className="p111">1900-888</p>
                            <p className="p222">24/7 support contact</p>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    </>)
}