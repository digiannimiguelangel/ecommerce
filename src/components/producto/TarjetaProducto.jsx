import { Link } from 'react-router-dom';
import styles from './Producto.module.css';
import { useProductoItemFunctions } from './useProductoItemFunctions';

function TarjetaProducto(props) {

    const {
        contador,
        esFavorito,
        marcarComoFavorito,
        incrementar,
        decrementar,
        agregarAlCarrito,
        mensaje
    } = useProductoItemFunctions(props.nombre, props.precio, props.stock, props.id, props.image);

    return (
        <article className={styles.productCard}>
            {props.stock > 0 ? (
                <p className={styles.inStock}>En Stock</p>
            ) : (
                <p className={styles.outOfStock}>Agotado</p>
            )}
            {props.image && (
                <div className={styles.imageContainer}>
                    <img className={styles.productImage} src={props.image} alt={props.nombre} />
                    <button
                        type="button"
                        className={styles.favoriteButton}
                        onClick={marcarComoFavorito}
                    >
                        {esFavorito ? '⭐' : '☆'}
                    </button>
                </div>
            )}
            <div className={styles.productHeading}>
                <h2 className={styles.productName}>{props.nombre}</h2>
                <Link
                    to={`/producto/${props.id}`}
                    className={styles.viewDetailsLink}
                    aria-label={`Ver detalle de ${props.nombre}`}
                    title="Ver detalle del producto"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 11v5" />
                        <path d="M12 8h.01" />
                    </svg>
                </Link>
            </div>
            <p className={styles.details}>Precio: ${Number(props.precio).toFixed(2)}</p>
            <p className={styles.details}>Stock: {props.stock}</p>

            <div className={styles.counter}>
                <button onClick={decrementar} disabled={contador === 0}>-</button>
                <span>{contador}</span>
                <button onClick={incrementar} disabled={contador === props.stock}>+</button>
            </div>
            <button onClick={agregarAlCarrito} className={styles.addToCartButton} disabled={props.stock === 0}>
                Agregar al Carrito
            </button>
            {mensaje && (
                <p className={styles.addedMessage} role="status">{mensaje}</p>
            )}
        </article>
    );

}
export default TarjetaProducto;