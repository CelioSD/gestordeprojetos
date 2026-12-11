
import { useContext, useState, type FormEvent } from "react";
import { ProjectContext } from "../context/ProjectContext";
import { ProjectInterface } from "../interfaces/ProjetoInterface";
import { Task } from "../classes/task";
import { Status } from "../interfaces/TaskInterface";

function TaskForm({ projeto }: { projeto: ProjectInterface }) {
    const [titulo, setTitulo] = useState("");
    const [descricao, setDescricao] = useState("");
    const [data, setData] = useState("");
    const [status, setStatus] = useState<Status>("pendente");
    const [erro, setErro] = useState("");
    const [aGuardar, setAGuardar] = useState(false);

    const { adicionarTarefa } = useContext(ProjectContext);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const tituloValidado = titulo.trim();
        const descricaoValidada = descricao.trim();

        if (!tituloValidado || !descricaoValidada || !data) {
            setErro("Preencha todos os campos obrigatórios.");
            return;
        }

        const dataValidada = new Date(`${data}T00:00:00`);

        if (Number.isNaN(dataValidada.getTime())) {
            setErro("Introduza uma data válida.");
            return;
        }

        const novaTarefa = new Task(
            tituloValidado,
            descricaoValidada,
            dataValidada,
            status,
            Date.now()
        );

        setErro("");
        setAGuardar(true);

        try {
            const sucesso = await adicionarTarefa(projeto.id, novaTarefa);

            if (sucesso) {
                setTitulo("");
                setDescricao("");
                setData("");
                setStatus("pendente");
            } else {
                setErro("Não foi possível adicionar a tarefa. Tente novamente.");
            }
        } finally {
            setAGuardar(false);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h3>Adicionar tarefa</h3>

            <label htmlFor="titulo">Título da tarefa:</label>
            <input
                id="titulo"
                type="text"
                value={titulo}
                onChange={(e) => {
                    setTitulo(e.target.value);
                    setErro("");
                }}
                required
            />

            <label htmlFor="descricao">Descrição da tarefa:</label>
            <textarea
                id="descricao"
                value={descricao}
                onChange={(e) => {
                    setDescricao(e.target.value);
                    setErro("");
                }}
                required
            />

            <label htmlFor="data">Data da tarefa:</label>
            <input
                id="data"
                type="date"
                value={data}
                onChange={(e) => {
                    setData(e.target.value);
                    setErro("");
                }}
                required
            />

            <label htmlFor="status">Estado da tarefa:</label>
            <select
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value as Status)}
            >
                <option value="pendente">Pendente</option>
                <option value="em progresso">Em progresso</option>
                <option value="concluída">Concluída</option>
            </select>

            {erro && (
                <p role="alert" className="form-error">
                    {erro}
                </p>
            )}

            <button type="submit" disabled={aGuardar}>
                {aGuardar ? "A guardar..." : "Adicionar tarefa"}
            </button>
        </form>
    );
}

export default TaskForm;
