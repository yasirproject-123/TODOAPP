
import React, { useState } from 'react'
import { NavLink, useSearchParams } from 'react-router-dom'
import axios from 'axios'

const ForgetPassword = () => {

    const API = "https://todoapp-backend-4yfx.onrender.com"
  // const API = "http://localhost:3000"

  const [searchParams] = useSearchParams()
  const resetToken = searchParams.get('token')

  const [email, setEmail] = useState('')
  const [secretKey, setSecretKey] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [msg, setMsg] = useState('')
  const [hint, setHint] = useState()
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMsg('')
    setLoading(true)

    try {
      const response = await axios.post(`${API}/reset-password`, 
        { email, secretKey , newPassword, confirmPassword },
        {withCredentials : true}
      )

      setMsg(response.data.message[0].msg)
      setEmail('')
      setSecretKey('')
      setNewPassword('')
      setConfirmPassword('')

    } catch (error) {
      setMsg(error.response?.data?.message[0]?.msg)
      setHint(error.response?.data?.message[0]?.hint)
    }
  }

  return (
    <div className="home">
      <form onSubmit={handleSubmit}>
        <div className="header">
          <h5 style={{height:'fit-content'}}>{resetToken ? 'Reset Password' : 'Forgot Password'}</h5>
          <p style={{display:'visible', background:'transparent', position:'relative', top:'-10px'}}>{msg}</p>
        </div>

        <div className="loginInput">
          
              <input
                type="email"
                required
                autoComplete="off"
                placeholder="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                type="password"
                required
                autoComplete="off"
                placeholder="Secret Key"
                value={secretKey}
                onChange={(e) => setSecretKey(e.target.value)}
              />

              <p style={{padding:'0 15px', fontSize:'12px', color:'#c1c1c1', background:'none'}}>Hint: {!hint ? '.............': hint}</p>
                
              <input
                type="password"
                required
                autoComplete="new-password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />

              <input
                type="password"
                required
                autoComplete="new-password"
                placeholder="Confirm New Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            
          

          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              gap: '8px',
            }}
          >
            <button type="submit">
              Update
            </button>

              <button type="button">
            <NavLink to="/home/login">
                Return To Login
            </NavLink>
              </button>
          </div>
        </div>
        
      </form>
    </div>
  )
}

export default ForgetPassword
