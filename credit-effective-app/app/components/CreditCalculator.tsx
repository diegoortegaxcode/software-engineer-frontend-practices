"use client";

import { ChangeEvent } from 'react';
import useCredito from '../hook/useCredito';
import InputGroup from '../ui/InputGroup';
import SelectGroup from '../ui/SelectGroup';
import ResultCard from '../ui/ResultCard';

export default function CreditCalculator() {

    const meses = [
        { id: 6, value: "6 meses" },
        { id: 12, value: "12 meses" },
        { id: 24, value: "24 meses" },
        { id: 36, value: "36 meses" }
    ]
    const { monto, setMonto, plazo, setPlazo, email, setEmail, cargando, resultado, error, calcular } = useCredito();

    return (
        <div className="p-8 max-w-md mx-auto bg-white rounded-xl shadow-md space-y-4 border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800">Simulador Crédito Efectivo</h2>

            <div className="space-y-2">
                <InputGroup text='Monto del Préstamo (S/)' onChange={(e: ChangeEvent<HTMLInputElement>) => setMonto(Number(e.target.value))} type='number' value={monto.toString()} />
            </div>

            <div className="space-y-2">
                <SelectGroup options={meses} plazo={plazo} setPlazo={setPlazo} />
            </div>

            <div className="space-y-2">
           <InputGroup text='Email coorporativo' onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)} type='text' value={email} />
            </div>

            {error && (
                <div className="p-3 bg-red-50 text-red-700 rounded text-sm">
                    {error}
                </div>
            )}

            <button
                onClick={calcular}
                disabled={cargando}
                className="w-full py-2 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow transition-colors disabled:bg-gray-400"
            >
                {cargando ? 'Calculando...' : 'Simular Cuota'}
            </button>

            {resultado && (
                <ResultCard resultado={resultado} />
            )}
        </div>
    );
}
