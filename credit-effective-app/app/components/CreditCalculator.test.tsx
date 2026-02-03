import { render, fireEvent, screen } from '@testing-library/react'
import CreditCalculator from './CreditCalculator'


describe('CreditCalculator', () => {
    it('Debe renderizar el titulo del simulador', () => {
        render(<CreditCalculator />);
        const titulo = screen.getByText('Simulador Crédito Efectivo');
        expect(titulo).toBeInTheDocument();
    });

    it('debe calcular la cuota cuando el usuario ingresa datos válidos', async() => {
        render(<CreditCalculator />);

        const inputMonto = screen.getByLabelText('Monto del Préstamo (S/)');
        fireEvent.change(inputMonto, { target: { value: '1000'}});

        const inputEmail = screen.getByLabelText('Email coorporativo');
        fireEvent.change(inputEmail, { target: {value: 'diego.ortega.dev@gmail.com'}});

        const boton = screen.getByText('Simular Cuota');
        fireEvent.click(boton);

        const cuota = await screen.findByText('S/ 90.26', {}, {timeout: 3000});
        expect(cuota).toBeInTheDocument();
    })
});