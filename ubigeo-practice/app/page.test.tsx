import { render, fireEvent, screen } from '@testing-library/react';
import Home from './page';
import useUbigeo from './hook/useUbigeo';

jest.mock('./hook/useUbigeo');

describe('Home page (Ubigeo UI)', () => {
    const mockUseUbigeo = useUbigeo as jest.MockedFunction<typeof useUbigeo>
    beforeEach(() => {
        jest.clearAllMocks();
    })

    it('debe mostrar el cargando datos cuando el hook indice loading', () => {
        mockUseUbigeo.mockReturnValue({
            departamentos: [],
            cargando: true,
            distritos: [],
            error: '',
            provincias: [],
            seleccionarDepartamentoId: '',
            seleccionarDistritoId: '',
            seleccionarProvinciaId: '',
            setSeleccionarDepartamentoId: jest.fn(),
            setSeleccionarDistritoId: jest.fn(),
            setSeleccionarProvinciaId: jest.fn()
        })

        render(<Home />);
        expect(screen.getByText('Cargando datos ...'))
    })

    it('debe mostrar la lista de departamentos que devuelve el hook', () => {
        mockUseUbigeo.mockReturnValue({
            departamentos: [
                { id: '15', name: "Lima", provinces: [] },
                { id: '04', name: "Arequipa", provinces: [] },
            ],
            cargando: true,
            distritos: [],
            error: '',
            provincias: [],
            seleccionarDepartamentoId: '',
            seleccionarDistritoId: '',
            seleccionarProvinciaId: '',
            setSeleccionarDepartamentoId: jest.fn(),
            setSeleccionarDistritoId: jest.fn(),
            setSeleccionarProvinciaId: jest.fn()
        })

        render(<Home />)
        expect(screen.getByText('Lima')).toBeInTheDocument();
        expect(screen.getByText('Arequipa')).toBeInTheDocument();
    })

    it('debe llamar seleccionarDepartamentoId cuando el usuario cambia el select', () => {
        const setDepartamentoMock = jest.fn();
        mockUseUbigeo.mockReturnValue({
            departamentos: [{ id: '15', name: "Lima", provinces: [] }],
            cargando: true,
            distritos: [],
            error: '',
            provincias: [],
            seleccionarDepartamentoId: '',
            seleccionarDistritoId: '',
            seleccionarProvinciaId: '',
            setSeleccionarDepartamentoId: setDepartamentoMock,
            setSeleccionarDistritoId: jest.fn(),
            setSeleccionarProvinciaId: jest.fn()
        })

        render(<Home />)
        const selectDpt = screen.getByDisplayValue('Seleccione el departamento');
        fireEvent.change(selectDpt, {target: { value: '15'}})
        expect(setDepartamentoMock).toHaveBeenCalledWith('15');
    })

})