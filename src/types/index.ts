export interface Task {
  id: string | number
  title: string
  completed: boolean
  userId: string | number
}

export interface User {
  id: string | number
  name: string
  email: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  name: string
  email: string
  password: string
}

export interface LoginResponse {
  accessToken: string
  user?: User
}

export interface RegisterResponse {
  accessToken?: string
  token?: string
  user?: User
  message?: string
}

export type FilterType = 'all' | 'pending' | 'done'
