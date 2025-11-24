import { useEffect, useState } from "react";
import { buscarTodosUsuarios, type Usuario } from "../../services/usuarioService";




function UsuariosLista() { // Renomeado o componente de função para UsuariosLista

    const [usuarios, setUsuarios] = useState<Usuario[]>([]);


    useEffect(() => {

        const carregarUsuarios = async () => {
            const usuarios = await buscarTodosUsuarios();
            setUsuarios(usuarios);
        };

        carregarUsuarios();

    }, []);



    return (
        <div className="container-fluid mt-4">
            <h2 className="mt-4"> Gerenciamento de Usuários do Sistema</h2> {/* Título atualizado */}
            <p className="lead text-muted">Lista de todos os usuários registrados com acesso ao painel de gerenciamento.</p>
            <table className="table table-striped table-hover mt-3 shadow-sm">
                <thead className="table-dark">
                    <tr>
                        <td>ID</td>
                        <td>Nome</td>
                        <td>CPF</td>
                        <td>Email</td>
                    </tr>
                </thead>
                <tbody>
                    {usuarios.map((usuario) => (
                        <tr key={usuario.id}>
                            <td>{usuario.id}</td>
                            <td>{usuario.nome}</td>
                            <td>{usuario.CPF}</td>
                            <td>{usuario.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {usuarios.length === 0 && <p className="text-center text-muted">Nenhum usuário encontrado.</p>}
        </div>
    )


}

export default UsuariosLista;