import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Home from './page';
import * as locationService from './services/locationService';

// 1. Mock del Servicio de Datos (Model Layer)
jest.mock('./services/locationService');

describe('Ubigeo con Zustand Integration', () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('debe cargar y mostrar los departamentos al inicio', async () => {
        // A. Mock Response
        (locationService.getDepartments as jest.Mock).mockResolvedValue([
            { id: '15', name: 'Lima', provinces: [] },
            { id: '04', name: 'Arequipa', provinces: [] }
        ]);

        // B. Render (Trigger useEffect -> loadInitialData)
        render(<Home />);

        // C. Verify Loading
        expect(screen.getByText('Cargando datos...')).toBeInTheDocument();

        // D. Verify Data (Async wait)
        await waitFor(() => {
            expect(screen.getByText('Lima')).toBeInTheDocument();
            expect(screen.getByText('Arequipa')).toBeInTheDocument();
        });
    });

    it('debe limpiar provincias cuando cambia el departamento', async () => {
        // A. Setup Mock Reponses
        (locationService.getDepartments as jest.Mock).mockResolvedValue([
            { id: '15', name: 'Lima', provinces: [] }
        ]);
        (locationService.getProvinces as jest.Mock).mockResolvedValue([
            { id: '1501', name: 'Lima Prov', districts: [] }
        ]);

        render(<Home />);

        // B. Wait for Department Load
        await waitFor(() => expect(screen.getByText('Lima')).toBeInTheDocument());

        // C. User selects Department
        const selectDept = screen.getByRole('combobox', { name: /Departamento/i });
        fireEvent.change(selectDept, { target: { value: '15' } });

        // D. Verify Province Load
        await waitFor(() => expect(screen.getByText('Lima Prov')).toBeInTheDocument());

        // E. Change Dept to Empty/Other (Trigger Cascade Reset)
        fireEvent.change(selectDept, { target: { value: '' } });

        // F. Verify Province List Cleared (Mock reset or UI check)
        // Como 'Lima Prov' ya estaba renderizado, checkeamos que ya NO este
        await waitFor(() => {
            const provSelect = screen.getByRole('combobox', { name: /Provincia/i });
            expect(provSelect).toHaveValue('');
            // Opcional: verificar que las opciones se fueron
        });
    });
});
