import Headers from "../composants/Header/Headers.jsx";
import Menu from "../composants/Header/Menu.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Outlet } from 'react-router-dom';

function Home() {
  return (
    <>
      <Headers />
      <div className="container-fluid">
        <div className="row">
          {/* Menu à gauche */}
          <div className="col-sm-2 mb-3">
            <Menu />
          </div>

          {/* Contenu principal à droite */}
          <div className="col-sm-10">
            
                    <Outlet />     
          
          </div> {/* Fermeture correcte de la col-sm-10 */}
        </div>
      </div>
    </>
  );
}

export default Home;
