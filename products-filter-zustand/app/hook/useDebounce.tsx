import { useEffect, useState } from "react"

const useDebounce = (word: string, delay: number) => {

    const [debounceSearch, setDebounceSearch] = useState<string>("");

    useEffect(() => {
        const handle = setTimeout(() => {
            setDebounceSearch(word);
        },delay)
        return () => {
            clearTimeout(handle)
        }
    },[word])

    return {
        debounceSearch
    }
}

export default useDebounce