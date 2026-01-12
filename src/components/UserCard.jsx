import React from 'react'
import Button from './Button'

const UserCard = ({user,idx,handleDeleteUser}) => {
  return (
    <div className='user-card' key={idx}>
      <div className="image">
      <img src={user.image} alt="" />
      </div>

      <div className="info">
      <h2>userName :{user.username}</h2>
      <p>Email :{user.email}</p>
      <h5>Role :{user.role}</h5>
      <i>Gender :{user.gender}</i>
      <h5>Phone : {user.phone}</h5>
      <h5>Password :{user.password}</h5>
      </div>
<div className="btns">
<Button btnText="Delete-User" btn_id="del-btn" onClick = {()=>handleDeleteUser(user.id)}/>
<Button btnText="Edit-User" btn_id="edit-btn" />

</div>
    </div>
  )
}

export default UserCard
