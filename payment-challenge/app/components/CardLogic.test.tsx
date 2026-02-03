import { render, fireEvent, screen} from '@testing-library/react'
import CardLogic from './CardLogic'

describe('Card Logic', () => {
    it('debe renderizar el titulo', () => {
        render(<CardLogic />)
        const titulo = screen.getByText('PASARELA DE PAGO')
        expect(titulo).toBeInTheDocument()
    })

    it('debe validar el calculo del monto', async () => {
        render(<CardLogic />);

        const inputmonto = screen.getByLabelText('Monto');
        fireEvent.change(inputmonto, { target: { value: '1000'}})

        const inputtarjeta = screen.getByLabelText('Numero de tarjeta');
        fireEvent.change(inputtarjeta, { target: { value: '4557881347359095'}})

        const inputmes = screen.getByLabelText('Vence mes');
        fireEvent.change(inputmes, { target: { value: '05'}})

        const inputano = screen.getByLabelText('Vence año');
        fireEvent.change(inputano, { target: { value: '25'}})

        const inputcvv = screen.getByLabelText('CVV');
        fireEvent.change(inputcvv, { target: { value: '123'}})

        const button = screen.getByText('Pago final');
        fireEvent.click(button)

        const cuota = await screen.findByText('Total: 1012.50', {}, { timeout: 4000})
        expect(cuota).toBeInTheDocument();
    })
})