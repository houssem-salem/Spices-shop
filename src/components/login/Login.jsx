import React from 'react'
import './login.css'
const Login = ({setshowLogin}) => {
    const [currentState, setCurrentState] = React.useState('signup')
  return (
    <div className='login-container'>
        <form  className="login-popup">
            <div className="login-title">
               <h2>{currentState}</h2> 
               <p onClick={() => setshowLogin(false)} className='cross-icon' >X</p>
            </div>
            <div className="login-input">
                {currentState === 'login' ? <></> : <input type="text" placeholder="Username" required />}
                <input type='email' placeholder='Email' required />
                <input type="password" placeholder="Password" required />
            </div>
            <button className="login-button">
                 {currentState === 'signup' ? 'create account' : 'login'}
                 
            </button>
            
            <div className="login-condition">
                <input type="checkbox" required />
                <p>i agree to the terms and conditions</p>
            </div>
            {
                currentState === 'login' ?  <p>
                create a new account? <span onClick={() => setCurrentState('signup')}>Click here</span>
            </p> : <p>
                already have an account? <span onClick={() => setCurrentState('login')}>Click here</span>
            </p>
            }
        </form>
    </div>
  )
}

export default Login
