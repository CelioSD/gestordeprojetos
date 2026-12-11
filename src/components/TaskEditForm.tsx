
import { useContext, useState, type FormEvent } from "react";
import { ProjectContext } from "../context/ProjectContext";
import { Status } from "../interfaces/TaskInterface";

export function TaskEditForm({
    projetoID,
    tarefaID,
    tituloInicial,
    descricaoInicial,
    dataInicial,
    status,
    aoSalvar
}: {
    projetoID: number;
    tarefaID: number;
    tituloInicial: string;
    descricaoInicial: string;
    dataInicial: Date;
    status: Status;
    aoSalvar: () => void;
}) {
    const dataObjeto = new Date(dataInicial);

    const dataFormatada = Number.isNaN(dataObjeto.getTime())
        ? ""
        : [
            dataObjeto.getFullYear(),
            String(dataObjeto.getMonth() + 1).padStart(2, "0"),
            String(dataObjeto.getDate()).padStart(2, "0")
        ].join("-");

    const [titulo, setTitulo] = useState(tituloInicial);
    const [descricao, setDescricao] = useState(descricaoInicial);
    const [data, setData] = useState(dataFormatada);
    const [statusTarefa, setStatusTarefa] = useState<Status>(status);
    const [erro, setErro] = useState("");

    const { editarTarefa } = useContext(ProjectContext);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const tituloValidado = titulo.trim();
        const descricaoValidada = descricao.trim();

        if (!tituloValidado || !descricaoValidada || !data) {
            setErro("Preencha todos os campos antes de guardar.");
            return;
        }

        const dataValidada = new Date(data);

        if (Number.isNaN(dataValidada.getTime())) {
            setErro("Introduza uma data válida.");
            return;
        }

        setErro("");

        const sucesso = await editarTarefa(
            projetoID,
            tarefaID,
            tituloValidado,
            descricaoValidada,
            dataValidada,
            statusTarefa
        );

        if (sucesso) {
            aoSalvar();
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h3>Editar tarefa</h3>

            <label htmlFor="titulo-tarefa">Título:</label>
            <input
                id="titulo-tarefa"
                type="text"
                value={titulo}
                onChange={(e) => {
                    setTitulo(e.target.value);
                    setErro("");
                }}
                placeholder="Título da tarefa"
                required
            />

            <label htmlFor="descricao-tarefa">Descrição:</label>
            <textarea
                id="descricao-tarefa"
                value={descricao}
                onChange={(e) => {
                    setDescricao(e.target.value);
                    setErro("");
                }}
                placeholder="Descrição da tarefa"
                required
            />

            <label htmlFor="data-tarefa">Data prevista:</label>
            <input
                id="data-tarefa"
                type="date"
                value={data}
                onChange={(e) => {
                    setData(e.target.value);
                    setErro("");
                }}
                required
            />

            <label htmlFor="status-tarefa">Estado:</label>
            <select
                id="status-tarefa"
                value={statusTarefa}
                onChange={(e) => setStatusTarefa(e.target.value as Status)}
                required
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

            <button type="submit">
                Guardar alterações
            </button>
        </form>
    );
}

export default TaskEditForm;
