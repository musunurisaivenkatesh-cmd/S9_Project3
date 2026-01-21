import { Link } from "react-router-dom"
import "../components/styles.css"

function Contact(){
    return(
        <>
        <div className="head">
        <Link to="/">Main</Link> 
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <br></br>
        <h1>This is the Contact Page u know!!!!</h1>
        </div>
        <div>
            <h2>2500030437</h2>
            <p>KL University,Green fields,Vaddeswarm,Vijayawada</p>
        </div>        
        </>
    )
}

export default Contact