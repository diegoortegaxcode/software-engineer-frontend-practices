import { Product } from "../models/types";

const INITIAL_PRODUCTS: Product[] = [
    { id: 1, name: "Laptop Gamer", price: 1200, category: "Electronics", stock: 10, image: "https://placehold.co/400" },
    { id: 2, name: "Wireless Mouse", price: 25, category: "Accessories", stock: 50, image: "https://placehold.co/400" },
    { id: 3, name: "Mechanical Keyboard", price: 80, category: "Accessories", stock: 30, image: "https://placehold.co/400" },
    { id: 4, name: "Monitor 24'", price: 150, category: "Electronics", stock: 15, image: "https://placehold.co/400" },
    { id: 5, name: "Ergonomic Chair", price: 300, category: "Furniture", stock: 5, image: "https://placehold.co/400" },
];

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const productService = {
    getAll: async (): Promise<Product[]> => {
        await sleep(800);
        return [...INITIAL_PRODUCTS]; // Retornamos una copia
    },
    getAllFilter: async (product: string): Promise<Product[]> => {
        await sleep(800);
        const products = INITIAL_PRODUCTS.filter((item: Product) =>
            item.name.toLowerCase().includes(product.toLowerCase()) ||
            item.category.toLowerCase().includes(product.toLowerCase())
        )
        return products?.map((item: Product) => ({
            ...item,
            image: "https://placehold.co/400",
        }))
    },
    create: async (product: Omit<Product, 'id'>): Promise<Product> => {
        await sleep(800);
        const newProduct = { ...product, id: Math.floor(Math.random() * 10000) };
        INITIAL_PRODUCTS.unshift(newProduct);
        return newProduct;
    }
};