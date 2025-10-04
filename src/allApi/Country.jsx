// import axios from "axios";
// const Country = axios.create({
//     baseURL:"https://restcountries.com/v2"
// }) 

// export const country = () => {
//     return Country.get("/all")
// } 


import axios from "axios"

const api = axios.create({
    baseURL:"https://countriesnow.space/api/v0.1"
})
export const coutrydata = () => {
    return api.get("/countries")
    
}