import { Outlet } from "react-router-dom";
import Footer from "../footer";
import Header from "../header";
import Sidebar from "../sidebar";
import { useState } from "react";

function LayoutAdmin(){
    // Estado para controlar a abertura/fechamento do sidebar
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    const sidebarWidth = '250px';
    const headerHeight = '60px';

    return(
        // Estrutura principal com full height (vh-100)
        <div className="d-flex flex-column vh-100">
            {/* Header fixo no topo, recebe a função de toggle */}
            <Header toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} /> 
            
            {/* Corpo do Layout (Sidebar e Conteúdo Principal) */}
            <div className="d-flex flex-grow-1 overflow-hidden" style={{ marginTop: headerHeight }}>
                
                {/* Sidebar fixo na lateral, com transição */}
                <Sidebar 
                    isOpen={isSidebarOpen} 
                    width={sidebarWidth} 
                    headerHeight={headerHeight}
                /> 

                {/* Área de Conteúdo Principal, se ajusta conforme o sidebar abre/fecha */}
                <main 
                    className={`flex-grow-1 p-4 overflow-auto bg-light`}
                    style={{ 
                        transition: 'margin-left 0.3s', 
                        marginLeft: isSidebarOpen ? sidebarWidth : '0', // Empurra o conteúdo
                        paddingTop: '2rem', // Garante espaço do topo do conteúdo após o push
                    }}
                >
                    <Outlet/>
                </main>
            </div>
            
            {/* Footer */}
            <Footer/>
        </div>
    );
}

export default LayoutAdmin;