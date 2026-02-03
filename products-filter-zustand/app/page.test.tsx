import { render, screen, fireEvent } from '@testing-library/react'
import useProductFilter from './hook/useProductFilter'
import Home from './page'

jest.mock('./hook/useProductFilter')
jest.mock('./hook/useDebounce', () => ({
    __esModule: true,
    default: (val: string) => ({ debounceSearch: val })
}))

describe('Products UI and Filters', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    })

    it("debe traer todos los productos de la lista", () => {
        (useProductFilter as jest.Mock).mockReturnValue({
            products: [
                { id: 1, name: 'Laptop Gamer Pro', price: 1200, category: 'Electronics', image: 'https://placehold.co/400' },
                { id: 2, name: 'Smartphone X', price: 800, category: 'Electronics', image: 'https://placehold.co/400' }
            ],
            setSearch: jest.fn()
        });

        render(<Home />);

        expect(screen.getByText('Laptop Gamer Pro')).toBeInTheDocument();
        expect(screen.getByText('Smartphone X')).toBeInTheDocument();
    })

    it("debe llamar el setSearch al escribir", () => {
        const setSearchMock = jest.fn();
        (useProductFilter as jest.Mock).mockReturnValue({
            products: [],
            setSearch: setSearchMock
        });

        render(<Home />);

        const input = screen.getByPlaceholderText(/Buscar el producto/i);
        fireEvent.change(input, { target: { value: "Smartphone" } })

        expect(setSearchMock).toHaveBeenCalledWith('Smartphone')
    })

    it("debe gestionar la interacción del buscador", () => {
        const setSearchMock = jest.fn();
        (useProductFilter as jest.Mock).mockReturnValue({
            products: [
                { id: 1, name: 'Laptop Gamer Pro', price: 1200, category: 'Elec', image: 'url' },
                { id: 2, name: 'Smartphone X', price: 800, category: 'Elec', image: 'url' }
            ],
            setSearch: setSearchMock
        });
        render(<Home />);

        const input = screen.getByPlaceholderText(/Buscar el producto/i);
        fireEvent.change(input, { target: { value: "Smartphone" } });

        expect(setSearchMock).toHaveBeenCalledWith('Smartphone');
        expect(screen.getByText('Smartphone X')).toBeInTheDocument();
    });
})