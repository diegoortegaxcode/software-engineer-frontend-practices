import ubigeoData from '../data/ubigeo.json';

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

const DELAY_MS = 1000;

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getDepartments = async (): Promise<Department[]> => {
    await sleep(DELAY_MS);
    return ubigeoData.map(({ id, name, provinces }) => ({
        id,
        name,
        provinces
    }));
};

export const getProvinces = async (departmentId: string): Promise<Province[]> => {
    await sleep(DELAY_MS);
    const dept = ubigeoData.find(d => d.id === departmentId);
    return dept ? dept.provinces : [];
};

export const getDistricts = async (provinceId: string): Promise<District[]> => {
    await sleep(DELAY_MS);
    for (const dept of ubigeoData) {
        const prov = dept.provinces.find(p => p.id === provinceId);
        if (prov) {
            return prov.districts;
        }
    }
    return [];
};
