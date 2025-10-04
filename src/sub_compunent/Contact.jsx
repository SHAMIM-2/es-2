import { TfiEmail } from "react-icons/tfi";
import { BiSolidLike } from "react-icons/bi";
import { BsInstagram } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaSquareUpwork } from "react-icons/fa6";
import { useState } from "react";
import "./Contact.css"
export const Contact = () => {
    const [valu,setValu] =useState({
        firstname:"",
        lestname:"",
        email:"",
        message:""
    })
    const handleChange = (e) => {
        const { name, value } = e.target;
        setValu((prev) => ({ ...prev, [name]: value }));
    };
    const sub = (e) => {
        e.preventDefault();
        console.log(valu)
       
        
    }
    return(<>
        <section className="contener grid grid-2-colum contact-main-section">
            <div className="contact-left">
                <div>
                    <p className="contact-header"> get in touch</p>
                    <p className="pera1">i'd like to hear from you!</p>
                    <p className="pera2">if you have any inquiries ou just want <br /> to say hi, please use the contact form!</p>
                </div>
                <div>
                    <p className="pera3"><span><TfiEmail /></span> hackershamim@gmail.com</p>
                    <ul>
                        <li><a href="#"><BiSolidLike /></a></li>
                        <li><a href=""><BsInstagram /></a></li>
                        <li><a href=""><FaFacebook /></a></li>
                        <li><a href=""><FaGithub /></a></li>
                        <li><a href=""><FaSquareUpwork /></a></li>


                    </ul>
                </div>
            </div>
            <div className="contact-right">
                <form onSubmit={sub}>
                    <div className="name">
                        <div className="name-first">
                            <label htmlFor="firstName">First name</label>
                            <input type="text" required autoComplete="off" name="firstname"  value={valu.firstname} onChange={handleChange}/>
                        </div>
                        <div className="name-lest">
                            <label htmlFor="firstName">lest name</label>
                            <input type="text" required autoComplete="off" name="lestname" value={valu.lestname} onChange={handleChange} />
                        </div>
                    </div>
                    <div className="email-box">
                        <label htmlFor="email">email</label>
                        <input className="email-input" type="email"  required autoComplete="off" name="email" value={valu.email} onChange={handleChange}/>
                    </div>
                    <div className="mess">
                        <label htmlFor="mess">message</label>
                        <textarea name="message" id="message" cols="30" rows="8"  value={valu.message}  onChange={handleChange} ></textarea>
                    </div>
                    <div className="btn">
                        <button type="submit">send</button>
                    </div>
                </form>
            </div>
            
        </section>
    </>)
}