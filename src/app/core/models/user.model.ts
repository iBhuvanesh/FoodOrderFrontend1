
export enum Role {
    USER = 'USER',
    RESTAURANT_ADMIN = 'RESTAURANT_ADMIN'
  }
  
  export interface User {
    id: number;
    username: string;
    email: string;
    fullName: string;
    phoneNumber?: string;
    role: Role;
    isActive: boolean;
    createdAt: Date;
  }
  
  export interface LoginRequest {
    username: string;
    password: string;
  }
  
  export interface RegisterRequest {
    username: string;
    email: string;
    password: string;
    fullName: string;
    phoneNumber?: string;
    role: Role;
  }
  
  export interface JwtResponse {
    token: string;
    type: string;
    id: number;
    username: string;
    email: string;
    role: Role;
  }