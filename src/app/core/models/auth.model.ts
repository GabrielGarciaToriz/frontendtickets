export interface LoginRequest{
  correo: string,
  password: string
}

export interface AuthResponse{
  correct: boolean,
  object: {token: string}
  message: string;
}
