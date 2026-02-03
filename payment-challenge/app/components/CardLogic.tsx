'use client'
import { ChangeEvent, useState } from "react"
import useCardLogic from "../hooks/useCardLogic";

const CardLogic = () => {

    const {
        nombreTarjeta,
        setMonto,
        resultado,
        setMes,
        setAno,
        setCVV,
        ano,
        cvv,
        mes,
        setPlazo,
        setTarjeta,
        monto,
        tarjeta,
        calcularPago,
        cargando,
        error,
    } = useCardLogic();

    return (
        <div className="max-w-xl mx-auto min-h-screen flex items-center justify-center">
            <div className="bg-[#1c5fd2] rounded-xl p-5 w-80">
                <div className="">
                    <h1 className="text-center mb-3 text-white">PASARELA DE PAGO</h1>
                    <div className="">
                        <label className="text-white" htmlFor="monto">Monto</label>
                        <input id="monto" type="text" placeholder="Monto" onChange={(e: ChangeEvent<HTMLInputElement>) => setMonto(Number(e.target.value))} value={monto} className="block text-white border w-full border-amber-50 p-2 rounded-xl" />
                    </div>
                    <div className="mt-3 mb-4 relative">
                        <label className="text-white" htmlFor="tarjeta">Numero de tarjeta</label>
                        <p className="absolute right-2 top-8 text-white font-bold">{nombreTarjeta}</p>
                        <input id="tarjeta" type="text" maxLength={16} placeholder="Ingresa el numero de la tarjeta" onChange={(e: ChangeEvent<HTMLInputElement>) => setTarjeta(e.target.value)} value={tarjeta} className="block border text-white w-full border-amber-50 p-2 rounded-xl" />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                        <div className="">
                            <label className="text-white" htmlFor="mes">Vence mes</label>
                            <input id="mes" type="text" placeholder="Mes" onChange={(e: ChangeEvent<HTMLInputElement>) => setMes(e.target.value)} value={mes} maxLength={2} className="block text-white border w-full border-amber-50 p-2 rounded-xl" />
                        </div>
                        <div className="">
                            <label className="text-white" htmlFor="ano">Vence año</label>
                            <input id="ano" type="text" placeholder="Año" onChange={(e: ChangeEvent<HTMLInputElement>) => setAno(e.target.value)} value={ano} maxLength={2} className="block text-white border w-full border-amber-50 p-2 rounded-xl" />
                        </div>
                        <div className="">
                            <label className="text-white" htmlFor="cvv">CVV</label>
                            <input id="cvv" type="text" placeholder="CVV" onChange={(e: ChangeEvent<HTMLInputElement>) => setCVV(e.target.value)} value={cvv} maxLength={3} className="block text-white border w-full border-amber-50 p-2 rounded-xl" />
                        </div>
                    </div>
                    <div className="mt-3 mb-4 relative">
                        <label className="text-white block" htmlFor="Visa">Seleccionar cuota</label>
                        <select onChange={(e: ChangeEvent<HTMLSelectElement>) => setPlazo(Number(e.target.value))} className="w-full block text-white border border-amber-50 p-2 rounded-xl" name="" id="">
                            <option value="1">1 cuota</option>
                            <option value="3">3 cuotas</option>
                            <option value="6">6 cuotas</option>
                            <option value="12">12 cuotas</option>
                        </select>
                    </div>
                    <div>
                        {error && (
                            <p className="bg-red-200 text-center mt-2 mb-3 p-2 rounded-md text-red-500">{error}</p>
                        )}
                    </div>
                    <button onClick={calcularPago} className="bg-[#222] w-full text-white p-2 rounded-xl cursor-pointer">
                        {cargando ? 'Calculando' : 'Pago final'}
                    </button>
                </div>
                <div>
                    {
                        resultado && (
                            <div className="flex justify-end mt-5 text-white font-bold">
                                <div>
                                    <p>Total: {resultado.totalPagar}</p>
                                    <p>Intereses: {resultado.intereses}</p>
                                    <p>Cuotas: {resultado.cuotaMensual}</p>
                                </div>
                            </div>
                        )
                    }
                </div>
            </div>
        </div>
    )
}

export default CardLogic