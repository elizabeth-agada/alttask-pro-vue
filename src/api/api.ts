import axios, { type AxiosResponse } from 'axios'
import type { Task, User, LoginCredentials, LoginResponse, RegisterData, RegisterResponse } from '../types'

const api = axios.create({
  baseURL: 'https://api.oluwasetemi.dev',
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      localStorage.removeItem('authToken')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  },
)

export const fetchCurrentUser = async (): Promise<User | null> => {
  try {
    const res: AxiosResponse<{ user: User }> = await api.get('/auth/me')
    return res.data.user ?? null
  } catch {
    return null
  }
}

export const loginUser = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  const res: AxiosResponse<LoginResponse> = await api.post('/auth/login', credentials)
  const token = res.data.accessToken
  if (!token) throw new Error('Login failed')
  localStorage.setItem('authToken', token)
  return res.data
}

export const registerUser = async (data: RegisterData): Promise<RegisterResponse> => {
  const res: AxiosResponse<RegisterResponse> = await api.post('/auth/register', data)
  const token = res.data.accessToken ?? res.data.token
  if (token) localStorage.setItem('authToken', token)
  return res.data
}

export const logoutUser = (): void => {
  localStorage.removeItem('authToken')
}

interface RawTask {
  id: string | number
  name: string
  completed: boolean
  userId: string | number
}

interface TasksApiResponse { data: RawTask[] }
interface SingleTaskApiResponse { data: RawTask }

const mapTask = (t: RawTask): Task => ({
  id: t.id,
  title: t.name,
  completed: t.completed,
  userId: t.userId,
})

export const fetchTasks = async (page = 1): Promise<Task[]> => {
  const res: AxiosResponse<TasksApiResponse> = await api.get('/tasks', { params: { page, limit: 10 } })
  return res.data.data.map(mapTask)
}

export const fetchTaskById = async (id: string | number): Promise<Task> => {
  const res: AxiosResponse<SingleTaskApiResponse> = await api.get(`/tasks/${id}`)
  return mapTask(res.data.data)
}

export const createTask = async (name: string): Promise<unknown> => {
  const res = await api.post('/tasks', { name })
  return res.data
}

export const updateTask = async (id: string | number, updates: Partial<Pick<Task, 'completed' | 'title'>>): Promise<unknown> => {
  const res = await api.patch(`/tasks/${id}`, updates)
  return res.data
}

export const deleteTask = async (id: string | number): Promise<void> => {
  await api.delete(`/tasks/${id}`)
}

export default api
