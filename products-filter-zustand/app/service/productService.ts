import productData from '@/app/data/products.json'

export interface IProduct {
    id: number
    name: string
    price: number
    category: string
    image: string
}

const DELAY = 500
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const getProductsApi = async () => {
    await sleep(DELAY)
    const products : IProduct[] = productData?.map((item: IProduct) => item);
    return products;
}

export const getProductsFilterApi = async (product: string) => {
    await sleep(DELAY)
    const products : IProduct[] = productData?.filter((item: IProduct) =>
        item.name.toLowerCase().includes(product.toLowerCase()) ||
        item.category.toLowerCase().includes(product.toLowerCase()) ||
        item.price.toString().toLowerCase().includes(product.toLowerCase())
    )
    return products;
}