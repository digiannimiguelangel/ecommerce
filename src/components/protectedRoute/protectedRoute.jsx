import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, rolesPermitidos }) => {

    const { user, loading } = useAuth();

    // Mientras se verifica el estado de autenticación,
    // mostramos un mensaje de carga.
    // Esto evita redirigir al login prematuramente.
    if (loading) {
        return <div>Cargando...</div>;
    }

    // Si no hay un usuario autenticado o su rol
    // no está incluido en los roles permitidos,
    // redirigimos al login.
    if (
        !user ||
        (rolesPermitidos && !rolesPermitidos.includes(user.rol))
    ) {
        return <Navigate to="/login" />;
    }

    // Si el usuario está autenticado y autorizado,
    // renderizamos el componente hijo protegido.
    return <>{children}</>;
};

export default ProtectedRoute;