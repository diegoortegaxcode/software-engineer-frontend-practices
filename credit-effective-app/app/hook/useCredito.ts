import { useState } from "react";
import { calcularPrestamo, validarCredito } from "../utils/CreditLogic";

export interface IResultado {
    cuotaMensual: number
    totalPagar: number
    intereses: number
}

const useCredito = () => {
    // inicio con valores por defecto
    const [monto, setMonto] = useState(1000);
    const [plazo, setPlazo] = useState(12);
    const [email, setEmail] = useState('');
    // estado de carga
    const [cargando, setCargando] = useState(false);
    // estado de resultado
    const [resultado, setResultado] = useState<IResultado>({
        cuotaMensual: 0,
        totalPagar: 0,
        intereses: 0
    });
    // estado de error
    const [error, setError] = useState('');

    const calcular = async () => {
        setCargando(true);
        setError('');

        const errorMsg = validarCredito(monto, email);
        // si hay error, mostrar error y salir
        if (errorMsg) {
            setError(errorMsg);
            setCargando(false);
            return;
        }

        try {
            // simular latencia de red
            const respuesta : any = await new Promise(resolve => setTimeout(() => {
                const res = calcularPrestamo(monto, plazo);
                resolve(res);
            }, 1500));

            setResultado(respuesta);
        } catch (err) {
            setError('Error de conexión');
        } finally {
            setCargando(false);
        }
    };

    return {
        monto,
        setMonto,
        plazo,
        setPlazo,
        email,
        setEmail,
        cargando,
        resultado,
        error,
        calcular
    };
}

export default useCredito