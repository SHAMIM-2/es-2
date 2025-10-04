import "./Blog.css"
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { BiSolidLike } from "react-icons/bi";
import { AiFillDislike } from "react-icons/ai";
import { FaArrowRight } from "react-icons/fa";
export const Blog = () => {
       const settings = {
        dots: false,
        infinite: true,
        autoplaySpeed: 5000,
        speed: 1000,
        cssEase: "linear",responsive:[{breakpoint:800,settings:{slidesToShow:1}},{breakpoint:600,settings:{slidesToShow:1}}],
        slidesToShow: 2,  // number of products visible
        slidesToScroll: 1,
        autoplay: true,
        
        
    }
  

    return(<section>
        <section className="contener">
           <div className="blog-div1">
                 <h1>ES</h1>
                 <p> Object storage built to retrieve any amount of data from anywhere</p>
                 <button>sign up</button>
           </div>
            <div className="blog-div2 grid grid-2-colum">
                <div className="blog-div2-left">
                <h2>What is ES ?</h2>
                    <p>ES Simple Storage Service (ES) is an object storage service offering industry-leading scalability, data availability, security, and performance. Millions of customers of all sizes and industries store, manage, analyze, and protect any amount of data for virtually any use case, such as data lakes, cloud-native applications, and mobile apps. With cost-effective storage classes and easy-to-use management features, you can optimize costs, organize and analyze data, and configure fine-tuned access controls to meet specific business and compliance requirements.
                    </p>
                </div>
                <div className="blog-div2-right">
                    <div className="blog-div2-right-img-box">
                        <img src="27.jpg" alt="27"  />
                    </div>
                </div>
            </div>
            <div className="blog-div3">
                <div className="blog-div3-top">
                    <h3>Reduce the cost of uploading, storing, and querying vectors by up to 90%</h3>
                    <p>Introducing preview of ES Vectors—cost-optimized storage for AI agents, inference, and semantic search of your S3 content</p>
                </div>
                <div className="blog-div3-title">
                    <h4>Customers</h4>

                </div>
            </div>
            <div className="blog-div4 grid grid-2-colum">

                <div className="blog-div4-left">
                    <div className="blog-div4-left-first-img">
                        <img src="28.png" alt="28"  />
                        <h5>Industry-leading scalability</h5>
                        <p>“Modernizing the NASCAR technology stack by using ES Storage is an incredibly monumental step in our overall cloud adoption journey at NASCAR. Migrating all our video, audio, and image libraries to the industry-leading scalability, data availability, security, and performance of ES allows us to spend more time developing additional workflows that help our business.” —Chris Wolford, Senior Director of Media and Event Technology, NASCAR Read the NASCAR blog</p>
                        <a href="#">Read the NASCAR blog</a>
                    </div>
                    <div className="blog-div4-left-first-img">
                        <img src="29.jpeg" alt="29"  />
                        <h5>Cost savings</h5>
                        <p>You think about our 400 percent growth, and that translates into user growth and data growth. Amazon S3 is a massively scalable storage service that we use to serve our growing number of customers worldwide. By optimizing our Amazon S3 usage, we can stretch our IT budgets and extend the impact of our technology.” — Manoj Kalyanaraman, Chief Technology Officer, Dropsuite Read the Dropsuite case study</p>
                       <a href="#">Read the Dropsuite case study</a>
                    </div>
                </div>
                <div className="blog-div4-right">
                    <div className="blog-div4-right-first-img">
                        <img src="30.jpeg" alt="30"  />
                        <h5>Seamless integration</h5>
                        <p>“We needed a data repository that could expand dynamically with virtually no maintenance, connect with other AWS services, and meet all our compliance requirements—ES was a perfect match.” — Juan Jose Behrend, Director of Engineering, Pomelo Read the Pomelo case study</p>
                       <a href="#">Read the Pomelo case study</a>
                    </div>
                    <div className="blog-div4-right-first-img">
                        <img src="31.jpeg" alt="29"  />
                        <h5>A cornerstone solution</h5>
                        <p>“ES is the cornerstone of our solution, and it gives us the durability and reliability we need for storing critical data.” — Andre Sublett, Health Cloud, Learning Factory, and Core Services engineer, GE Healthcare Digital Read GE Healthcare Digital case study</p>
                        <a href="#">Read GE Healthcare Digital case study</a>
                    </div>
                </div>
            </div>
            <div className="blog-div5  grid grid-2-colum">
                <div className="blog-div5-left">
                    <h6>How it works</h6>
                </div>
                <div className="blog-div5-right">
                    <p>ES stores data as objects within buckets. An object is a file and any metadata that describes the file. A bucket is a container for objects. To store your data in es, you first create a bucket and specify a bucket name and ES Region. Then, you upload your data to that bucket as objects in ES. Each object has a key (or key name), which is the unique identifier for the object within the bucket. <br /><br />
                     provides features that you can configure to support your specific use case. For example, you can use S3 Versioning to keep multiple versions of an object in the same bucket, which allows you to restore objects that are accidentally deleted or overwritten. Buckets and the objects in them are private and can only be accessed with explicitly granted access permissions. You can use bucket policies, AWS Identity and Access Management (IAM) policies, S3 Access Points, and access control lists (ACLs) to manage access.
                    </p>
                </div>
            </div>
            <div className="blog-div6">
                <div className="blog-div6-header">
                    <p>Get started</p>
                </div>
                <div className="blog-div6-main-contenet grid grid-2-colum">
                    <div>
                        <span className="s">faqs</span>
                        <p>ES faqs</p>
                        <span className="i"><FaArrowRight /></span>
                    </div>
                    <div>
                        <span className="s">getting stated</span>
                        <p>Get started with ES</p>
                        <span className="i"><FaArrowRight /></span>
                    </div>
                    <div>
                        <span className="s">free tier</span>
                        <p>Get started with es with es free tier</p>
                        <span className="i"><FaArrowRight /></span>
                    </div>
                    <div>
                        <span className="s">features page</span>
                        <p>ES features</p>
                        <span className="i"><FaArrowRight /></span>
                    </div>
                </div>
            </div>
            <div className="blog-div7 grid grid-2-colum">
                <div className="blog-div7-left">
                    <p className="i">Did you find what you were looking for today?</p>
                    <p className="ii">Let us know so we can improve the quality of <br />the content on our pages</p>
                </div>
                <div className="blog-div7-right">
                    <button>yes<BiSolidLike /></button>
                    <button>no<AiFillDislike /></button>
                </div>
            </div>
                
            
        </section>

        <section className="contener blog-slider">
            <div className="blog-slider-box">
                <Slider {...settings}>
                    <img src="17.jpg" alt="s" />
                    <img src="18.jpg" alt="s"  />
                    <img src="19.jpg" alt="s" />
                </Slider>
            </div>
        </section>
    </section>)
}