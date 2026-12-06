
export interface User {
    id: number;
    name: string;
    email: string;
    age?: number;
  }
  
  export interface UserResponse {
    success: boolean;
    message?: string;
    data: User[];
  }
  