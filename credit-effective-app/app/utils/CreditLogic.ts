const validarCredito = (monto: number, email: string) => {
    if (monto < 500) {
        return 'Monto mínimo debe ser de 500';
    }

    if (!email.includes('@')) {
        return 'El email debe ser un correo válido';
    }

    return '';
}

const calcularPrestamo = (monto: number, plazo: number) => {
    const tasaAnual = 0.15;
    const tasaMensual = tasaAnual / 12;
    const factor = Math.pow(1 + tasaMensual, plazo);
    const cuotaMensual = (monto * tasaMensual * factor) / (factor - 1);

    return {
        cuotaMensual: cuotaMensual.toFixed(2),
        totalPagar: (cuotaMensual * plazo).toFixed(2),
        intereses: ((cuotaMensual * plazo) - monto).toFixed(2)
    };
}

export { validarCredito, calcularPrestamo };