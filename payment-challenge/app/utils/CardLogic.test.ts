import { isValidateCard } from "./CardLogic";

describe('Card logic', () => {
    it('debe validar que la tarjeta tenga la longitud correcta', () => {
        const resultado = isValidateCard('123', '12', '25', '123');
        expect(resultado).toBe('Longitud de tarjeta inválida (13-19 dígitos)')
    })

    it('debe rechazar una tarjeta con numeros falsos (Luhn check)', () => {
        // 16 unos: Suma Luhn = 24. 24 % 10 != 0. Debe fallar.
        const resultado = isValidateCard('1111111111111111', '12', '25', '123');
        expect(resultado).toBe('Tarjeta inválida (No pasa Luhn Check)')
    })
})