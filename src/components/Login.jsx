import React, { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth';
import logo from '/rest-o-green.jpeg';
import { auth } from '../firebase';
import './LoginForm.css'

function Login({setUser}) {
    const [email , setEmail] = useState("");
    const [password , setPassword] = useState("");
    const [loading , setLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) {
            alert("Please fill all fields!");
            return;
        }
        setLoading(true);
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            setUser(userCredential.user)
        } catch (error) {
            alert("Invalid Login Credentials")
        } finally {
            setLoading(false);
        }
    }

    const handleKeyPress = (e) => {
        if(e.key === 'Enter'){
            handleLogin();
        }
    }
  return (
    <div className='login-container'>
        <div className='login-brand'>
            <h2 className='login'> <img src={logo} alt="Logo" />Rest-O-Green Stays</h2>
            <p className='login-subtitle'>Billing Management System</p>
        </div>
        <div className='login-box'>
            <h3 className='login-welcome'>Welcome Back!</h3>
            <p className='login-instruction'>Please login to continue</p>

            <input className='login-email' 
            type='email'
            placeholder='Enter Mail'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={loading} />

            <input type="password"
            className='login-password'
            placeholder='Enter Password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={loading} />

            <button className='login-btn' onClick={handleLogin} disabled={loading}>Login</button>
        </div>
    </div>
  )
}
 
export default Login