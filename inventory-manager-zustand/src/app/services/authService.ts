import { User } from "../models/types";

const MOCK_USER: User = {
    id: '1',
    name: 'Admin User',
    email: 'admin@test.com',
    avatar: 'https://ui-avatars.com/api/?name=Admin+User'
};

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const authService = {
    login: async (email: string, password: string): Promise<User> => {
        await sleep(1000); // Simular red
        if (email === 'admin@test.com' && password === '123456') {
            return MOCK_USER;
        }
        throw new Error('Credenciales inválidas (Usa: admin@test.com / 123456)');
    }
};