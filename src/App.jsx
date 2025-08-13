
import Catalog from "./components/Catalog";
import { FaHome, FaList, FaInfoCircle, FaEnvelope, FaSearch, FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import './App.css';

function App() {
  const abrir_cerrar_menu = () => {
    let menu_desplegable = document.getElementById('menu');
    let boton_cerrar = document.getElementById('x');
    menu_desplegable.classList.toggle('abrir_menu');
    boton_cerrar.classList.toggle('colocar_x');
  };

  const Banner = () => (
    <section className="hero" id="banner">
      <img src="/banner.jpg" alt="Banner KeyStore" />
      <div className="hero-text">
        <h1>Descubra la elegancia en joyería y moda</h1>
        <p>Explore nuestra exclusiva colección de joyas y ropa para hombre y mujer, diseñada para resaltar su estilo único.</p>
      </div>
    </section>
  );

  const Footer = () => (
    <footer className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-section about">
          <h3>KeyStore</h3>
          <p>Tu tienda de confianza en joyería y moda. Diseños únicos y de calidad para todos los estilos.</p>
        </div>

        <div className="footer-section links">
          <h4>Enlaces rápidos</h4>
          <ul>
            <li><a href="#banner"><FaHome /> Inicio</a></li>
            <li><a href="#catalogo"> Catálogo</a></li>
            <li><a href="#footer"> Nosotros</a></li>
            <li><a href="#"><FaEnvelope /> Contacto</a></li>
          </ul>
        </div>

        <div className="footer-section social">
          <h4>Síguenos</h4>
          <div className="social-icons">
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} KeyStore | Todos los derechos reservados
      </div>
    </footer>
  );

  return (
    <>
      <header>
        <div className="logo">KeyStore</div>
        <div className='barras'>
          <button onClick={abrir_cerrar_menu} className='boton_menu' id='x'>☰</button>
        </div>
        <nav id='menu' className='desplegable'>
          <ul>
            <li><a href='#banner'><FaHome /> Inicio</a></li>
            <li><a href='#catalogo'>Catálogo</a></li>
            <li><a href='#footer'> Nosotros</a></li>
            <li><a href=''><FaEnvelope /> Contacto</a></li>
            <li className="buscador">
              <input type="text" placeholder="Buscar..." />
              <button><FaSearch /></button>
            </li>
          </ul>
        </nav>
      </header>
      <main>
        <Banner />
        <Catalog />
      </main>
      <Footer />
    </>
  );
}

export default App;
