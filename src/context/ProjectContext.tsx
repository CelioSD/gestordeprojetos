import { createContext, useState, ReactNode, useEffect } from "react";
import { ProjectInterface } from "../interfaces/ProjetoInterface";
import { Status, TaskInterface } from "../interfaces/TaskInterface";
import { error } from "console";
// import { Project } from "../classes/Project";

interface ProjectContextInterface{
    projetos: ProjectInterface[];
    adicionarProjeto: (projeto: ProjectInterface) => void;
    editarProjeto:(id:number, nome: string, descricao:string)=> void;
    removerProjeto:(id:number)=> void;
    adicionarTarefa:(projetoID: number, tarefa: TaskInterface)=> void;
    removerTarefa:(projetoID: number, tarefaID: number)=> void;
    editarTarefa:(projetoID: number, tarefaID: number, titulo: string, descricao: string, data: Date, status: Status)=> void;
    marcarTarefaComoConcluida: (
    projetoID: number, tarefaID: number
    ) => void;
}



export const ProjectContext = createContext<ProjectContextInterface>({
    projetos: [],
    adicionarProjeto: () => {},
    editarProjeto: () => {},
    removerProjeto: () => {},
    adicionarTarefa: () => {},
    removerTarefa: () => {},
    editarTarefa: () => {},
    marcarTarefaComoConcluida: () => {}
})
export function ProjectProvider({children}:{children: ReactNode}){
    const [projetos, setProjetos] = useState<ProjectInterface[]>([]);

    useEffect(() => {
        fetch('http://localhost:3001/projetos')
            .then(response => response.json())
            .then(data => setProjetos(data))
            .catch(error => console.error('Erro ao buscar projetos:', error));
    }, []);

function adicionarProjeto(projeto: ProjectInterface) {
    console.log("adicionarProjeto foi chamada", projeto);

    fetch("http://localhost:3001/projetos", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(projeto)
    })
    .then(response => {
        return response.json();
    })
    .then(data => {
        setProjetos([...projetos, data]);
    })
    .catch(error => {
        console.error("Erro no POST:", error);
    });
    }

function editarProjeto(id: number, nome: string, descricao: string) {
        fetch(`http://localhost:3001/projetos/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nome,
                descricao
            })
        })
        .then(response => {if(response.ok){return response.json();}else{throw new Error("Erro ao editar projeto");}})
        .then(projetoAtualizado => {
            const novosProjetos = projetos.map(projeto => {
                if (projeto.id === id) {
                    return projetoAtualizado;
                }
                return projeto;
            })
            setProjetos(novosProjetos);
        })
        .catch(error => {
            console.error("Erro ao editar projeto:", error);
        });
}

    function removerProjeto(id:number){
        fetch(`http://localhost:3001/projetos/${id}`, {
            method: "DELETE"
        })
        .then(response => {
            if(response.ok){
                const novosProjetos = projetos.filter(projeto => projeto.id !== id);
                setProjetos(novosProjetos);
            }else{
                console.error("Erro ao deletar o projeto");
            }
        })
        .catch(error => {
            console.error("Erro ao remover projeto:", error);
        });
    }

    function adicionarTarefa(projetoID: number, tarefa: TaskInterface){
        const projeto = projetos.find(projeto => projeto.id === projetoID);
        if (!projeto) {
            console.error("Projeto não encontrado");
            return;
        }
        const projectoAtualizado = {...projeto, tarefas: [...projeto.tarefas, tarefa]};
        fetch(`http://localhost:3001/projetos/${projetoID}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ tarefas: projectoAtualizado.tarefas })
        })
        .then(response => {
            if(response.ok){
                return response.json();
            }else{
                throw new Error("Erro ao adicionar tarefa");
            }
        })
        .then(projetoAtualizado => {
            const novosProjetos = projetos.map(projeto => {
                if(projeto.id === projetoID){
                    return projetoAtualizado;
                }
                return projeto;
            })
            setProjetos(novosProjetos);
        })
        .catch(error => {
            console.error("Erro ao adicionar tarefa:", error);
        });
    }


function removerTarefa(projetoID: number, tarefaID: number) {
    const projeto = projetos.find(projeto => projeto.id === projetoID);

    if (!projeto) {
        console.error("Projeto não encontrado");
        return;
    }

    const projetoAtualizado = {
        ...projeto,
        tarefas: projeto.tarefas.filter(
            tarefa => tarefa.id !== tarefaID
        )
    };

    fetch(`http://localhost:3001/projetos/${projetoID}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            tarefas: projetoAtualizado.tarefas
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Erro ao remover tarefa");
        }

        return response.json();
    })
    .then(projetoAtualizadoDaAPI => {
        const novosProjetos = projetos.map(projeto =>
            projeto.id === projetoID
                ? projetoAtualizadoDaAPI
                : projeto
        );

        setProjetos(novosProjetos);
    })
    .catch(error => {
        console.error("Erro ao remover tarefa:", error);
    });
}

function editarTarefa(projetoID: number, tarefaID: number, titulo: string, descricao: string, data: Date, status: Status){

        const projeto = projetos.find(projeto => projeto.id === projetoID);
        if (!projeto) {
            console.error("Projeto não encontrado");
            return;
        }

        fetch(`http://localhost:3001/projetos/${projetoID}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                tarefas: projeto.tarefas.map(tarefa => {
                    if(tarefa.id === tarefaID){
                        return{
                            ...tarefa,
                            titulo,
                            descricao,
                            data,   
                            status
                    
                        };
                    }
                    return tarefa
                })
            })
        })
        .then(response => {
            if (!response.ok) {
                throw new Error("Erro ao editar tarefa");
            }
            return response.json();
        })
        .then(projetoAtualizadoDaAPI => {
            const novosProjetos = projetos.map(projeto =>
                projeto.id === projetoID
                    ? projetoAtualizadoDaAPI
                    : projeto
            );
            setProjetos(novosProjetos);
        })
        .catch(error => {
            console.error("Erro ao editar tarefa:", error);
        });
    }

    
    function marcarTarefaComoConcluida(projetoID: number, tarefaID: number){
        const projeto = projetos.find(projeto => projeto.id === projetoID);
        if (!projeto) {
            console.error("Projeto não encontrado");
            return;
        }
        fetch(`http://localhost:3001/projetos/${projetoID}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                tarefas: projeto.tarefas.map(tarefa => {
                    if(tarefa.id === tarefaID){
                        return{
                            ...tarefa,
                            status: "concluída"
                        };
                    }
                    return tarefa
                })
            })
        })
        .then(response => {
            if (!response.ok) {
                throw new Error("Erro ao marcar tarefa como concluída");
            }
            return response.json();
        })
        .then(projetoAtualizadoDaAPI => {
            const novosProjetos = projetos.map(projeto =>
                projeto.id === projetoID
                    ? projetoAtualizadoDaAPI
                    : projeto
            );
            setProjetos(novosProjetos);
        })
        .catch(error => {
            console.error("Erro ao marcar tarefa como concluída:", error);
        });
    }

    

    return <ProjectContext.Provider value={{
        projetos,
        adicionarProjeto,
        editarProjeto,
        removerProjeto,
        adicionarTarefa,
        removerTarefa,
        editarTarefa,
        marcarTarefaComoConcluida
        
    }}>
        {children}
    </ProjectContext.Provider>
}





