import axios from "axios";
import React from 'react'

const api = axios.create({
    baseURL: "http://www.omdbapi.com/?s=titanic&apikey=23eea695",
})


const getServices = () => {
    return api.get("");
}

export default getServices
