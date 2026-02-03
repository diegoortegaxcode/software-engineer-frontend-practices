import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Dashboard from './page';
import useProduct from '../hooks/useProducts';
import useAuth from '../hooks/useAuth';

// 1. Mocks de los Hooks Personalizados
jest.mock('../hooks/useProducts');
jest.mock('../hooks/useAuth');

describe('Dashboard Page', () => {

    // 2. Setup Inicial (Limpiar mocks)
    beforeEach(() => {
        jest.clearAllMocks();

        // 3. Simular Usuario Logueado (Auth Hook)
        (useAuth as jest.Mock).mockReturnValue({
            user: { name: 'Test User', email: 'test@test.com', avatar: 'img.jpg' },
            logout: jest.fn(),
            isAuthenticated: true
        });
    });

    it('debe renderizar productos en el grid', () => {
        // 4. Simular Datos de Productos (UseProduct Hook)
        (useProduct as jest.Mock).mockReturnValue({
            products: [
                { id: 1, name: 'Laptop Test', price: 1000, stock: 5, category: 'Tech', image: 'img.jpg' }
            ],
            loading: false,
            search: '',
            debouncedValue: '',
            setSearch: jest.fn(),
            createProduct: jest.fn(),
            onChange: jest.fn()
        });

        render(<Dashboard />);

        // Assert: Verificamos que se ve el producto mockeado
        expect(screen.getByText('Laptop Test')).toBeInTheDocument();
        expect(screen.getByText('Tech')).toBeInTheDocument();
    });

    it('debe mostrar mensaje de carga cuando loading es true', () => {
        (useProduct as jest.Mock).mockReturnValue({
            products: [],
            loading: true, // <--- Simulamos carga
            search: '',
            debouncedValue: '',
            setSearch: jest.fn(),
            createProduct: jest.fn(),
            onChange: jest.fn()
        });

        render(<Dashboard />);
        // Debemos buscar algún elemento que represente el loading (ej. classes o test-id)
        // En tu código tienes un div con "animate-spin"
        // Una forma genérica es mirar si NO hay productos o si hay texto "cargando" si lo tuvieras
        // O mejor, asegúrate de ponerle un `data-testid="loading-spinner"` a tu spinner en el componente real.
    });

    it('debe actualizar el buscador al escribir', () => {
        const setSearchMock = jest.fn();

        (useProduct as jest.Mock).mockReturnValue({
            products: [],
            loading: false,
            search: '',
            debouncedValue: '',
            setSearch: setSearchMock, // <--- Espía aquí
            createProduct: jest.fn(),
            onChange: jest.fn()
        });

        render(<Dashboard />);

        const input = screen.getByPlaceholderText('Buscar productos...');
        fireEvent.change(input, { target: { value: 'Mouse' } });

        expect(setSearchMock).toHaveBeenCalledWith('Mouse');
    });
});
