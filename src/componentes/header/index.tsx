import { Link } from "react-router-dom";

interface HeaderProps {
    toggleSidebar: () => void;
    isSidebarOpen: boolean;
}

function Header({ toggleSidebar, isSidebarOpen }: HeaderProps){
    return(
        <header className="bg-dark text-white shadow-lg fixed-top" style={{ height: '60px', zIndex: 1030 }}>
            <nav className="container-fluid d-flex align-items-center h-100 px-4">
                <button 
                    className="btn btn-outline-light me-3 border-0" 
                    onClick={toggleSidebar} 
                    aria-expanded={isSidebarOpen}
                    aria-controls="sidebar-menu"
                    title="Menu"
                >
                    {/* Placeholder para ícone de menu/fechar - Requer Bootstrap Icons no index.html */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi" viewBox="0 0 16 16">
                        <path fillRule="evenodd" d={isSidebarOpen ? "M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z" : "M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5z"}/>
                    </svg>
                </button>
                <Link to="/" className="text-white text-decoration-none h5 mb-0 me-auto">
                    Marketing Manager
                </Link>
                {/* Adicionar menu do usuário aqui, se necessário */}
            </nav>
        </header>
    );
}

export default Header;