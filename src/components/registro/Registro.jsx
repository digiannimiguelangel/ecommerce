import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    getAuth,
    createUserWithEmailAndPassword
} from 'firebase/auth';
import styles from './Registro.module.css';

const Registro = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);

    const navigate = useNavigate();
    const auth = getAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Reseteamos cualquier error previo
        setError(null);

        try {
            // Intentamos crear el nuevo usuario en Firebase
            await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );
            // Si la creación es exitosa, lo redirigimos al inicio
            // Firebase ya gestiona el estado de sesión automáticamente
            navigate('/');

        } catch (error) {
            // Manejamos el caso específico de un correo ya registrado
            if (error.code === 'auth/email-already-in-use') {
                // Usamos window.confirm para preguntar al usuario
                const quiereLoguearse = window.confirm(
                    'Este correo electrónico ya está registrado. ¿Desea intentar iniciar sesión?'
                );

                if (quiereLoguearse) {
                    // Si confirma, lo redirigimos al login
                    navigate('/login');

                } else {
                    // Si cancela, lo redirigimos al inicio
                    navigate('/');
                }

            } else {
                // Para cualquier otro error, mostramos un mensaje genérico
                setError(
                    'Ocurrió un error al registrar el usuario. Verifique los datos e intente nuevamente.'
                );
                console.error(
                    "Error en el registro:",
                    error.message
                );
            }
        }
    };

    return (
        <div className={styles.registro}>
            <h2>Crear una nueva cuenta</h2>
            <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <label htmlFor="registro-email">Correo Electrónico</label>
                    <input
                        id="registro-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="registro-password">Contraseña</label>
                    <input
                        id="registro-password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="Mínimo 6 caracteres"
                    />
                </div>

                {error && (
                    <p className={styles.errorMessage}>
                        {error}
                    </p>
                )}

                <button type="submit">
                    Registrarse
                </button>

            </form>
        </div>
    );
};

export default Registro;