import { ChangeEvent, useEffect, useState } from "react";
import { useProductStore } from "../store/useProductStore";
import useDebounce from "./useDebounce";
import { Product } from "../models/types";

const initialForm = {
    name: "",
    price: 0,
    category: "",
    stock: 0,
    image: ""
}

const useProduct = () => {
    const [search, setSearch] = useState("");
    const [formValues, setFormValues] = useState<Omit<Product, 'id'>>(initialForm)
    const [error, setError] = useState<string>("");
    const { products, loading, getProducts, addProduct, getProductsFilter } = useProductStore();
    const { debouncedValue } = useDebounce(search, 100);

    useEffect(() => {
        if (debouncedValue !== "") {
            getProductsFilter(debouncedValue)
        } else {
            getProducts();
        }
    }, [debouncedValue])

    const onChange = (e: ChangeEvent<HTMLInputElement>) => {
        setFormValues({
            ...formValues,
            [e.target.name]: e.target.value
        })
    }


    const createProduct = () => {
        if (!formValues.name) {
            return setError("Agregue el nombre del producto")
        }
        if (!formValues.category) {
            return setError("Agregue la categoria del producto")
        }
        if (!formValues.price) {
            return setError("Agregue el precio del producto")
        }
        if (!formValues.stock) {
            return setError("Agregue el sotck del producto")
        }

        addProduct(formValues)
    }

    return {
        products,
        loading,
        search,
        setSearch,
        debouncedValue,
        createProduct,
        error,
        onChange
    }
}

export default useProduct