import axios from "axios";

// URL de tu backend en Spring Boot [cite: 102, 379]
const API_URL = "http://localhost:8080/api/v1/productos";

// Función para traer todas las tortas [cite: 103, 383]
export const getProducts = () => axios.get(API_URL);

// Función para guardar una torta nueva (la usaremos en el Admin) [cite: 104, 390]
export const createProduct = (producto) => axios.post(API_URL, producto);