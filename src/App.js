import React, { useState, Suspense } from "react";
import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Text } from '@react-three/drei'; // Nuevo import para texto 3D
import { STLLoader } from "three/examples/jsm/loaders/STLLoader";
// Importa el archivo CSS que crearás a continuación
import './App.css'; 

// ---------------------------------------------------------------- //
// 1. Componente del Modelo 3D (igual que el original)
// ---------------------------------------------------------------- //
function Model({ file }) {
  // Carga la geometría del archivo STL
  const geometry = useLoader(STLLoader, file);
  
  return (
    // Aplica la geometría y una rotación común para STL
    <mesh geometry={geometry} rotation={[-Math.PI / 2, 0, 0]} scale={0.5}>
      {/* Material simulando oro */}
      <meshPhongMaterial color="#ffd700" specular="#333333" shininess={100} />
    </mesh>
  );
}

// ---------------------------------------------------------------- //
// 2. Componentes de UI Ficticios (para simular el diseño)
// ---------------------------------------------------------------- //
const Navbar = () => (
  <header className="navbar">
    <div className="logo">Joyas</div>
    <nav className="nav-links">
      <span>JOYAS</span>
    
      {/* ... más enlaces ... */}
    </nav>
  </header>
);



const Breadcrumbs = () => (
  <div className="breadcrumbs">
    <span>Colecciones / Joyas / ... / ...</span>
  </div>
);

const GalleryThumbnails = ({ onUploadClick }) => (
  <div className="gallery">
    {/* Botón de carga STL simulado como miniatura */}
    <div className="thumbnail active" onClick={onUploadClick}>
      <p>Cargar STL</p>
      <small>Click aquí</small>
    </div>
    {/* Miniaturas de ejemplo */}
    <div className="thumbnail"></div>
    <div className="thumbnail"></div>
    <div className="thumbnail"></div>
  </div>
);

const ProductDetails = () => (
  <aside className="details">
    <h1>ANILLO prueba</h1>
    <p className="description">ANILLO PRUEBA</p>
    <p className="price">$88</p>
    
    <div className="options">
      <select className="select-size">
        <option>TAMAÑO</option>
      </select>
      <button className="find-size">ENCUENTRA TU TALLA</button>
    </div>

    <button className="add-to-cart">BOTON</button>
    
    <div className="info-block">
        <p>&#x260E; HACER UN PEDIDO POR TELÉFONO</p>
        <p>&#x1F4CD; VER DISPONIBILIDAD EN UNA JOYERÍA</p>
    </div>
  </aside>
);

// ---------------------------------------------------------------- //
// 3. Componente Principal App
// ---------------------------------------------------------------- //
export default function App() {
  const [file, setFile] = useState(null);

  const handleUpload = (e) => {
    const uploadedFile = e.target.files[0];
    if (uploadedFile) {
      // Crea una URL temporal para el loader de Three.js
      const url = URL.createObjectURL(uploadedFile);
      setFile(url);
    }
  };

  // Referencia oculta para el input de tipo 'file'
  const fileInputRef = React.useRef(null);
  
  // Función para simular el click del botón de "Cargar STL"
  const triggerFileInput = () => {
      fileInputRef.current.click();
  };


  return (
    <div className="page-container">
      {/* Input de archivo STL Oculto */}
      <input
        type="file"
        ref={fileInputRef}
        accept=".stl"
        onChange={handleUpload}
        style={{ display: "none" }} // Lo ocultamos
      />

      {/* Estructura de la Interfaz */}
      <Navbar />
      <Breadcrumbs />
      
      <main className="product-view">
        {/* Columna 1: Miniaturas */}
        <GalleryThumbnails onUploadClick={triggerFileInput} />

        {/* Columna 2: Visor 3D (Canvas) */}
        <div className="canvas-container">
          <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
            {/* Luces */}
            <ambientLight intensity={0.5} />
            <directionalLight position={[3, 3, 5]} intensity={1} />
            <directionalLight position={[-3, -3, -5]} intensity={0.5} />

            {/* Controles para mover el modelo */}
            <OrbitControls enablePan={false} enableZoom={true} />
            
            {/* Carga del Modelo STL con Suspense */}
            <Suspense fallback={null}>
              {file ? <Model file={file} /> : <WelcomeText />}
            </Suspense>
          </Canvas>
        </div>
        
        {/* Columna 3: Detalles del Producto */}
        <ProductDetails />
      </main>
    </div>
  );
}

// Texto de bienvenida si no hay archivo cargado
// Nuevo componente de Texto que NO genera el error
const WelcomeText = () => (
  <Text 
    position={[0, 0, 0]} // Posición en 3D
    fontSize={0.5}       // Tamaño del texto
    color="#aaaaaa"      // Color del texto
    anchorX="center"     // Centrar horizontalmente
    anchorY="middle"     // Centrar verticalmente
  >
    Carga un archivo STL
  </Text>
);