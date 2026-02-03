'use client'

import { ChangeEvent } from "react";
import useUbigeo from "./hook/useUbigeo";
export default function Home() {

  const {
    departamentos,
    provincias,
    distritos,
    seleccionarDepartamentoId,
    seleccionarDistritoId,
    seleccionarProvinciaId,
    setSeleccionarDepartamentoId,
    setSeleccionarDistritoId,
    setSeleccionarProvinciaId,
    cargando,
    error
  } = useUbigeo();

  return (
    <div className="min-h-screen p-8 bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-md max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4 text-center text-gray-800">Práctica Ubigeo</h1>
        <div className="text-gray-600 mb-6 text-center">
          <div className="grid">
            <select onChange={(e: ChangeEvent<HTMLSelectElement>) => setSeleccionarDepartamentoId(e.target.value)} className="border p-3 mb-3" name="" id="">
              <option value="">Seleccione el departamento</option>
              {departamentos?.map((item) => (
                <option key={item.id} value={item?.id}>{item?.name}</option>
              ))}
            </select>

            <select onChange={(e: ChangeEvent<HTMLSelectElement>) => setSeleccionarProvinciaId(e.target.value)} className="border p-3 mb-3" name="" id="">
              <option value="">Seleccione la provincia</option>
              {provincias?.map((item) => (
                <option key={item.id} value={item?.id}>{item?.name}</option>
              ))}
            </select>

            <select onChange={(e: ChangeEvent<HTMLSelectElement>) => setSeleccionarDistritoId(e.target.value)} className="border p-3 mb-3" name="" id="">
              <option value="">Seleccione el distrito</option>
              {distritos?.map((item) => (
                <option key={item.id} value={item?.id}>{item?.name}</option>
              ))}
            </select>
          </div>
        </div>
        {/* TODO: Implementar Dropdowns aquí */}

        {cargando && <p className="text-[#66d56d]">Cargando datos ...</p>}
        {error && <p className="text-[#ee2759]">{error}</p>}
        {
          seleccionarDistritoId && (
            <div className="text-[#222]">
              <p className="">Ubigeo completo</p>
              <strong>{departamentos?.find((item) => item.id === seleccionarDepartamentoId)?.name} /</strong>
              <strong>{provincias?.find((item) => item.id === seleccionarProvinciaId)?.name}/</strong>
              <strong>{distritos?.find((item) => item.id === seleccionarDistritoId)?.name}</strong>
            </div>
          )
        }
      </div>
    </div>
  );
}
