import { Route, Routes } from "react-router-dom";
// import Home from "./paginas/home"; // Removido
import LayoutAdmin from "./componentes/LayoutAdmin";
import Login from "./paginas/login";
import UsuariosLista from "./paginas/usuario"; // Novo nome, mesmo arquivo
import LayoutLogin from "./componentes/LayoutLogin";
import Cadastrese from "./paginas/cadastrese";

// NOVAS PÁGINAS (Substituir pelos seus componentes reais)
import Dashboard from "./paginas/dashboard"; 

function Empresas() { return (<div className="container-fluid mt-4"><h2>Gerenciamento de Empresas</h2><p>Esta é a página para gerenciar suas empresas clientes.</p></div>); }
function Campanhas() { return (<div className="container-fluid mt-4"><h2>Gerenciamento de Campanhas</h2><p>Esta é a página para criar e monitorar campanhas de marketing.</p></div>); }
function Configuracoes() { return (<div className="container-fluid mt-4"><h2>Configurações do Sistema</h2><p>Esta é a página para configurações gerais.</p></div>); }


function AppRoutes() {
    return (
        <Routes>
            {/* Rotas de Autenticação */}
            <Route path="/auth" element={<LayoutLogin />}>
                <Route path="login" element={<Login />} />
                <Route path="cadastro" element={<Cadastrese />} />
            </Route>

            {/* Rotas Administrativas com Novo Layout */}
            <Route element={<LayoutAdmin />}>
                <Route path="/" element={<Dashboard />} /> {/* Dashboard como Home principal */}
                
                {/* Rotas de Gerenciamento */}
                <Route path="/empresas" element={<Empresas />} />
                <Route path="/campanhas" element={<Campanhas />} />
                <Route path="/usuarios" element={<UsuariosLista />} /> 

                {/* Outras Rotas */}
                <Route path="/configuracoes" element={<Configuracoes />} />
                
            </Route>
        </Routes>
    );
}


export default AppRoutes;