import './App.css'
import { Router, Route, Switch, useLocation } from "wouter"
import Header from './components/header/Header'
import Footer from './components/footer/Footer'
import Home from './pages/home/Home'
import Juegos from './pages/juegos/Juegos'
import Catalogo from './pages/catalogo_mod/Catalogo'
import DetalleMod from './pages/detalle_mod/DetalleMod'
import Login from './pages/auth/Login'
import Registro from './pages/auth/Registro'
import SubirMod from './pages/subir_mod/SubirMod'
import MisMods from './pages/perfil/MisMods'
import Descargas from './pages/perfil/ModsDescargados'
import PanelJuegos from './pages/admin/PanelJuegos'
import PanelMods from './pages/admin/PanelMods'

function App() {
  const [location] = useLocation()
  const esAuth = location === "/login" || location === "/registro"
  return (
    <div className='App'>
      <Router>
        {!esAuth && <Header />}

        <Switch>
          <Route path="/" component={Home} />
          <Route path="/juegos" component={Juegos} />
          <Route path="/mods" component={Catalogo} />
          <Route path="/juegos/:id" component={Catalogo} />
          <Route path="/mods/:id" component={DetalleMod} />
          <Route path="/login" component={Login} />
          <Route path="/registro" component={Registro} />
          <Route path="/subir" component={SubirMod} />
          <Route path="/editar-mod/:id" component={SubirMod} />
          <Route path="/perfil" component={MisMods} />
          <Route path="/perfil/descargados" component={Descargas} />
          <Route path="/admin" component={PanelJuegos} />
          <Route path="/admin/mods" component={PanelMods} />

          <Route>
            <Home />
          </Route>

        </Switch>

        {!esAuth && <Footer />}
      </Router>
    </div>
  )
}

export default App
