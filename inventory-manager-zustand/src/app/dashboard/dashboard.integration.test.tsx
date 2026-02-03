import { render, screen, waitFor } from '@testing-library/react';
import Dashboard from './page';
import { productService } from '../services/productService';

// 1. Mockeamos SOLO el Servicio (El final de la cadena)
// NO mockeamos 'useProduct' ni 'useProductStore'. Usamos los reales.
jest.mock('../services/productService');

// Auth sigue mockeado porque no queremos probar el login aquí
jest.mock('../hooks/useAuth', () => ({
    __esModule: true,
    default: jest.fn(() => ({
        user: { name: 'Integration User', email: 'int@test.com', avatar: 'img.jpg' },
        logout: jest.fn(),
        isAuthenticated: true
    }))
}));

jest.mock("next/navigation", () => ({
    useRouter: () => ({ push: jest.fn(), replace: jest.fn() }),
}));

jest.mock('../components/ProductForm', () => () => <div data-testid="product-form"></div>);

describe('Dashboard Integration (Full Flow)', () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('debe mostrar productos obtenidos desde el Servicio (Integration)', async () => {
        // ARRANGE
        const mockData = [
            { id: 99, name: 'Integration Laptop', price: 2000, stock: 3, category: 'Dev', image: 'url' }
        ];

        // Simulamos que la API responde esto
        (productService.getAll as jest.Mock).mockResolvedValue(mockData);

        // ACT
        render(<Dashboard />);

        // ASSERT
        // Aquí SÍ necesitamos 'waitFor' porque:
        // Dashboard -> useProduct -> useEffect -> store.getProducts -> await API -> estado actualiza -> Re-render
        await waitFor(() => {
            expect(screen.getByText('Integration Laptop')).toBeInTheDocument();
        });

        // Verificamos que realmente se llamó al servicio
        expect(productService.getAll).toHaveBeenCalledTimes(1);
    });
});
