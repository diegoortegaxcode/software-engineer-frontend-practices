import { useRouter } from "next/navigation";
import { useAuthStore } from "../store/useAuthStore";
import { useEffect } from "react";

const useAuth = () => {
    const router = useRouter();
    const { user, logout, isAuthenticated } = useAuthStore();

    // Protección de Ruta
    useEffect(() => {
        if (!isAuthenticated) {
            router.replace("/");
        }
    }, [isAuthenticated, router]);

    return {
        user,
        logout
    }
}

export default useAuth;