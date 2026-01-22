import { Link, Navigate, useLocation, useNavigate } from "react-router-dom"
import { useState } from "react"
import "../components/styles.css"

function Master() {
    const location = useLocation();
    const navigate = useNavigate();
    const [message, setMessage] = useState("");
<<<<<<< HEAD
    
const handleBtnclickchoice = () => { 
    if(message==="home")
            navigate("/home", { state: { course: message } });
        else if(message==="about")
            navigate("/about", { state: { course: message } });
        else if(message==="contact")
            navigate("/contact", { state: { course: message } });
    };
 const handleBtnclick = () => {       
            navigate("/home", { state: { course: message } }); 
           
          
    };
     const handleBtnclick1 = () => {       
            navigate("/about", { state: { course: message } }); 
           
          
    };
    const handleBtnclick2 = () => {       
            navigate("/contact", { state: { course: message } }); 
           
          
=======


    const handleBtnclick = () => {       
            navigate("/home", { state: { course: message } });        
>>>>>>> 99821591f2dcb4be4dfc023d68a2fc631faa2c0c
    };

    return (
        <>
            <div className="head">
                <Link to="/" state={{ course: message }}>Main</Link>
                <Link to="/home" state={{ course: message }}>Home</Link>
                <Link to="/about" state={{ course: message }}>About</Link>
                <Link to="/Contact" state={{ course: message }}>Contact</Link>
                <br></br>
                <h1>This is the main page u know!!!!</h1>
            </div>
            <input
                type="text"
                placeholder="Enter Message"
                style={{ width: 400, height: 100, padding: 50, color: "blue", backgroundColor: "yellow", fontSize: 20 }}
                value={message}
                onChange={(e) => {
                    setMessage(e.target.value);
                    localStorage.setItem("msg", e.target.value);
                }}

            />
            <button onClick={handleBtnclick} class="glass-btn">Go to home</button>
<<<<<<< HEAD
            <button onClick={handleBtnclick1} class="glass-btn">Go to About</button>
            <button onClick={handleBtnclick2} class="glass-btn">Go to Contact</button>
            <button onClick={handleBtnclickchoice} class="glass-btn">Users choice</button>
=======
            
>>>>>>> 99821591f2dcb4be4dfc023d68a2fc631faa2c0c
        </>
    )
}

export default Master