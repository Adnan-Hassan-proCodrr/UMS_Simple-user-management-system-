import React from 'react'
import { deleteUser,  } from '../api/users';
import UserCard from './UserCard';

const Users = ({users,setUsers}) => {

 
   

    // delete the user 
const handleDeleteUser = async (id) => {
  // check if id exists on API (optional)
  const isNewUser = id.toString().length > 10; // Date.now() IDs are long
  if (!isNewUser) {
    // API call
    try {
      await deleteUser(id);
    } catch (error) {
      console.error("Delete failed:", error);
      alert("Could not delete user from API. Removing locally.");
    }
  }

  // remove locally anyway
  setUsers(users.filter(user => user.id !== id));
};

  return (
    <section className="users-section">
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        users.map((user) => (
          <UserCard key={user.id} user={user} handleDeleteUser={handleDeleteUser} />
        ))
      )}
    </section>
  );
};

export default Users
