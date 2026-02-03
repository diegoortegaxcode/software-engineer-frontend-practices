import { create } from "zustand";
import { productService } from "../services/productService";
import { Product } from "../models/types";

interface IProductState {
    products: Product[],
    loading: boolean
    error: string
    getProducts: () => Promise<void>
    getProductsFilter: (product: string) => Promise<void>
    addProduct: (product: Omit<Product, 'id'>) => Promise<void>
}

export const useProductStore = create<IProductState>((set, get) => ({
    products: [],
    loading: false,
    error: "",
    getProducts: async () => {
        set({ loading: true, error: "" });
        try {
            const products = await productService.getAll();
            set({
                products,
                loading: false,
                error: ""
            })
        } catch (error) {
            set({ error: "Error al obtener los productos", loading: false })
        }
    },
    getProductsFilter: async (product: string) => {
        set({ loading: true, error: "" });
        try {
            const products = await productService.getAllFilter(product);
            set({
                products,
                loading: false,
                error: ""
            })
        } catch (error) {
            set({ error: "Error al filtrar los productos", loading: false })
        }
    },
    addProduct: async (product: Omit<Product, 'id'>) => {
        set({ loading: true, error: "" });
        try {
            const newProduct = await productService.create(product);
            set((state) => ({
                products: [{
                    ...newProduct,
                    image: "https://placehold.co/400",
                }, ...state.products],
                loading: false,
                error: ""
            }))
        } catch (error) {
            set({ error: "Error al agregar los productos", loading: false })
        }
    }
}))