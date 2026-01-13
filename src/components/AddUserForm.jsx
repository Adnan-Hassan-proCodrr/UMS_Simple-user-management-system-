import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";
import Users from './Users';
import { createUser } from "../api/users.js";

const AddUserForm = ({ users, setUsers }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    firstName: "",
    lastName: "",
    gender: "",
    phone: "",
    password: "",
    image: "",
  });

  // handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // basic validation
    if (!formData.username || !formData.email || !formData.firstName || !formData.lastName) {
      alert("Please fill all required fields");
      return;
    }

    try {
      const response = await createUser(formData);

      if (response.status === 201 || response.status === 200) {
        // merge formData + API response + unique ID
        const newUser = {
          ...formData,
          ...response.data,
          id: Date.now(), // unique for id UI
        };

        // update users state immediately
        setUsers([...users, newUser]);

        //  add kerne k badd form inputs ko khali kerna 
        setFormData({
          username: "",
          email: "",
          firstName: "",
          lastName: "",
          gender: "",
          phone: "",
          password: "",
          image: "",
        });

        alert("User added successfully!");

        // optional: navigate back to Users page
        navigate("/Users");
      }
    } catch (error) {
      console.error("Error creating user:", error);
      alert("Failed to add user. Try again!");
    }
  };

  return (
    <div className="adduser-container">
      <h2 className="form-heading">Add New User</h2>

      <form className="adduser-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            placeholder="Enter username"
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            placeholder="Enter email"
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label>First Name</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            placeholder="Enter first name"
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Last Name</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            placeholder="Enter last name"
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Gender</label>
          <select name="gender" value={formData.gender} onChange={handleInputChange} required>
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        <div className="form-group">
          <label>Phone</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            placeholder="Enter phone number"
            onChange={handleInputChange}
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            placeholder="Enter password"
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Image URL</label>
          <input
            type="text"
            name="image"
            value={formData.image}
            placeholder="Enter image URL"
            onChange={handleInputChange}
          />
        </div>

        <Button type="submit" btnText="Add User" id="add-btn" />
      </form>
    </div>
  );
};

export default AddUserForm;
