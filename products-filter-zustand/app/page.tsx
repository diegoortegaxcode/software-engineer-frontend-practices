"use client"
import { ChangeEvent } from "react";
import { IProduct } from "./service/productService";
import Image from "next/image";
import useProductFilter from "./hook/useProductFilter";

export default function Home() {

  const { products, setSearch} = useProductFilter();

  return (
    <div className="min-h-screen p-8 bg-gray-100 flex gap-8">
      {/* Sidebar de filtros */}
      <aside className="w-1/4 bg-white p-4 rounded shadow">
        <h2 className="font-bold mb-4">Filtros</h2>
        <p className="text-sm text-gray-500">
          {/* Input aquí */}
          <input type="text" className="p-3 w-full border border-[#a8a8a8]" placeholder="Buscar el producto" onChange={(e: ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)} />
        </p>
      </aside>

      {/* Grid de productos */}
      <main className="w-3/4">
        <h1 className="text-2xl font-bold mb-6">Listado de Productos</h1>
        <div className="grid grid-cols-3 gap-4">
          {
            products?.map((item: IProduct) => (
              <div className="border shadow rounded-md" key={item.id}>
                <Image className="rounded-md" alt={item.name} src={item.image} width={400} height={400} />
                <div className="pb-3">
                  <div className="flex justify-between items-center p-3">
                    <p>{item.name}</p>
                    <strong>S/ {item.price}</strong>
                  </div>
                  <div className="px-3">
                    {item.category}
                  </div>
                </div>
              </div>
            ))
          }
        </div>
      </main>
    </div>
  );
}
