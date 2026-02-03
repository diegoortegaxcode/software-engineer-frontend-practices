import { useState, useEffect } from 'react';
import {
    Department, Province, District,
    getDepartments, getProvinces, getDistricts
} from '../services/locationService';

export const useUbigeo = () => {
    // 1. Estados para la Data (Listas)
    const [departments, setDepartments] = useState<Department[]>([]);
    const [provinces, setProvinces] = useState<Province[]>([]);
    const [districts, setDistricts] = useState<District[]>([]);

    // 2. Estados para la Selección (IDs)
    const [selectedDeptId, setSelectedDeptId] = useState<string>('');
    const [selectedProvId, setSelectedProvId] = useState<string>('');
    const [selectedDistId, setSelectedDistId] = useState<string>('');

    // 3. Estados de UI (Loading/Error)
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // A. Cargar Departamentos al inicio
    useEffect(() => {
        const loadDepts = async () => {
            setLoading(true);
            try {
                const data = await getDepartments();
                setDepartments(data);
            } catch (err) {
                setError('Error cargando departamentos');
            } finally {
                setLoading(false);
            }
        };
        loadDepts();
    }, []);

    // B. Cargar Provincias cuando cambia Dpto
    useEffect(() => {
        if (!selectedDeptId) {
            setProvinces([]);
            setDistricts([]);
            return;
        }

        const loadProvs = async () => {
            setLoading(true);
            try {
                const data = await getProvinces(selectedDeptId);
                setProvinces(data);
                // Reset de hijos
                setDistricts([]);
                setSelectedProvId('');
                setSelectedDistId('');
            } catch (err) {
                setError('Error cargando provincias');
            } finally {
                setLoading(false);
            }
        };
        loadProvs();
    }, [selectedDeptId]);

    // C. Cargar Distritos cuando cambia Provincia
    useEffect(() => {
        if (!selectedProvId) {
            setDistricts([]);
            return;
        }

        const loadDistricts = async () => {
            setLoading(true);
            try {
                const data = await getDistricts(selectedProvId);
                setDistricts(data);
                // Reset de hijo
                setSelectedDistId('');
            } catch (err) {
                setError('Error cargando distritos');
            } finally {
                setLoading(false);
            }
        };
        loadDistricts();
    }, [selectedProvId]);

    return {
        // Data
        departments,
        provinces,
        districts,
        // Selection
        selectedDeptId, setSelectedDeptId,
        selectedProvId, setSelectedProvId,
        selectedDistId, setSelectedDistId,
        // UI
        loading,
        error
    };
};
