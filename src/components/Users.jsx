import React, { useEffect, useState } from 'react'
import { deleteUser, getUsers } from '../api/users';
import UserCard from './UserCard';
import AddUserForm from './AddUserForm';
import Button from './Button';

const Users = () => {
    const [users,setUsers] = useState([]);

    //getUsers
    const handleGetUsers =  async()=>{
let response = await getUsers();
console.log(response.data.users)
setUsers(response.data.users)
    }

    // useEffect 
    useEffect(()=>{
handleGetUsers();
    },[])


    // delete the user 

    const handleDeleteUser =  async ( id) =>{
console.log("user is deleted",id);
const response = await deleteUser(id);

 const newUpdatedUsers = users.filter((currUser)=>{
  return currUser.id !== id
 })
if(response.status === 200)
 setUsers(newUpdatedUsers)
alert("User is Deleted Successfully!!")
    }
  return (

    <>

    <section className='users-section'>
      {
        users.map((user,idx)=>{
            return <UserCard user = {user}  idx={idx} handleDeleteUser = {handleDeleteUser}/>
        })
      }


    </section>
    </>
  )
}

export default Users
