
import { useContext, useState, type FormEvent } from "react";
import { ProjectContext } from "../context/ProjectContext";
import { ProjectInterface } from "../interfaces/ProjetoInterface";

function ProjectEditForm({
    projeto,
    aoSalvar
}: {
    projeto: ProjectInterface;
    aoSalvar: () => void;
}) {
    const [nome, setNome] = useState(projeto.nome);
    const [descricao, setDescricao] = useState(projeto.descricao);
    const [erro, setErro] = useState("");

    const { editarProjeto } = useContext(ProjectContext);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const nomeValidado = nome.trim();
        const descricaoValidada = descricao.trim();

        if (!nomeValidado || !descricaoValidada) {
            setErro("Preencha todos os campos antes de guardar.");
            return;
        }

        setErro("");

        const sucesso = await editarProjeto(
            projeto.id,
            nomeValidado,
            descricaoValidada
        );
        if (sucesso) {
            aoSalvar();
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h3>Editar projeto</h3>

            <label htmlFor="nome-projeto">Nome do projeto:</label>
            <input
                id="nome-projeto"
                type="text"
                value={nome}
                onChange={(e) => {
                    setNome(e.target.value);
                    setErro("");
                }}
                required
            />

            <label htmlFor="descricao-projeto">Descrição do projeto:</label>
            <textarea
                id="descricao-projeto"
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

            <button type="submit">
                Guardar alterações
            </button>
        </form>
    );
}

export default ProjectEditForm;
