import React,{useState, useRef} from 'react'
import { useNavigate, Link } from 'react-router'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'
import HCaptcha from '@hcaptcha/react-hcaptcha'


    // loading component 
import CircularProgress from "../../utils/CircularProgress";


const Login = () => {

    const { loading, handleLogin } = useAuth()
    const navigate = useNavigate()

    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")

        // captcha useState and useRef

    const [ captchaToken, setCaptchaToken] = useState(null);
    const captchaRef = useRef(null);

    const handleSubmit = async (e) => {
        e.preventDefault()
        const loggedIn = await handleLogin({email,password,captchaToken})
        if(loggedIn){
            navigate('/')
        }
        else{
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


    return (
        <main>
            <div className="form-container">
                <h1>Login</h1>
                <form onSubmit={handleSubmit}>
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
                    
                    {/* captcha  */}

                    <div className="captcha-box">
                        <HCaptcha
                        sitekey={import.meta.env.VITE_HCAPTCHA_SITEKEY} // Replace with your public sitekey
                        ref={captchaRef}
                        onVerify={(token) => setCaptchaToken(token)}
                        onExpire={() => setCaptchaToken(null)}
                        onError={(err) => console.error("hCaptcha Error:", err)}
                        />      
                    </div>
                        

                    <button className='button primary-button' >Login</button>
                </form>
                <p>Don't have an account? <Link to={"/register"} >Register</Link> </p>
            </div>
        </main>
    )
}

export default Login