import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import axios from 'axios'
import logo from "/logo.png"
import Swal from 'sweetalert2'


const Header = () => {

  const API = "https://todoapp-backend-4yfx.onrender.com"

  const [todoPending, setTodoPending] = useState([])
  const [shutter, setShutter] = useState(false)
  const navigate = useNavigate()

  const getTodos = () => {
    axios
      .get(`${API}/todos/today`,{withCredentials:true})
      .then(result => {
        setTodoPending(result.data.todos)

      })
      .catch(error => {
        console.log(error)
        setLoading(false)
      })
  }

  useEffect(() => {
    getTodos()

    window.addEventListener('todoUpdated', getTodos)

    return () => {
      window.removeEventListener('todoUpdated', getTodos)
    }
  }, [])

  const handleLogout = async () => {
    try {
      await axios.post(
        `${API}/logout`,
        {},
        { withCredentials: true }
      );

      localStorage.removeItem('token');
      navigate("/home")
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleResetPassword = async () => {

    const { value: formValues } = await Swal.fire({
      title: 'Update Secret Key',
      html: `
        <input id="hint" type="text"
          class="swal2-input" placeholder="Hint">

        <input id="secret_key" type="text"
          class="swal2-input" placeholder="Secret Key">
      `,
      showCancelButton: true,
      confirmButtonText: 'Update',
      cancelButtonText: 'Cancel',

      preConfirm: () => {
        const hint = document.getElementById('hint').value
        const secret_key = document.getElementById('secret_key').value

        if (!hint || !secret_key) {
          Swal.showValidationMessage('Please fill both fields')
          return false
        }

        return { hint, secret_key }
      }
    })

    if (formValues) {
      try {
        const response = await axios.post('http://localhost:3000/update-secret-key', {formValues}, {withCredentials: true})

        alert('Secret Key Updated')
      } catch (error) {
        console.log(error);
        
      }

      // Call your reset password API here
    }
  }


  return (
    <div className='header'>
      <div style={{marginLeft:'15px', alignItems:'center'}}>
        <img src={logo} width="30px" alt="" />
        <h4>TODO APP</h4>

        <button
          style={{
            background: "none",
            border: "none",
            textDecoration: "underline",
            cursor: "pointer",
          }}
          onClick={() => handleResetPassword()}
        >
          More
        </button>
      </div>

      <div className='bell'>
        <p>{todoPending.length <= 0 ? "Up to Dated" : `Date Due Items Found ( ${todoPending.length} )`}</p>
        <NavLink to='/'>
          <i
            className={`fas fa-bell ${todoPending.length > 0 ? 'fa-shake' : ''
              }`}
          ></i>
        </NavLink>
      </div>

              <div className={`shutter ${shutter ? 'active' : ''}`}>
                <button
                  onClick={handleLogout}
                >Log Out</button>
                <i 
                className={`fas fa-chevron-${!shutter?'down':'up'}`}
                onClick={()=>{
                  !shutter ? setShutter(true) : setShutter(false)
                }}
                ></i>
              </div>

    </div>
  )
}

export default Header
