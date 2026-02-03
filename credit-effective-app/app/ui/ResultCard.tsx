import { IResultado } from "../hook/useCredito";

const ResultCard = ({ resultado} : {resultado: IResultado}) => {
    return (
        <div className="border p-4 border-[#a8a8a8] rounded">
            <div className="">
                    <h3 className="font-semibold text-gray-900 mb-2">Resultados:</h3>
                    <div className="flex justify-between text-sm">
                        <span>Cuota Mensual:</span>
                        <span className="font-bold text-lg">S/ {resultado.cuotaMensual}</span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>Total a Pagar:</span>
                        <span>S/ {resultado.totalPagar}</span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                        <span>Intereses:</span>
                        <span>S/ {resultado.intereses}</span>
                    </div>
                </div>
        </div>
    )
}

export default ResultCard;