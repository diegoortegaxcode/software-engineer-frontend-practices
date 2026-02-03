'use client';
import { useEffect } from "react";
import { useUbigeoStore } from "./store/useUbigeoStore";

export default function Home() {
  const {
    departments, provinces, districts,
    selectedDeptId, selectedProvId, selectedDistId,
    loadInitialData, setSelectedDeptId, setSelectedProvId, setSelectedDistId,
    loading, error
  } = useUbigeoStore();

  // Cargar departamentos al montar
  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Ubigeo con Zustand
        </h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <div className="space-y-4">
          {/* DEPARTAMENTO */}
          <div>
            <label htmlFor="dept-select" className="block text-sm font-medium text-gray-700 mb-1">Departamento</label>
            <select
              id="dept-select"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-gray-700"
              value={selectedDeptId}
              onChange={(e) => setSelectedDeptId(e.target.value)}
              disabled={loading}
            >
              <option value="">Seleccione Departamento</option>
              {departments.map(dept => (
                <option key={dept.id} value={dept.id}>{dept.name}</option>
              ))}
            </select>
          </div>

          {/* PROVINCIA */}
          <div>
            <label htmlFor="prov-select" className="block text-sm font-medium text-gray-700 mb-1">Provincia</label>
            <select
              id="prov-select"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none disabled:bg-gray-100 text-gray-700"
              value={selectedProvId}
              onChange={(e) => setSelectedProvId(e.target.value)}
              disabled={!selectedDeptId || loading}
            >
              <option value="">Seleccione Provincia</option>
              {provinces.map(prov => (
                <option key={prov.id} value={prov.id}>{prov.name}</option>
              ))}
            </select>
          </div>

          {/* DISTRITO */}
          <div>
            <label htmlFor="dist-select" className="block text-sm font-medium text-gray-700 mb-1">Distrito</label>
            <select
              id="dist-select"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none disabled:bg-gray-100 text-gray-700"
              value={selectedDistId}
              onChange={(e) => setSelectedDistId(e.target.value)}
              disabled={!selectedProvId || loading}
            >
              <option value="">Seleccione Distrito</option>
              {districts.map(dist => (
                <option key={dist.id} value={dist.id}>{dist.name}</option>
              ))}
            </select>
          </div>
        </div>

        {loading && (
          <p className="text-blue-500 text-sm mt-4 text-center animate-pulse">Cargando datos...</p>
        )}

        {selectedDistId && !loading && (
          <div className="mt-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
            <p className="text-purple-800 text-center font-medium">
              ✅ Ubigeo Completo (Zustand): <br />
              {departments.find(d => d.id === selectedDeptId)?.name} / {' '}
              {provinces.find(p => p.id === selectedProvId)?.name} / {' '}
              {districts.find(d => d.id === selectedDistId)?.name}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
