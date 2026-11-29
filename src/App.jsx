import './App.css';
import Registro from './components/registro/Registro';
import Cart from './components/cart/Cart';
import ProductoListContainer from './components/producto/ProductoListContainer';
import { Layout } from './components/layout/Layout';
import { FormularioContainer } from './components/formulario/FormularioContainer';
import { Routes, Route } from 'react-router-dom';
import DetalleProducto from './components/producto/DetalleProducto';
import ContactoListContainer from './components/equipo/ContactoListContainer';
import styles from './App.module.css';
import Inicio from './components/inicio/Inicio';
import Gestion from './components/gestion/Gestion';
import Cuponera from './components/cuponera/Cuponera';
import Login from './components/login/Login';
import ProtectedRoute from './components/protectedRoute/protectedRoute';

const guaushop = '/images/logos/logo_guaushop.png';

function App() {

  return (
    <Routes>
      <Route element={<Layout image={guaushop} />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<ProductoListContainer message="Todos los productos" />} />
        <Route path="/alta-productos" element={<FormularioContainer />} />
        <Route path="/nosotros" element={<ContactoListContainer message="Nosotros" />} />
        <Route path="/producto/:id" element={<DetalleProducto />} />
        <Route path="/carrito" element={<Cart />} />
        <Route path="*" element={<h1 className={styles.notFound}>Página no encontrada</h1>} />
        <Route path="/gestion-productos"
          element={
            <ProtectedRoute rolesPermitidos={['admin']}>
              <Gestion />
            </ProtectedRoute>
          } />
        <Route path="/gestion-cupones"
          element={
            <ProtectedRoute rolesPermitidos={['admin']}>
              <Cuponera />
            </ProtectedRoute>
          } />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
      </Route>
    </Routes>
  );
}
export default App;

{/* 
function App() {
  return (
    <Layout image={guaushop}>
      <ProductoListContainer />      
    </Layout>
  );
}
*/}