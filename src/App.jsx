import React, { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Users from "./components/Users";
import Header from "./components/Header";
import AddUserForm from "./components/AddUserForm";
import { getUsers } from "./api/users";

const App = () => {
  const [users, setUsers] = useState([]); // lift users state here


    // fetch users once on app load
  useEffect(() => {
    const fetchUsers = async () => {
      const response = await getUsers();
      if (response.status === 200) {
        setUsers(response.data.users);
      }
    };
    fetchUsers();
  }, []);
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Users" element={<Users users={users} setUsers={setUsers} />} />
        <Route path="/addNewUser" element={<AddUserForm users={users} setUsers={setUsers} />} />
      </Routes>
    </>
  );
};

export default App;
