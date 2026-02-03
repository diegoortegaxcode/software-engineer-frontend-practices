import { validarCredito, calcularPrestamo } from "./CreditLogic";

describe('Reglas de negocio', () => {
    it('debe rechazar montos menores de 500', () => {
        const error = validarCredito(400, 'test@gmail.com');
        expect(error).toBe('Monto mínimo debe ser de 500');
    })

    it('debe rechazar si no es un correo valido', () => {
        const error = validarCredito(600, 'hola.com');
        expect(error).toBe('El email debe ser un correo válido')
    })

    it('debe retornar vacio, si todo estabien', () => {
        const success = validarCredito(1000, 'falconext@gmail.com')
        expect(success).toBe('');
    })

    it('debe calcular correctamente la cuota', () => {
        const calcularCuota = calcularPrestamo(1000, 12);
        expect(calcularCuota.totalPagar).toBe('1083.10');
        expect(calcularCuota.cuotaMensual).toBe('90.26')
    })
})