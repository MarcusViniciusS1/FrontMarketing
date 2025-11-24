// Substitui a página Home.tsx

function Dashboard(){
    return (
        <div className="container-fluid">
            <h1 className="mb-4">Dashboard de Gerenciamento de Marketing</h1>
            <p className="lead text-muted">Visão geral e métricas importantes para suas múltiplas empresas.</p>

            {/* Cards de Métricas */}
            <div className="row g-4 mt-3">
                <div className="col-md-4">
                    <div className="card text-white bg-primary shadow-sm h-100">
                        <div className="card-body">
                            <h5 className="card-title"><i className="bi bi-building me-2"></i> Total de Empresas</h5>
                            <p className="card-text fs-2">15</p>
                            <p className="card-text">Clientes Ativos</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card text-white bg-success shadow-sm h-100">
                        <div className="card-body">
                            <h5 className="card-title"><i className="bi bi-megaphone me-2"></i> Campanhas Ativas</h5>
                            <p className="card-text fs-2">42</p>
                            <p className="card-text">Rodando neste mês</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card text-dark bg-warning shadow-sm h-100">
                        <div className="card-body">
                            <h5 className="card-title"><i className="bi bi-people me-2"></i> Usuários Registrados</h5>
                            <p className="card-text fs-2">87</p>
                            <p className="card-text">Acessos totais</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Gráficos e Tabelas (Placeholder) */}
            <div className="row g-4 mt-4">
                <div className="col-lg-6">
                    <div className="card shadow h-100">
                        <div className="card-body">
                            <h5 className="card-title">Desempenho de Campanhas (Mês)</h5>
                            <div className="bg-light p-3 border rounded text-center" style={{ height: '300px' }}>
                                <p className="text-muted mt-5">Área para visualização de gráficos</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6">
                    <div className="card shadow h-100">
                        <div className="card-body">
                            <h5 className="card-title">Últimas Atividades</h5>
                            <ul className="list-group list-group-flush">
                                <li className="list-group-item">Campanha "Verão Azul" iniciada.</li>
                                <li className="list-group-item">Nova Empresa: Marketing Solutions Adicionada.</li>
                                <li className="list-group-item">Usuário 'joao.s' redefiniu senha.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
    );
}

export default Dashboard; 