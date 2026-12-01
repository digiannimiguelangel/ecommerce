import styles from './Header.module.css';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

function Header({ image }) {

    const { getCartQuantity } = useCart();
    const totalItems = getCartQuantity();
    const { user, logout } = useAuth();

    return (
        <header className={styles.header}>
            {image && (
                <Link to="/" aria-label="Inicio">
                    <img className={styles.logo} src={image} alt="Logo de la tienda" />
                </Link>
            )}

            <nav aria-label="Navegación principal">
                <ul className={styles.navList}>
                    <li>
                        <Link to="/" className={styles.navLabel}>
                            Inicio
                        </Link>
                    </li>
                    <li>
                        <Link to="/productos" className={styles.navLabel}>
                            Productos
                        </Link>
                    </li>
                    <li>
                        <Link to="/nosotros" className={styles.navLabel}>
                            Nosotros
                        </Link>
                    </li>
                    {user ? (
                        <>
                            {user.rol === 'admin' && (
                                <>
                                    <li>
                                        <Link to="/gestion-productos" className={styles.navLabel}>
                                            Gestión de productos
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/gestion-cupones" className={styles.navLabel}>
                                            Gestión de cupones
                                        </Link>
                                    </li>
                                </>
                            )}
                            <span className={styles.userGreeting}>¡Hola, {user.email}!</span>
                            <button className={styles.logoutButton} onClick={logout}>
                                Cerrar Sesión
                            </button>
                        </>
                    ) : (
                        <li>
                            <Link to="/login" className={styles.logoutButton}>
                                Login
                            </Link>
                        </li>
                    )}
                    <li>
                        <Link to="/carrito" className={styles.cartLink} aria-label="Carrito">
                            <img className={styles.cartIcon} src="/images/carrito/carrito-de-compras.png" alt="Carrito" />
                            <span className={styles.cartQuantity}>{totalItems}</span>
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}
export default Header;

{/*
function Header({ image }) {
    return (
        <header className={styles.header}>
            {image && <img className={styles.logo} src={image} alt="Logo de la tienda" />}

            <nav aria-label="Navegación principal">
                <ul className={styles.navList}>
                    <li>
                        <a className={styles.navLabel} href="#inicio">
                            Inicio
                        </a>
                    </li>
                    <li>
                        <a className={styles.navLabel} href="#productos">
                            Productos
                        </a>
                    </li>
                    <li>
                        <a className={styles.navLabel} href="#contacto">
                            Contacto
                        </a>
                    </li>
                    <li>
                        <a href="#carrito" className={styles.cartLink} aria-label="Carrito">
                            <img className={styles.cartIcon} src="/images/carrito/carrito-de-compras.png" alt="Carrito" />
                        </a>
                    </li>
                </ul>
            </nav>
        </header>
    );
}    
*/}