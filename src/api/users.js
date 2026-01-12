import axios from "axios"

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