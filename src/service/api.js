import axios from "axios";

const API_URL = "http://127.0.0.1:3002/users";

// Add new user
export const addUser = async (data) => {
  try {
    return await axios.post(API_URL, data);
  } catch (error) {
    console.log("Error while calling addUser API", error.message);
  }
};

// Get all users
export const getUsers = async () => {
  try {
    return await axios.get(API_URL);
  } catch (error) {
    console.log("Error while calling getUsers API", error.message);
  }
};

// Get single user by ID
export const getOneUser = async (id) => {
  try {
    return await axios.get(`${API_URL}/${id}`);
  } catch (error) {
    console.log("Error while calling getOneUser API", error.message);
  }
};

// Update user by ID
export const editUser = async (id, data) => {
  try {
    return await axios.put(`${API_URL}/${id}`, data);
  } catch (error) {
    console.log("Error while calling editUser API", error.message);
  }
};

// Delete user by id
export const deleteUser = async (id) => {
  try {
    return await axios.delete(`${API_URL}/${id}`);
  } catch (error) {
    console.log("Error while calling deleteUser API:", error.message);
  }
};
