import { useState } from "react";
import { calcularCuota, getCardType, isValidateCard } from "../utils/CardLogic";

interface IResultado {
    totalPagar: number
    cuotaMensual: number
    intereses: number
}

const useCardLogic = () => {
    const [tarjeta, setTarjeta] = useState('');
    const [mes, setMes] = useState('');
    const [ano, setAno] = useState('');
    const [cvv, setCVV] = useState('')
    const [cargando, setCargando] = useState(false)
    const [resultado, setResultado] = useState<IResultado>({
        totalPagar: 0,
        cuotaMensual: 0,
        intereses: 0
    })
    const [monto, setMonto] = useState(1000);
    const [plazo, setPlazo] = useState(1);
    const [error, setError] = useState("")

    const nombreTarjeta = getCardType(tarjeta)
    console.log(nombreTarjeta)

    const calcularPago = async () => {
        setCargando(true);
        setError('');
        const errorMsg = isValidateCard(tarjeta, mes, ano, cvv);
        if (errorMsg) {
            setError(errorMsg)
            setCargando(false)
            return
        }
        try {
            const respuesta: any = await new Promise(resolve => setTimeout(() => {
                const res = calcularCuota(monto, plazo);
                resolve(res);
            }, 1500))
            setResultado(respuesta)
        } catch (error) {
            setError('Error de conexion')
        } finally {
            setCargando(false)
        }
    }

    return {
        calcularCuota,
        calcularPago,
        setMes,
        setAno,
        setCVV,
        monto,
        tarjeta,
        setTarjeta,
        error,
        ano,
        cvv,
        mes,
        setPlazo,
        cargando,
        setMonto,
        resultado,
        nombreTarjeta
    }
}

export default useCardLogic;