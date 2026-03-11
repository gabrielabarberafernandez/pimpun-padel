import { useState, useEffect, useRef } from 'react'
import { db } from './firebase' // Importamos la base de datos
import { collection, addDoc } from "firebase/firestore" 
import './App.css'

function App() {
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [enviado, setEnviado] = useState(false); // Para mostrar mensaje de éxito
  const [formData, setFormData] = useState({
    nombre: '', email: '', telefono: '', juega: '', nivel: ''
  });
  const [timeLeft, setTimeLeft] = useState({ dias: '00', horas: '00', minutos: '00', segundos: '00' });
  const formularioRef = useRef(null);

  const fechaEvento = new Date("April 11, 2026 20:00:00").getTime();

  const handleConfirmarClick = () => {
    setShowForm(true);
    setTimeout(() => {
      formularioRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // Función para guardar en la base de datos
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "invitados"), {
        ...formData,
        fechaRegistro: new Date()
      });
      setEnviado(true);
      alert("¡Registro completado! Nos vemos en la pista.");
    } catch (error) {
      console.error("Error al guardar:", error);
      alert("Hubo un error, inténtalo de nuevo.");
    }
  };

  useEffect(() => {
    setTimeout(() => setLoading(false), 2500);
    const timer = setInterval(() => {
      const ahora = new Date().getTime();
      const distancia = fechaEvento - ahora;
      if (distancia > 0) {
        setTimeLeft({
          dias: String(Math.floor(distancia / (1000 * 60 * 60 * 24))).padStart(2, '0'),
          horas: String(Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0'),
          minutos: String(Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0'),
          segundos: String(Math.floor((distancia % (1000 * 60)) / 1000)).padStart(2, '0')
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {loading && (
        <div className="splash-screen">
          <img src="/logo.jpg" className="logo-splash" alt="PimPun Padel" />
        </div>
      )}

      <main className="main-app">
        <section className="hero-container">
          <video autoPlay muted loop playsInline className="video-background">
            <source src="/tu-video.mp4" type="video/mp4" />
          </video>
          
          <div className="hero-content-wrapper">
            <img src="/logo.jpg" className="logo-main" alt="PimPun Padel" />
            <h1 className="title">ANDONI'S BIRTHDAY</h1>
            <p className="subtitle">THE PÁDEL PARTY EXPERIENCE</p>
            
            <div className="countdown">
              <div className="time-box"><span>{timeLeft.dias}</span><label>DÍAS</label></div>
              <div className="time-box"><span>{timeLeft.horas}</span><label>HORAS</label></div>
              <div className="time-box"><span>{timeLeft.minutos}</span><label>MIN</label></div>
              <div className="time-box"><span>{timeLeft.segundos}</span><label>SEG</label></div>
            </div>

            {!showForm && (
              <button className="btn-rsvp" onClick={handleConfirmarClick}>Confirmar Asistencia</button>
            )}
          </div>
        </section>

        {showForm && !enviado && (
          <section className="form-section" ref={formularioRef}>
            <div className="form-container">
              <h2 className="form-title">REGISTRO DE INVITADOS</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>NOMBRE COMPLETO</label>
                  <input type="text" required placeholder="Tu nombre" 
                    onChange={(e) => setFormData({...formData, nombre: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>CORREO ELECTRÓNICO</label>
                  <input type="email" required placeholder="email@ejemplo.com"
                    onChange={(e) => setFormData({...formData, email: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>TELÉFONO</label>
                  <input type="tel" required placeholder="+34 000 000 000"
                    onChange={(e) => setFormData({...formData, telefono: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>¿VAS A JUGAR?</label>
                  <select required onChange={(e) => setFormData({...formData, juega: e.target.value})}>
                    <option value="">Selecciona...</option>
                    <option value="si">Sí, juego</option>
                    <option value="no">No, solo animo</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>TU NIVEL</label>
                  <select onChange={(e) => setFormData({...formData, nivel: e.target.value})}>
                    <option value="ninguno">No juego</option>
                    <option value="principiante">Principiante</option>
                    <option value="intermedio">Intermedio</option>
                    <option value="avanzado">Avanzado</option>
                  </select>
                </div>
                <button type="submit" className="btn-enviar">ENVIAR REGISTRO</button>
                <p className="btn-back" onClick={() => setShowForm(false)}>VOLVER</p>
              </form>
            </div>
          </section>
        )}

        {enviado && (
          <section className="form-section">
            <div className="form-container" style={{textAlign: 'center'}}>
              <h2 className="form-title">¡GRACIAS!</h2>
              <p>Tu asistencia ha sido confirmada. ¡Nos vemos pronto!</p>
            </div>
          </section>
        )}

       <section className="gallery-wrapper">
          <h2 className="gallery-title">MOMENTOS PIMPUN</h2>
          <p style={{color: '#c0c0c0', marginBottom: '20px'}}>Comparte tus fotos del torneo en nuestra carpeta compartida</p>
          <a 
          href="https://drive.google.com/drive/folders/1sRmmhwrISYjFHoOqA0-dfwlJlMLdjRSQ?usp=sharing" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn-drive"
          >
          SUBIR FOTOS A LA GALERÍA
          </a>
        </section>
        
        <footer className="footer-site">
          EST. 2026 • PIMPUN PÁDEL
        </footer>
      </main>
    </>
  )
}

export default App; 