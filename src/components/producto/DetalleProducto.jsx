import { Link, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { productoService } from '../../service/productoService';
import styles from './DetalleProducto.module.css';

function DetalleProducto() {

    const { id } = useParams();

    const [producto, setProducto] = useState(null);

    useEffect(() => {
        if (id) {
            productoService.obtenerProductoPorId(id)
                .then(prod => {
                    setProducto(prod);
                })
                .catch(error => console.error("Error al cargar el producto:", error));
        }
    }, [id]);

    if (!producto) {
        return <h2 className={styles.mensaje}>Cargando detalle del producto...</h2>;
    }

    if (!producto.id) {
        return <h2 className={styles.mensaje}>Producto no encontrado.</h2>;
    }

    return (
        <section className={styles.detalle}>
            <h2 className={styles.titulo}>Detalle del producto</h2>
            <div className={styles.contenido}>
                {producto.image && (
                    <img className={styles.imagen} src={producto.image} alt={producto.nombre} />
                )}
                <div className={styles.info}>
                    <h3 className={styles.nombre}>{producto.nombre}</h3>
                    {producto.descripcion && <p className={styles.descripcion}>{producto.descripcion}</p>}
                    <p className={styles.precio}>${producto.precio}</p>
                </div>
            </div>
            <Link to="/productos" className={styles.volver} aria-label="Volver al listado" title="Volver al listado">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M19 12H5" />
                    <path d="M12 19l-7-7 7-7" />
                </svg>
            </Link>
        </section>
    );
}

export default DetalleProducto;