import axios from "axios";


// https://dummyjson.com/products/category/mens-clothing khali api 
// https://fakestoreapi.com/products/category/men's%20clothing
// https://api.escuelajs.co/api/v1/products

// const api = axios.create({
//     baseURL:`https://api.escuelajs.co/api/v1`
// })
// export const getMensProducts = () => {
//     return api.get(`/products`)
// }


// const api1 = axios.create({
//     baseURL:`https://api.escuelajs.co/api/v1`
// })
// export const getMensProducts1 = () => {
//     return api1.get(`/categories`)
// }







// try   

// / FakeStore API
const fakeStoreAPI = axios.create({
  baseURL: "https://fakestoreapi.com",
});

// Escuela JS API
const escuelaAPI = axios.create({
  baseURL: "https://api.escuelajs.co/api/v1",
});

// Get products from FakeStore by category
export const getFakeStoreCategory = (category) => {
  return fakeStoreAPI.get(`/products/category/${category}`);
};

// Get products from Escuela API (limit 100 per call)
export const getEscuelaProducts = (limit = 100, offset = 0) => {
  return escuelaAPI.get(`/products?offset=${offset}&limit=${limit}`);
};