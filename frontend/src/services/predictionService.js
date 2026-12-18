import axios from 'axios'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:5000/api/v1'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

export async function predictHeartDisease(patient) {
  try {
    const response = await api.post('/predict', patient)
    return response.data
  } catch (error) {
    throw normalizeApiError(error)
  }
}

export async function checkApiHealth() {
  try {
    const response = await api.get('/health')
    return response.data
  } catch (error) {
    throw normalizeApiError(error)
  }
}

export function normalizeApiError(error) {
  if (error.code === 'ECONNABORTED') {
    return new Error('The request took too long. Please try again.')
  }

  if (!error.response) {
    return new Error('The API is unavailable. Make sure the backend server is running.')
  }

  const status = error.response.status
  if (status === 422) {
    return new Error('Please check the entered values and try again.')
  }
  if (status >= 500) {
    return new Error('The prediction service encountered a server error. Please try again.')
  }

  return new Error('The prediction could not be completed. Please try again.')
}
