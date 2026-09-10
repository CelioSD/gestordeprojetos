import { useContext, useState, type FormEvent } from "react";
import { ProjectContext } from "../context/ProjectContext";
import { Status } from "../interfaces/TaskInterface";

export  function TaskEditForm({ projetoID, tarefaID, tituloInicial, descricaoInicial, dataInicial, status, aoSalvar }: { projetoID: number; tarefaID: number; tituloInicial: string; descricaoInicial: string; dataInicial: Date; status: Status; aoSalvar: () => void }) {
    const [titulo, setTitulo] = useState(tituloInicial);
    const [descricao, setDescricao] = useState(descricaoInicial);
    const [data, setData] = useState(new Date(dataInicial).toISOString().split("T")[0]);
    const [statusTarefa, setStatusTarefa] = useState(status);

    const { editarTarefa } = useContext(ProjectContext);

    
    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        editarTarefa(projetoID, tarefaID, titulo, descricao, new Date(data), statusTarefa);
        aoSalvar();
    };
    
    
    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                placeholder="Título da tarefa"
            />
            <textarea
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                placeholder="Descrição da tarefa"
            />
            <input
                type="date"
                value={data}
                onChange={(e) => setData(e.target.value)}
            />
            <select
                value={statusTarefa}
                onChange={(e) => setStatusTarefa(e.target.value as Status)}
            >
                <option value="pendente">Pendente</option>
                <option value="em progresso">Em Progresso</option>
                <option value="concluída">Concluída</option>
            </select>
            <button type="submit">Salvar</button>
        </form>
    );
}
export default TaskEditForm;