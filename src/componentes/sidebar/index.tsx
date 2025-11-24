import { Link } from "react-router-dom";

interface SidebarProps {
  isOpen: boolean;
  width: string;
  headerHeight: string;
}

// Logo placeholder (usando um SVG genérico como base64, conforme solicitado)
const logoPlaceholder = ""

function Sidebar({ isOpen, width, headerHeight }: SidebarProps) {
  return (
    <div 
      id="sidebar-menu"
      className="bg-dark text-white flex-shrink-0"
      style={{
        width: width, 
        height: `calc(100vh - ${headerHeight})`, // Altura da tela menos o header
        position: 'fixed', // Fixo na lateral
        top: headerHeight, // Abaixo do header
        left: isOpen ? '0' : `-${width}`, // Transição para aparecer/sumir
        overflowY: 'auto',
        zIndex: 1020,
        transition: 'left 0.3s'
      }}
    >
      <div className="p-3">
        
        {/* Logo no Meio do Sidebar (Placeholder) */}
        <div className="text-center my-4">
          <img
            src={logoPlaceholder}
            alt="Logo Marketing Manager"
            className="img-fluid rounded"
            style={{ maxHeight: "100px", maxWidth: "180px", backgroundColor: '#fff', padding: '10px', borderRadius: '5px' }}
          />
          <p className="small mt-2 text-info">Gerenciamento Multi-Empresas</p>
        </div>
        
        {/* Menu de Navegação Atualizado */}
        <ul className="nav flex-column mt-4">
          <li className="nav-item mb-1">
            <Link to="/" className="nav-link text-white d-flex align-items-center">
              <i className="bi bi-speedometer2 me-2"></i> {/* Ícone Bootstrap placeholder */}
              Dashboard
            </Link>
          </li>

          {/* Submenu de Gerenciamento */}
          <li className="nav-item mb-1">
            <a
              href="#submenu-gerenciamento"
              className="nav-link text-white d-flex align-items-center collapsed"
              data-bs-toggle="collapse"
              role="button"
              aria-expanded="false"
              aria-controls="submenu-gerenciamento"
            >
              <i className="bi bi-grid-fill me-2"></i>
              Gerenciamento
              <i className="bi bi-chevron-down ms-auto"></i>
            </a>
            <ul className="collapse list-unstyled ps-3" id="submenu-gerenciamento">
              <li className="mb-1">
                <Link to="/empresas" className="nav-link text-white small">
                  <i className="bi bi-building me-2"></i>
                  Empresas
                </Link>
              </li>
              <li className="mb-1">
                <Link to="/campanhas" className="nav-link text-white small">
                  <i className="bi bi-megaphone me-2"></i>
                  Campanhas
                </Link>
              </li>
              <li className="mb-1">
                <Link to="/usuarios" className="nav-link text-white small">
                  <i className="bi bi-people me-2"></i>
                  Usuários
                </Link>
              </li>
            </ul>
          </li>
          
          <li className="nav-item mb-1">
            <Link to="/configuracoes" className="nav-link text-white d-flex align-items-center">
              <i className="bi bi-gear me-2"></i>
              Configurações
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Sidebar;