import { useState } from "react";
import { useProjects } from "../hooks/useProjects";
import ProjectEditForm from "./ProjectEditForm";
import TaskForm from "./TaskForm";
import { TaskEditForm } from "./TaskEditForm";
import "../App.css";


export function ProjectList(){
    const {projetos, removerProjeto, removerTarefa, marcarTarefaComoConcluida} = useProjects();

    const[projetoEmEdicao, setProjetoEmEdicao] = useState<number | null>(null);


    const [tarefaEmEdicao, setTarefaEmEdicao] = useState<number | null>(null);

    

    return (<div>
        
        {projetos.map((projeto) => {
            const totalTarefas = projeto.tarefas.length;
            const tarefasConcluidas = projeto.tarefas.filter(tarefa => tarefa.status === "concluída").length;
            const porcentagemConcluida = totalTarefas > 0 ? (tarefasConcluidas / totalTarefas) * 100 : 0;
            return (
                <div key={projeto.id} className="project-card">
                    <h1>{projeto.nome}</h1>
                    <p>{projeto.descricao}</p>
                    <p>Progresso: {Math.round(porcentagemConcluida)}%</p>
                    <p>Tarefas concluídas: {tarefasConcluidas} de {totalTarefas}</p>
                    <button onClick={() => removerProjeto(projeto.id)}>
                        Remove
                </button>
                <button onClick={() => setProjetoEmEdicao(projeto.id)}>
                    Editar
                </button>
                {projeto.id === projetoEmEdicao && (
                    <ProjectEditForm
                    projeto={projeto}
                    aoSalvar={() => setProjetoEmEdicao(null)}
                    />
                )}
                {projeto.tarefas.map((tarefa) => (
                    <div className={`task-card ${tarefa.status === "concluída" ? "task-concluida" : "task-pendente"}`}  key={tarefa.id}>
                        <h2>{tarefa.titulo}</h2>
                        <p>{tarefa.descricao}</p>
                        <p>Data: {new Date(tarefa.data).toLocaleDateString()}</p>
                        <p>Status: {tarefa.status}</p>

                        <button onClick={() => removerTarefa(projeto.id, tarefa.id)}>
                            Remover Tarefa
                        </button>


                        <button onClick={() => setTarefaEmEdicao(tarefa.id === tarefaEmEdicao ? null : tarefa.id)}>
                            Editar Tarefa
                        </button>

                        <button onClick={() => marcarTarefaComoConcluida(projeto.id, tarefa.id)}>
                            Marcar como Concluída
                        </button>


                        {tarefa.id === tarefaEmEdicao && (
                            <TaskEditForm 
                                projetoID={projeto.id}
                                tarefaID={tarefa.id}
                                tituloInicial={tarefa.titulo}
                                descricaoInicial={tarefa.descricao}
                                dataInicial={tarefa.data}
                                status={tarefa.status}
                                aoSalvar={() => setTarefaEmEdicao(null)}
                            />
                        )}

                    

                    </div>
                ))}

                <TaskForm projeto={projeto} />
            </div>
        )})}
    </div>)
}
      

export default ProjectList;


