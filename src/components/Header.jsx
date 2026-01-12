import React from 'react'
import { Link } from 'react-router-dom'
import Button from './Button'

const Header = () => {
  return (
    <nav>
  <Link to="/" className="logo">HassAn</Link>
 
  <div className="auth-buttons">
    <Button className="login" btnText="Sign In"/>
    <Link className="signup" to='/addNewUser'>Add New User</Link> 
  </div>
</nav>
  )
}

export default Header
