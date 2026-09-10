import { useContext, useState, type FormEvent } from "react";
import { ProjectContext } from "../context/ProjectContext";
import { ProjectInterface } from "../interfaces/ProjetoInterface";
import { Status } from "../interfaces/TaskInterface";

function TaskForm({ projeto }: { projeto: ProjectInterface }) {
    const [titulo, setTitulo] = useState("");
    const [descricao, setDescricao] = useState("");
    const [data, setData] = useState("");
    const [status, setStatus] = useState<Status>("pendente");
    const { adicionarTarefa } = useContext(ProjectContext);
    const [erro, setErro] = useState('');

    function validarCampos() {
        if (!titulo.trim()) {
            setErro('O título da tarefa é obrigatório');
            return false;
        }
        if (!descricao.trim()) {
            setErro('A descrição da tarefa é obrigatória');
            return false;
        }
        if (!data) {
            setErro('A data da tarefa é obrigatória');
            return false;
        }
        setErro('');
        return true;
    }

    function handleSubmit(event: FormEvent) {
        event.preventDefault();
        if (!validarCampos()) {
            return;
        }
        const novaTarefa = {
            id: Date.now(),
            titulo,
            descricao,
            data: new Date(data),
            status
        }
        adicionarTarefa(projeto.id, novaTarefa);
        setTitulo("");
        setDescricao("");
        setData("");
        setStatus("pendente");

    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="titulo">Título da tarefa:</label>
            <input id="titulo" type="text" value={titulo} onChange={(e) => setTitulo(e.target.value)}/>

            <label htmlFor="descricao">Descrição da tarefa:</label>
            <textarea id="descricao" value={descricao} onChange={(e) => setDescricao(e.target.value)}/>

            <label htmlFor="data">Data da tarefa:</label>
            <input id="data" type="date" value={data} onChange={(e) => setData(e.target.value)}
            />

            <label htmlFor="status">Status da tarefa:</label>
            <select id="status" value={status} onChange={(e) => setStatus(e.target.value as Status)}>
                <option value="pendente">Pendente</option>
                <option value="em progresso">Em Progresso</option>
                <option value="concluída">Concluída</option>
            </select>
            {erro && <p style={{ color: 'red' }}>{erro}</p>}
            <button type="submit">Adicionar Tarefa</button>
        </form>
    );
}


export default TaskForm;