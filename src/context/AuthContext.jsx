import React, { createContext, useState, useContext, useEffect } from 'react';
import { getAuth, onAuthStateChanged, signOut, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { getFirestore, doc, getDoc } from 'firebase/firestore';

// 1. Crear el contexto
export const AuthContext = createContext();

// Hook personalizado
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error(
            "useAuth debe ser usado dentro de un AuthProvider"
        );
    }
    return context;
};

// 2. Crear el proveedor del contexto
export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Obtener la instancia de autenticación
    const auth = getAuth();

    // Inicializar Firestore
    const db = getFirestore();

    // Función para registrar un nuevo usuario
    const signup = (email, password) => {
        return createUserWithEmailAndPassword(
            auth,
            email,
            password
        );
    };

    // Función para iniciar sesión
    const login = (email, password) => {
        return signInWithEmailAndPassword(
            auth,
            email,
            password
        );
    };

    // Función para cerrar sesión
    const logout = () => {
        signOut(auth);
    };

    useEffect(() => {
        // onAuthStateChanged es el observador de Firebase
        const unsubscribe = onAuthStateChanged(
            auth,
            async (currentUser) => {
                if (currentUser) {
                    // Buscar el rol del usuario en Firestore
                    const userDocRef = doc(
                        db,
                        "usuarios",
                        currentUser.uid
                    );

                    const userDocSnap = await getDoc(userDocRef);
                    if (userDocSnap.exists() && userDocSnap.data().rol === 'admin') {
                        // Asignar el rol de administrador
                        setUser({
                            ...currentUser,
                            rol: 'admin'
                        });
                    } else {
                        // Asignar el rol de usuario regular
                        setUser({
                            ...currentUser,
                            rol: 'user'
                        });
                    }

                } else {
                    setUser(null);
                }
                setLoading(false);
            }
        );

        // Limpiar el observador al desmontar el componente
        return () => unsubscribe();

    }, [auth, db]);


    // Crear el objeto con los estados y funciones compartidas
    const value = {
        user,
        loading,
        signup,
        login,
        logout,
    };


    // Retornar el Provider una vez finalizada la carga
    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};