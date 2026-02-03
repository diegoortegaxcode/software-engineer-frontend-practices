import { useEffect, useState } from "react";
import { getDepartaments, getDistricts, getProvinces, IDepartament, IDistricts, IProvinces } from "../services/locacionService";

const useUbigeo = () => {
    const [departamentos, setDepartamentos] = useState<IDepartament[]>([]);
    const [provincias, setProvincias] = useState<IProvinces[]>([]);
    const [distritos, setDistritos] = useState<IDistricts[]>([]);

    const [seleccionarDepartamentoId, setSeleccionarDepartamentoId] = useState<string>("");
    const [seleccionarProvinciaId, setSeleccionarProvinciaId] = useState<string>("");
    const [seleccionarDistritoId, setSeleccionarDistritoId] = useState<string>("");

    const [cargando, setCargando] = useState<boolean>(false);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        const cargarDepts = async () => {
            setCargando(true);
            try {
                const respuesta = await getDepartaments();
                setDepartamentos(respuesta)
            } catch (error) {
                setError("Error cargando departamentos")
            } finally {
                setCargando(false)
            }
        }
        cargarDepts();
    }, [])

    useEffect(() => {


        if (!seleccionarDepartamentoId) {
            setDistritos([]);
            setProvincias([]);
            return;
        }

        const cargarProvincias = async () => {
            setCargando(true);
            try {
                const respuesta = await getProvinces(seleccionarDepartamentoId);
                setProvincias(respuesta)
                setDistritos([]);
                setSeleccionarProvinciaId('')
                setSeleccionarDistritoId('');
            } catch (error) {
                setError("Error cargando provincias")

            } finally {
                setCargando(false)
            }
        }
        cargarProvincias();
    }, [seleccionarDepartamentoId])

    useEffect(() => {

        if (!seleccionarProvinciaId) {
            setDistritos([]);
            return;
        }

        const cargarDistritos = async () => {
            setCargando(true);
            try {
                const respuesta = await getDistricts(seleccionarProvinciaId);
                setDistritos(respuesta)
                setSeleccionarDistritoId('');
            } catch (error) {
                setError("Error cargando Distritos")
            } finally {
                setCargando(false)
            }
        }
        cargarDistritos();
    }, [seleccionarProvinciaId])

    return {
        departamentos,
        provincias,
        distritos,
        seleccionarDepartamentoId,
        seleccionarProvinciaId,
        seleccionarDistritoId,
        cargando,
        setSeleccionarDepartamentoId,
        setSeleccionarDistritoId,
        setSeleccionarProvinciaId,
        error
    }

}

export default useUbigeo;