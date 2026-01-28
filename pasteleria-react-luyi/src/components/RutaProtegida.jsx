import React from 'react';
import { Navigate } from 'react-router-dom';

const RutaProtegida = ({ children }) => {
    const correoActivo = localStorage.getItem('correoActivo');

    const MI_CORREO_ADMIN = "admin1234@admin.com";

    if (correoActivo !== MI_CORREO_ADMIN) {
        return <Navigate to="/login" />;
    }
    return children;
};

export default RutaProtegida;