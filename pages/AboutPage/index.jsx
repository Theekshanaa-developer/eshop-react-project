
import Navbar from "../../components/Navbar"

const AboutPage = () => {
    return(
        <>
            <Navbar />
            <div className="jumbotron text-center">
                <h1 className="display-4">About Us</h1>
                <p className="lead">Get to know about us</p>
            </div>
            <div className="container">
                <section>
                    <p style={{fontSize:'22px'}} >
                Welcome to Happy Shopping Hub, your ultimate one-stop e-shop for everything you need! We strive to bring you the best selection of products, from the latest electronics and fashion trends to home essentials and unique gift items. Our mission is to provide a seamless, convenient shopping experience that saves you time and effort. With fast delivery, easy returns, and top-notch customer service, we aim to make your shopping journey enjoyable and hassle-free. Explore our wide range of categories, find quality products at competitive prices, and shop with confidence knowing we’ve got your needs covered!
                        </p>
                   
                </section>
            </div>
        </>
    )   
}
export default AboutPage