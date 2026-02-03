export interface User {
    id: string;
    name: string;
    email: string;
    avatar: string;
}

export interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
    stock: number;
    image: string;
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    login: (user: User) => void;
    logout: () => void;
}
