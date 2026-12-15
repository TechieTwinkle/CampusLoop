const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? '/api' : 'http://localhost:5000/api')

export async function apiRequest(endpoint, options = {}) {
  const { method = 'GET', body, token } = options

  const headers = {}

  if (body) {
    headers['Content-Type'] = 'application/json'
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })

  const responseText = await response.text()
  let data

  try {
    data = responseText ? JSON.parse(responseText) : {}
  } catch {
    const message = response.ok
      ? 'The server returned an invalid response.'
      : `Server error (${response.status}). Check the backend deployment and its environment variables.`

    throw new Error(message)
  }

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong')
  }

  return data
}

export async function uploadImage(endpoint, file, token) {
  const formData = new FormData()
  formData.append('image', file)

  const headers = {}
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    method: 'POST',
    headers,
    body: formData,
  })

  const responseText = await response.text()
  let data

  try {
    data = responseText ? JSON.parse(responseText) : {}
  } catch {
    const message = response.ok
      ? 'The server returned an invalid response.'
      : `Server error (${response.status}). Check the backend deployment and its environment variables.`

    throw new Error(message)
  }

  if (!response.ok) {
    throw new Error(data.message || 'Image upload failed')
  }

  return data
}

export default apiRequest
