
import { useState } from "react";
import { useProjects } from "../hooks/useProjects";
import ProjectEditForm from "./ProjectEditForm";
import TaskForm from "./TaskForm";
import { TaskEditForm } from "./TaskEditForm";
import "../App.css";

export function ProjectList() {
    const {
        projetos,
        carregando,
        erro,
        erroOperacao,
        removerProjeto,
        removerTarefa,
        marcarTarefaComoConcluida
    } = useProjects();

    const [projetoEmEdicao, setProjetoEmEdicao] = useState<number | null>(null);
    const [tarefaEmEdicao, setTarefaEmEdicao] = useState<number | null>(null);
    const [projetoParaAdicionarTarefa, setProjetoParaAdicionarTarefa] = useState<number | null>(null);

    if (carregando) {
        return <p>Carregando projetos...</p>;
    }

    if (erro) {
        return <p role="alert">{erro}</p>;
    }

    if (projetos.length === 0) {
        return <p>Ainda não há projetos. Adicione um novo projeto.</p>;
    }

    return (
        <div className="project-list">
            {erroOperacao && (
                <p role="alert" className="error">
                    {erroOperacao}
                </p>
            )}

            {projetos.map((projeto) => {
                const totalTarefas = projeto.tarefas.length;

                const tarefasConcluidas = projeto.tarefas.filter(
                    tarefa => tarefa.status === "concluída"
                ).length;

                const porcentagemConcluida = totalTarefas > 0
                    ? (tarefasConcluidas / totalTarefas) * 100
                    : 0;

                const adicionarTarefaAberto =
                    projetoParaAdicionarTarefa === projeto.id;

                return (
                    <section key={projeto.id} className="project-card">

                        <div className="project-header">
                            <div>
                                <h2>{projeto.nome}</h2>
                                <p>{projeto.descricao}</p>
                            </div>

                            <div className="project-actions">
                                <button
                                    type="button"
                                    onClick={() => removerProjeto(projeto.id)}
                                >
                                    Remover projeto
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setProjetoEmEdicao(
                                        projetoEmEdicao === projeto.id
                                            ? null
                                            : projeto.id
                                    )}
                                >
                                    {projetoEmEdicao === projeto.id
                                        ? "Cancelar edição"
                                        : "Editar projeto"}
                                </button>
                            </div>
                        </div>

                        {projetoEmEdicao === projeto.id && (
                            <ProjectEditForm
                                projeto={projeto}
                                aoSalvar={() => setProjetoEmEdicao(null)}
                            />
                        )}

                        <div className="project-progress">
                            <p>
                                Progresso: {Math.round(porcentagemConcluida)}%
                            </p>

                            <p>
                                Tarefas concluídas: {tarefasConcluidas} de {totalTarefas}
                            </p>
                        </div>

                        <div className="task-section">

                            <div className="task-section-header">
                                <h3>Tarefas</h3>

                                <button
                                    type="button"
                                    onClick={() => setProjetoParaAdicionarTarefa(
                                        adicionarTarefaAberto ? null : projeto.id
                                    )}
                                >
                                    {adicionarTarefaAberto
                                        ? "Cancelar"
                                        : "Adicionar tarefa"}
                                </button>
                            </div>

                            {adicionarTarefaAberto && (
                                <TaskForm projeto={projeto} />
                            )}

                            <div className="task-list">
                            <hr></hr>
                                {projeto.tarefas.map((tarefa) => (
                                    <div
                                        className={`task-card ${
                                            tarefa.status === "concluída"
                                                ? "task-concluida"
                                                : "task-pendente"
                                        }`}
                                        key={tarefa.id}
                                    >
                                        <h4>{tarefa.titulo}</h4>

                                        <p>{tarefa.descricao}</p>

                                        <p>
                                            Data: {new Date(tarefa.data).toLocaleDateString()}
                                        </p>

                                        <p>Status: {tarefa.status}</p>

                                        <div className="task-actions">
                                            <button
                                                type="button"
                                                onClick={() => removerTarefa(
                                                    projeto.id,
                                                    tarefa.id
                                                )}
                                            >
                                                Remover
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => setTarefaEmEdicao(
                                                    tarefaEmEdicao === tarefa.id
                                                        ? null
                                                        : tarefa.id
                                                )}
                                            >
                                                {tarefaEmEdicao === tarefa.id
                                                    ? "Cancelar edição"
                                                    : "Editar"}
                                            </button>

                                            {tarefa.status !== "concluída" && (
                                                <button
                                                    type="button"
                                                    onClick={() => marcarTarefaComoConcluida(
                                                        projeto.id,
                                                        tarefa.id
                                                    )}
                                                >
                                                    Concluir tarefa
                                                </button>
                                            )}
                                        </div>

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
                            </div>

                        </div>
                    </section>
                );
            })}
        </div>
    );
}

export default ProjectList;
