import "./About.css"
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
export  const Aboute = () => {
    const settings = {
        dots: false,
        infinite: true,
        autoplaySpeed: 6000,
         speed: 1000,
         cssEase: "linear",
        slidesToShow: 1,  // number of products visible
        slidesToScroll: 1,
        autoplay: true,
        
    }
    return(<section>
       <section className="about-mainsection contener grid grid-2-colum"> 
            <div className="about-top">
                <h1>about us</h1>
                <p>ES is guided by four principles: customer obsession rather <br /> than competitor focus, passion for invention, <br /> commitment to operational excellence, and long-term  We strive <br />to be Earth’s most customer-centric <br />company, Earth’s best employer, and Earth’s safest place to work.</p>
                
            </div>
            
            <div className="sider sider---">
                <Slider  {...settings}>
                    {/* <img src="13.jpg" alt="s" /> */}
                    <img src="17.jpg" alt="s" />
                    <img src="18.jpg" alt="s" />
                    <img src="19.jpg" alt="s" />
                </Slider>
            </div>
            
       </section>
       {/* <section className="contener about-mainsection-center">
            <div>
                <img src="14.png" alt="14" width="100%" />
            </div>
            <div  className="about-mainsection-center-contenet">
                <h2>ES “Day 1” mentality is our approach to doing everything with the energy and entrepreneurial spirit of a new organization on its first day.</h2>
                <p>Working to earn and keep our customers’ trust is the single biggest driver of ES Day 1 approach. ES decision-making process asks employees to consider whether an action is a one-way door—consequential and nearly irreversible—or a two-way door, easy to change course and go back. Discover more about who we are through our Leadership Principles.</p>
            </div>
       </section> */}
       <Components /> 
       <Components3/>
       <section>
        <Components2 />
       </section>
       <Components4 />
    </section>)
}


const Components = () => {
    return(<>
        <section className="contener about-mainsection-center">
                <div>
                    <img src="14.png" alt="14" width="100%" />
                </div>
                <div  className="about-mainsection-center-contenet">
                    <h2>ES “Day 1” mentality is our approach to doing everything with the energy and entrepreneurial spirit of a new organization on its first day.</h2>
                    <p>Working to earn and keep our customers’ trust is the single biggest driver of ES Day 1 approach. ES decision-making process asks employees to consider whether an action is a one-way door—consequential and nearly irreversible—or a two-way door, easy to change course and go back. Discover more about who we are through our Leadership Principles.</p>
                </div>
        </section>
    </>)
}
const Components2 = () => {
    return(<>
        <section className="contener about-mainsection-center">
                <div>
                    <img src="23.jpg" alt="14" width="100%" />
                </div>
                <div  className="about-mainsection-center-contenet">
                    <h2>We invest in the success of our employees</h2>
                    <p>A new employee joined our company, he was a little hesitant at first.

                        But with training, guidelines, and support from seniors, he quickly became proficient.

                        We don't just do the work, we also spend time and resources on developing their skills.Gradually, he gained the ability to lead his own team.

                        This is how we invest in employee success, ensuring the growth of both the company and the employee....
                    </p>
                </div>
        </section>
    </>)
}
const Components3 = () => {
    return(<>
        <section className="contener about-mainsection-center-2">
        <div>
            <h3>Learn more about us</h3>
        </div>
        <div className="about-mainsection-center-2-contens grid grid-3-colum">
            <div className="div1 ">
                <img src="20.jpg" alt="20"  width="300px"/>
                <h4>What We Do</h4>
                <p>While our business has evolved over the years, one constant is customers’ desire for lower prices, better selection, and convenient services.</p>
            </div>
            <div className="div1 ">
                <img src="21.jpg" alt="20"  width="300px"/>
                <h4>Reports</h4>
                <p>Learn more about our support of employees and small businesses, and our efforts to build stronger communities and protect the planet.</p>
            </div>
            <div className="div1 ">
                <img src="22.jpg" alt="20"  width="300px"/>
                <h4>Public Policy</h4>
                <p>We engage with policymakers on a wide range of issues that are important to our customers and employees. Learn more about our views on current policy issues.</p>
            </div>
        </div>
       </section>
    </>)
}



const Components4 = () => {
    return(<>
        <section className="contener about-mainsection-center-2">
        <div>
            <h3>Latest news </h3>
        </div>
        <div className="about-mainsection-center-2-contens grid grid-3-colum">
            <div className="div1 ">
                <img src="24.jpg" alt="20"  width="300px"/>
                
                <p>Game-changing new shopping feature lets you add items to upcoming ES deliveries with just one tap</p>
            </div>
            <div className="div1 ">
                <img src="25.jpg" alt="20"  width="300px"/>
                <p>Ring introduces its first-ever 4K cameras and AI feature that helps find lost pets</p>
            </div>
            <div className="div1 ">
                <img src="26.jpg" alt="20"  width="300px"/>
                
                <p>ES announces new Fire TV lineup with Alexa+ to get you to what you want to watch, fast</p>
            </div>
        </div>
       </section>
    </>)
}