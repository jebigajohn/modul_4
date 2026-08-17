import axios from 'axios'

// ! FÜR DIE ZUKUNFT => import.meta.env.VITE_API_URL || "http://localhost:2000"

// const baseURL = "http://localhost:2000" || import.meta.env.VITE_API_URL ;

const baseURL = 'http://localhost:2000'

export const axiosPublic = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})
