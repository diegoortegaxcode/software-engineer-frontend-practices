import { render, screen, fireEvent } from '@testing-library/react';
import Home from './page';
import { useUbigeo } from './hooks/useUbigeo';

// 1. Mock del Módulo COMPLETO (Esto reemplaza el archivo real con un espía)
jest.mock('./hooks/useUbigeo');

describe('Home Page (Ubigeo UI)', () => {
    // 2. Tipipado del Mock (Para que TypeScript sepa que es una función espiada)
    const mockUseUbigeo = useUbigeo as jest.MockedFunction<typeof useUbigeo>;

    beforeEach(() => {
        // Limpiamos los mocks antes de cada test para evitar "basura" de tests anteriores
        jest.clearAllMocks();
    });

    it('debe mostrar "Cargando..." cuando el hook indica loading', () => {
        // A. Configurar el Mock para este test específico
        mockUseUbigeo.mockReturnValue({
            departments: [],
            provinces: [],
            districts: [],
            selectedDeptId: '',
            setSelectedDeptId: jest.fn(),
            selectedProvId: '',
            setSelectedProvId: jest.fn(),
            selectedDistId: '',
            setSelectedDistId: jest.fn(),
            loading: true, // <--- Simulamos carga
            error: ''
        });

        // B. Renderizar
        render(<Home />);

        // C. Verificar
        expect(screen.getByText('Cargando datos...')).toBeInTheDocument();
    });

    it('debe renderizar la lista de departamentos que devuelve el hook', () => {
        // A. Mock con DATOS
        mockUseUbigeo.mockReturnValue({
            departments: [
                { id: '15', name: 'Lima', provinces: [] },
                { id: '04', name: 'Arequipa', provinces: [] }
            ],
            provinces: [],
            districts: [],
            selectedDeptId: '',
            setSelectedDeptId: jest.fn(), // Espía para el setter
            selectedProvId: '',
            setSelectedProvId: jest.fn(),
            selectedDistId: '',
            setSelectedDistId: jest.fn(),
            loading: false,
            error: ''
        });

        render(<Home />);

        // B. Verificar que "Lima" y "Arequipa" estén en el selector
        expect(screen.getByText('Lima')).toBeInTheDocument();
        expect(screen.getByText('Arequipa')).toBeInTheDocument();
    });

    it('debe llamar a setSelectedDeptId cuando el usuario cambia el select', () => {
        const setDeptMock = jest.fn();

        // A. Mock configurado con la función espía
        mockUseUbigeo.mockReturnValue({
            departments: [{ id: '15', name: 'Lima', provinces: [] }],
            provinces: [],
            districts: [],
            selectedDeptId: '',
            setSelectedDeptId: setDeptMock, // <--- Aquí conectamos el espía
            selectedProvId: '',
            setSelectedProvId: jest.fn(),
            selectedDistId: '',
            setSelectedDistId: jest.fn(),
            loading: false,
            error: ''
        });

        render(<Home />);

        // B. Simular interacción del usuario
        // Nota: Para selects, usamos getByRole o buscamos por etiqueta
        // Como tenemos labels asociados, podemos usar un testId o label text si es único
        // Aqui buscamos el primer select que tenga la opcion Lima
        const selectDept = screen.getByDisplayValue('Seleccione Departamento');

        fireEvent.change(selectDept, { target: { value: '15' } });

        // C. Verificar que el hook fue llamado
        expect(setDeptMock).toHaveBeenCalledWith('15');
    });
});
