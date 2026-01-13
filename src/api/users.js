import axios from "axios"
import UserCard from './../components/UserCard';

const api = axios.create({
    baseURL :"https://dummyjson.com"
})


// get method to Fetch the USers
export  const getUsers =    () =>{
    return api.get("/users")
}

// delete method to DElete a USer 

export const deleteUser = ( id ) =>{

return api.delete(`/users/${id}`)

}


export const createUser = ( user ) =>{

return api.post("/users/add",user)

}

