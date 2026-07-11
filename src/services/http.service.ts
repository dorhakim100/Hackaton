import Axios from 'axios'

const getBaseUrl = (): string => {
  if (import.meta.env.PROD) {
    return import.meta.env.VITE_API_URL || '/api/'
  }
  return import.meta.env.VITE_API_URL || '//localhost:3030/api/'
}

const BASE_URL = getBaseUrl()

const axios = Axios.create({ withCredentials: true })

axios.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('loginToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

export const httpService = {
  get(endpoint: string, data?: unknown) {
    return ajax(endpoint, 'GET', data)
  },
  post(endpoint: string, data?: unknown) {
    return ajax(endpoint, 'POST', data)
  },
  put(endpoint: string, data?: unknown) {
    return ajax(endpoint, 'PUT', data)
  },
  delete(endpoint: string, data?: unknown) {
    return ajax(endpoint, 'DELETE', data)
  },
}

async function ajax(endpoint: string, method = 'GET', data: unknown = null) {
  const url = `${BASE_URL}${endpoint}`
  const params = method === 'GET' ? data : null
  const options = { url, method, data, params }

  try {
    const res = await axios(options)
    return res.data
  } catch (err: unknown) {
    console.dir(err)
    throw err
  }
}
