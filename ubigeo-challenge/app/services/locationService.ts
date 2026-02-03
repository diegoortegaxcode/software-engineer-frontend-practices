import ubigeoData from '../data/ubigeo.json';

// Definimos Tipos aqui mismo para simplificar
export interface District {
    id: string;
    name: string;
}

export interface Province {
    id: string;
    name: string;
    districts: District[];
}

export interface Department {
    id: string;
    name: string;
    provinces: Province[];
}

const DELAY_MS = 1000; // Simulamos red lenta de 1s

// Helper para simular delay
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getDepartments = async (): Promise<Department[]> => {
    await sleep(DELAY_MS);
    // Retornamos una copia ligera sin las provincias para no sobrecargar (simulacion)
    return ubigeoData.map(({ id, name, provinces }) => ({
        id,
        name,
        provinces // En una API real esto a veces no viene, pero aqui lo dejamos por simplicidad
    }));
};

export const getProvinces = async (departmentId: string): Promise<Province[]> => {
    await sleep(DELAY_MS);
    const dept = ubigeoData.find(d => d.id === departmentId);
    return dept ? dept.provinces : [];
};

export const getDistricts = async (provinceId: string): Promise<District[]> => {
    await sleep(DELAY_MS);
    // Buscamos en todos los departamentos
    for (const dept of ubigeoData) {
        const prov = dept.provinces.find(p => p.id === provinceId);
        if (prov) {
            return prov.districts;
        }
    }
    return [];
};
