
import Navbar from "../../components/Navbar"

const ContactPage = () => {
    return(
        <>
            <Navbar />
            <div className="jumbotron text-center">
                <h1 className="display-4">Contact Us  📞</h1>
                
            </div>
            <br/>
            <div className="container" style={{fontSize:'24px'}}>
                <section>
                    <p className="text-center">
                      We’d love to hear from you! Whether you have a question about our products, need support, or want to share feedback, we're here to help.
<br/>
<br/>
<b>Customer Support Hours:</b>
Monday - Friday: 9 AM - 5 PM (EST)
<br/>
<br/>
<b>Email Us:</b>
For inquiries or assistance, email us at support@happyshopping.com
<br/>
<br/>
<b>Call Us:</b>
Phone: 0004-7890
<br/>
<br/>
<b>Follow Us:</b>
Stay connected through our social media channels:
Facebook | Instagram | Twitter
                    </p>
                </section>
            </div>
        </>
    )   
}
export default ContactPage