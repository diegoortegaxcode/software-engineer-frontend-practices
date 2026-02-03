import { error } from "console"
import { create } from "zustand"
import { getProductsApi, getProductsFilterApi, IProduct } from "../service/productService"

interface useProductState {
    products: IProduct[],
    getProducts: () => Promise<void>
    getProductsFilters: (product: string) => Promise<void>
    loading: boolean
    error: string
}

export const useProductStore = create<useProductState>((set, get) => ({
    loading: false,
    error: '',
    products: [],
    getProducts: async () => {
        set({ loading: true, error: "" })
        try {
            const products = await getProductsApi();
            set({
                products,
                loading: false
            })
        } catch (error: any) {
            set({ error: "Error no se puede listar los productos" })
        }
    },
    getProductsFilters: async (product: string) => {
        set({ loading: true, error: "" })
        try {
            const products = await getProductsFilterApi(product);
            set({
                products,
                loading: false
            })
        } catch (error: any) {
            set({ error: "Error no se puede listar los productos" })
        }
    }
}))