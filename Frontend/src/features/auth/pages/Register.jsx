import React,{useState, useRef} from 'react'
import { useNavigate, Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import HCaptcha from '@hcaptcha/react-hcaptcha'
import "../styles/register.scss"

    // loading component 
import CircularProgress from "../../utils/CircularProgress";


const Register = () => {

    const navigate = useNavigate()
    const [ username, setUsername ] = useState("")
    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")

    /**catcha state component */
    const [captchaToken, setCaptchaToken] = useState(null);
      const captchaRef = useRef(null);


    const {loading,handleRegister} = useAuth()
    
    const handleSubmit = async (e) => {
        e.preventDefault()

        try{   
            const isRegisterd = await handleRegister({username,email,password, captchaToken})
            if(isRegisterd){
                navigate("/")
            }

        }catch(err){
            captchaRef.current?.resetCaptcha();
            setCaptchaToken(null);
        }
    }

    if(loading){
               return (<main><CircularProgress
            size={56}
            strokeWidth={5}
            color="#10b981"
          /></main>)
           }

    console.log("Current Sitekey:", import.meta.env.VITE_HCAPTCHA_SITEKEY);
    return (
        <main>
            <div className="form-container">
                <h1>Register</h1>

                <form onSubmit={handleSubmit}>

                    <div className="input-group">
                        <label htmlFor="username">Username</label>
                        <input
                            onChange={(e) => { setUsername(e.target.value) }}
                            type="text" id="username" name='username' placeholder='Enter username' />
                    </div>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            onChange={(e) => { setEmail(e.target.value) }}
                            type="email" id="email" name='email' placeholder='Enter email address' />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            onChange={(e) => { setPassword(e.target.value) }}
                            type="password" id="password" name='password' placeholder='Enter password' />
                    </div>

                        {/* captcha 

                    <div className="captcha-box">
                        <HCaptcha
                        sitekey={import.meta.env.VITE_HCAPTCHA_SITEKEY} // Replace with your public sitekey
                        ref={captchaRef}
                        onVerify={(token) => setCaptchaToken(token)}
                        onExpire={() => setCaptchaToken(null)}
                        onError={(err) => console.error("hCaptcha Error:", err)}
                        />      
                    </div> */}

                    <button className='button primary-button' >Register</button>

                </form>

                <p>Already have an account? <Link to={"/login"} >Login</Link> </p>
            </div>
        </main>
    )
}

export default Register