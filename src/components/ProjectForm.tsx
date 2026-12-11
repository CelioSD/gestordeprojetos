
import { useContext, useState, type FormEvent } from "react";
import { ProjectContext } from "../context/ProjectContext";
import { Project } from "../classes/Project";
function ProjectForm() {
    const { adicionarProjeto } = useContext(ProjectContext);

    const [nome, setNome] = useState("");
    const [descricao, setDescricao] = useState("");
    const [erro, setErro] = useState("");
    const [aGuardar, setAGuardar] = useState(false);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const nomeValidado = nome.trim();
        const descricaoValidada = descricao.trim();

        if (!nomeValidado) {
            setErro("O nome do projeto é obrigatório.");
            return;
        }

        if (!descricaoValidada) {
            setErro("A descrição do projeto é obrigatória.");
            return;
        }

        const novoProjeto = new Project(
            nomeValidado, 
            descricaoValidada,
            [],
            Date.now(),
        );

        setErro("");
        setAGuardar(true);

        const sucesso = await adicionarProjeto(novoProjeto);

        if (sucesso) {
            setNome("");
            setDescricao("");
        } else {
            setErro("Não foi possível criar o projeto. Verifique a ligação ao servidor.");
        }

        setAGuardar(false);
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Criar projeto</h2>

            <label htmlFor="nome">Nome do projeto:</label>
            <input
                id="nome"
                type="text"
                value={nome}
                onChange={(e) => {
                    setNome(e.target.value);
                    setErro("");
                }}
                required
            />

            <label htmlFor="descricao">Descrição do projeto:</label>
            <textarea
                id="descricao"
                value={descricao}
                onChange={(e) => {
                    setDescricao(e.target.value);
                    setErro("");
                }}
                required
            />

            {erro && (
                <p role="alert" className="form-error">
                    {erro}
                </p>
            )}

            <button type="submit" disabled={aGuardar}>
                {aGuardar ? "A guardar..." : "Adicionar projeto"}
            </button>
        </form>
    );
}

export default ProjectForm;