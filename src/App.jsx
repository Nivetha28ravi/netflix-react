import { useState } from "react"
import axios from "axios"
import netflix from "./assets/netflix.png"
import { useNavigate } from "react-router-dom"
function App()
{
  const navigate = useNavigate()
  const[user,setuser]= useState("")
  const [error, setError] = useState("")      
  const [loading, setLoading] = useState(false)

function handleuser(evt)
{
  setuser(evt.target.value)
}

function check()
{
  var logindetails= axios.get(`https://netflix-loginpage-1.onrender.com/login?email=${user}`)
     logindetails.then(function(data) {

        setLoading(false)
        
        if (data.data === true) {
          navigate("/landing")
        } else {
          setError("This email/mobile is not valid. Please check or create an account.")
        }
      })
      .catch(function(error) {
        setLoading(false)
        setError("Error connecting to server. Please try again.")
      })
    
    setLoading(true)
    setError("")
  }

  return(

         <div className="container">
      
       <div className="header">
       <img src={netflix} alt="Netflix Logo" />
       </div>
 
      <div className="content">
         <h1>Enter your info to sign in</h1>
         <p>Or get started with a new account.</p>
      </div>

      <div className="contentbox">
        <input onChange={handleuser} name="email" type="text"  placeholder=" Email or mobile number"/>
          {error &&  <div style={{marginBottom: "10px", padding: "10px",color:"red", fontSize:"16px"}}>  {error}</div>}
        <button onClick={check}>Continue</button>
      </div>

      <div className="help">
            <p className="help-1">Get help</p>
            <p className="help-2">Forgot email or mobile number?</p>
            <p className="help-2">Learn more about sign-in</p>
             </div>

           <div className="last"> 
                 <p>This page is protected by Google reCAPTCHA to ensure you're not a bot.</p>
           </div>

           <div className="footer">
              <p className="f-head">Questions? Call 000-800-919-1743 (Toll-Free)</p>
              <div className="footer-1">
                <p>FAQ</p>
                <p>Help Centre</p>
                <p>Terms of Use</p>
                <p>Privacy</p>
                <p>Cookie Preferences</p>
                <p>Corporate Information</p>
              </div>

               <div className="footer-select">
                   <select name="language">
                    <option value="English">English</option>
                     <option value="tamil">தமிழ்</option>
                      <option value="hindi">हिन्दी</option>
              </select>
               </div>
            
           </div>
    </div>
   
  )
}

export default App
