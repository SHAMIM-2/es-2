
import { IoLocationSharp } from "react-icons/io5";
import { IoCallSharp } from "react-icons/io5";
import { IoIosSend } from "react-icons/io";
import { FaGithub } from "react-icons/fa";
// import { NavLink } from "react-router-dom";

import "./Footer.css"
export  const Footer = () => {
    return(<footer className="footer contener grid grid-6-colum">
        <div className="footer-1">
            
            <h6>es</h6>
            <p>awesome grocery store website template</p>
            <ul>
                <li><IoLocationSharp /> address:517 polash,narsingdi</li>
                <li><IoCallSharp /> call use(+088)- 1775864466</li>
                <li><IoIosSend /> email:hackershamim6@gmail.com</li>
                <li><FaGithub /><a href="https://github.com/SHAMIM-2/worldmapes.git" target="_blank"> SHAMIM-2</a></li>
            </ul>
            
        </div>


        <div className="footer-2 li">
            <p>company</p>
            <p>about use</p>
            <ul>
                <li>delivery information</li>
                <li>privacy policy</li>
                <li>terms & conditions</li>
                <li>contact us</li>
                <li>support center</li>
                <li>careers</li>
            </ul>

        </div>


        <div className="footer-3 li">
            <h6>account</h6>
            <ul>
                <li>sign in</li>
                <li>view cart</li>
                <li>my wishlist</li>
                <li>track my order</li>
                <li>help ticket</li>
                <li>shipping detalis</li>
                <li>compare Products</li>
            </ul>

        </div>


        <div className="footer-4 li ">
            <h6>corporate</h6>
            <ul>
                <li>become a vendor</li>
                <li>affiliate program</li>
                <li>farm</li>
                <li>farm careers</li>
                <li>our suppliers</li>
                <li>accessibility</li>
                <li>promotions</li>
            </ul>

        </div>


        <div className="footer-5 li">
            <h6>popular</h6>
            <ul>
                <li>milk & flavoured milk</li>
                <li>butter and margarine</li>
                <li>eggs substitutes</li>
                <li>marmalades</li>
                <li>sour cream and dips</li>
                <li>tea & kombucha</li>
                <li>cheese</li>
            </ul>

        </div>


        <div className="footer-6 li">
            <h6>install app</h6>
            <p>from app store or google play</p>
            <img src="10.png" alt="" width="50px" />
            <p>secured payment gateways</p>
            <img src="11.jpg" alt="" width="100px" />
        </div>
    </footer>)
}