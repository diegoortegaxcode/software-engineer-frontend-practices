import { create } from 'zustand';
import {
    Department, Province, District,
    getDepartments, getProvinces, getDistricts
} from '../services/locationService';

interface UbigeoState {
    // Data
    departments: Department[];
    provinces: Province[];
    districts: District[];

    // Selection
    selectedDeptId: string;
    selectedProvId: string;
    selectedDistId: string;

    // UI
    loading: boolean;
    error: string;

    // Actions
    loadInitialData: () => Promise<void>;
    setSelectedDeptId: (id: string) => Promise<void>;
    setSelectedProvId: (id: string) => Promise<void>;
    setSelectedDistId: (id: string) => void;
}

export const useUbigeoStore = create<UbigeoState>((set, get) => ({
    // Initial State
    departments: [],
    provinces: [],
    districts: [],
    selectedDeptId: '',
    selectedProvId: '',
    selectedDistId: '',
    loading: false,
    error: '',

    // Actions
    loadInitialData: async () => {
        set({ loading: true, error: '' });
        try {
            const departments = await getDepartments();
            set({ departments, loading: false });
        } catch (error) {
            set({ error: 'Error cargando departamentos', loading: false });
        }
    },

    setSelectedDeptId: async (id: string) => {
        // 1. Set Dept ID and RESET everything below (Cascade)
        set({
            selectedDeptId: id,
            selectedProvId: '',
            selectedDistId: '',
            provinces: [],
            districts: []
        });

        if (!id) return;

        // 2. Fetch Provinces
        set({ loading: true, error: '' });
        try {
            const provinces = await getProvinces(id);
            set({ provinces, loading: false });
        } catch (error) {
            set({ error: 'Error cargando provincias', loading: false });
        }
    },

    setSelectedProvId: async (id: string) => {
        // 1. Set Prov ID and RESET Districts (Cascade)
        set({
            selectedProvId: id,
            selectedDistId: '',
            districts: []
        });

        if (!id) return;

        // 2. Fetch Districts
        set({ loading: true, error: '' });
        try {
            const districts = await getDistricts(id);
            set({ districts, loading: false });
        } catch (error) {
            set({ error: 'Error cargando distritos', loading: false });
        }
    },

    setSelectedDistId: (id: string) => {
        set({ selectedDistId: id });
    }
}));
