import './App.css';
import NavBar from './components/NavBar';
import ContainerInfo from './components/ContainerInfo'
import SobreMi from './components/SobreMi'
import Experiencia from './components/Experiencia'
import Tecnologias from './components/Tecnologias'
import Contacto from './components/Contacto'
import ProyectosMyWork from './components/ProyectoMyWork';

const App = () => {

  return (
    <div className="App">
      <NavBar />
      <ContainerInfo />
      <main>
        <SobreMi />
        <Experiencia />
        <div className="dark-zone">
          <ProyectosMyWork />
          <Tecnologias />
          <Contacto />
        </div>
      </main>
    </div>
  );
}

export default App;
