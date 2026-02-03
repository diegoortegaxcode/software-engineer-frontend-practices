import ubigeoData from '../data/ubigeo.json'

export interface IDepartament {
    id: string
    name: string
    provinces: IProvinces[]
}

export interface IProvinces {
    id: string
    name: string
    districts: IDistricts[]
}

export interface IDistricts {
    id: string
    name: string
}

const DELAY = 1000;

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const getDepartaments = async (): Promise<IDepartament[]> => {
    await sleep(DELAY)
    return ubigeoData.map(({ id, name, provinces }) => ({
        id,
        name,
        provinces
    }));
};

export const getProvinces = async (departamentId: string): Promise<IProvinces[]> => {
    await sleep(DELAY)
    const departament = ubigeoData.find(d => d.id === departamentId);
    return departament ? departament?.provinces : []
}

export const getDistricts = async (provinceId: string): Promise<IDistricts[]> => {
    await sleep(DELAY)
    for (const dept of ubigeoData) {
        const prov = dept.provinces?.find(p => p.id === provinceId);
        if (prov) {
            return prov.districts
        }
    }

    return []
}