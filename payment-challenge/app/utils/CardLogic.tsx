const getCardType = (tarjeta: string) => {
    if (tarjeta.startsWith('45')) {
        return 'VISA'
    } else if (tarjeta.startsWith('52')) {
        return 'MASTERCARD'
    } else if (tarjeta.length > 2) {
        return 'UNKNOWN'
    }
}

const isValidateCard = (card: string, mes: string, ano: string, cvv: string) => {
    // 1. Validaciones básicas (Longitud y presencia)
    if (!card) return 'Ingrese el numero de la tarjeta';
    if (card.length < 13 || card.length > 19) return 'Longitud de tarjeta inválida (13-19 dígitos)';
    if (mes.length !== 2 || Number(mes) > 12) return 'Mes inválido';
    if (ano.length !== 2) return 'Año inválido';

    // 2. Algoritmo de Luhn (Validación Matemática)
    // "FizzBuzz" de los pagos: Verifica que el número cumpla la fórmula de checksum
    const digits = card.split('').map(Number);
    let sum = 0;
    let isSecond = false;

    // Iteramos de derecha a izquierda
    for (let i = digits.length - 1; i >= 0; i--) {
        let d = digits[i];

        if (isSecond) {
            d = d * 2;
            if (d > 9) {
                d -= 9; // Equivalente a sumar los dígitos (ej: 18 -> 1+8=9, o 18-9=9)
            }
        }
        sum += d;
        isSecond = !isSecond;
    }

    if (sum % 10 !== 0) {
        return 'Tarjeta inválida (No pasa Luhn Check)';
    }

    return ''; // Todo OK
}

const calcularCuota = (monto: number, plazo: number) => {
    const tasa = 0.15;
    const tasaAnual = tasa / 12;
    const factor = Math.pow(1 + tasaAnual, plazo);
    const cuotaMensual = (monto * tasaAnual * factor) / (factor - 1);

    return {
        cuotaMensual: cuotaMensual.toFixed(2),
        totalPagar: (cuotaMensual * plazo).toFixed(2),
        intereses: ((cuotaMensual * plazo) - monto).toFixed(2)
    }
}

export { getCardType, isValidateCard, calcularCuota }