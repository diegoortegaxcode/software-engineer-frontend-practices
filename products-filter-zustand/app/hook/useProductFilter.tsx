import { useEffect, useState } from "react";
import { useProductStore } from "../store/useProduct";
import useDebounce from "./useDebounce";

const useProductFilter = () => {

    const { products, getProducts, getProductsFilters } = useProductStore()
    const [search, setSearch] = useState<string>("");
    const { debounceSearch } = useDebounce(search, 1000)

    useEffect(() => {
        if (debounceSearch !== "") {
            getProductsFilters(debounceSearch)
        } else {
            getProducts()
        }
    }, [debounceSearch])

    return {
        products,
        setSearch
    }
}

export default useProductFilter;