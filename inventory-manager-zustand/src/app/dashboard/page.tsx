"use client"
import {  LogOut, Plus, Search, ShoppingCart } from "lucide-react";
import useProduct from "../hooks/useProducts";
import useAuth from "../hooks/useAuth";
import {  useState } from "react";
import ProductForm from "../components/ProductForm";

export default function Dashboard() {

    const { products, setSearch, error,loading, debouncedValue, onChange,createProduct } = useProduct();
    const [openModal, setOpenModal] = useState<boolean>(false);
    const { logout, user } = useAuth();

    const handleLogout = () => {
        logout();
    };

    if (!user) return null; // Evitar flash

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <ProductForm setOpenModal={setOpenModal} isOpenModal={openModal} error={error} onChange={onChange} createProduct={createProduct} />
            {/* Header */}
            <header className="bg-white shadow-sm p-4 flex justify-between items-center px-8">
                <div className="flex items-center gap-2">
                    <div className="bg-blue-600 p-2 rounded-full text-white">
                        <ShoppingCart size={24} />
                    </div>
                    <h1 className="text-xl font-bold text-gray-800">Inventory Manager</h1>
                </div>

                <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-semibold">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                    <img src={user.avatar} alt="Avatar" className="w-10 h-10 rounded-full border border-gray-200" />
                    <button onClick={handleLogout} className="p-2 hover:bg-gray-100 rounded-full text-gray-600" title="Cerrar Sesión">
                        <LogOut size={20} />
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 p-8 max-w-7xl mx-auto w-full">

                {/* Controls */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Buscar productos..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                            defaultValue={debouncedValue}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <button onClick={() => setOpenModal(true)} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-sm font-medium">
                        <Plus size={20} />
                        Agregar Producto
                    </button>
                </div>

                {/* Grid */}
                {loading && products.length === 0 ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                    </div>
                ) : (
                    <div>
                        <h1 className="font-bold text-3xl text-center mb-10">Lista de productos</h1>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden border border-gray-100 group">
                                <div className="h-48 bg-gray-200 relative overflow-hidden">
                                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold text-gray-700">
                                        {product.category}
                                    </div>
                                </div>
                                <div className="p-4">
                                    <h3 className="font-bold text-gray-800 text-lg mb-1 truncate">{product.name}</h3>
                                    <div className="flex justify-between items-end mt-4">
                                        <div>
                                            <p className="text-xs text-gray-500 mb-1">Stock</p>
                                            <p className={`font-medium ${product.stock < 10 ? 'text-red-500' : 'text-green-600'}`}>
                                                {product.stock} un.
                                            </p>
                                        </div>
                                        <p className="text-xl font-bold text-blue-600">${product.price}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    </div>
                )}

                {!loading && products.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-gray-500 text-lg">No se encontraron productos.</p>
                    </div>
                )}
            </main>
        </div>
    );
}