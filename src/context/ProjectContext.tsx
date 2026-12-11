import { createContext, useState, ReactNode, useEffect } from "react";
import { ProjectInterface } from "../interfaces/ProjetoInterface";
import { Status, TaskInterface } from "../interfaces/TaskInterface";
import { Project } from "../classes/Project";
import { Task } from "../classes/task";

interface ProjectContextInterface {
    projetos: ProjectInterface[];
    carregando: boolean;
    erro: string | null;
    erroOperacao: string | null;

    adicionarProjeto: (projeto: ProjectInterface) => Promise<boolean>;
    editarProjeto: (id: number, nome: string, descricao: string) => Promise<boolean>;
    removerProjeto: (id: number) => Promise<boolean>;

    adicionarTarefa: (projetoID: number, tarefa: TaskInterface) => Promise<boolean>;
    removerTarefa: (projetoID: number, tarefaID: number) => Promise<boolean>;

    editarTarefa: (
        projetoID: number,
        tarefaID: number,
        titulo: string,
        descricao: string,
        data: Date,
        status: Status
    ) => Promise<boolean>;

    marcarTarefaComoConcluida: (
        projetoID: number,
        tarefaID: number
    ) => Promise<boolean>;
}


export const ProjectContext = createContext<ProjectContextInterface>({
    projetos: [],
    carregando: true,
    erro: null,
    erroOperacao: null,
    adicionarProjeto: async ()=>false,
    editarProjeto: async ()=>false,
    removerProjeto: async () => false,
    adicionarTarefa: async ()=>false,
    removerTarefa:async () => false,
    editarTarefa: async() =>false,
    marcarTarefaComoConcluida: async() =>false
})

function converterTarefa(dados: TaskInterface): Task {
    return new Task(
        dados.titulo,
        dados.descricao,
        new Date(String(dados.data)),
        dados.status,
        dados.id    
    );
}

function converterProjeto(dados: ProjectInterface): Project {
    const tarefas = (dados.tarefas ?? []).map(converterTarefa);

    return new Project(
        dados.nome,
        dados.descricao,
        tarefas,
        dados.id
    );
}




export function ProjectProvider({children}:{children: ReactNode}){
    const [projetos, setProjetos] = useState<ProjectInterface[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);
    const [erroOperacao, setErroOperacao] = useState<string | null>(null);

    
    function registarErroOperacao(mensagem: string, error: unknown){
        console.error(mensagem, error);
        setErroOperacao(mensagem); 
    }


    useEffect(() => {
        async function buscarProjetos() {
            try {
                setCarregando(true);
                setErro(null);

                const response = await fetch(
                    'http://localhost:3001/projetos'
                );

                if (!response.ok) {
                    throw new Error('Não foi possível carregar os projetos.');
                }

                const data: ProjectInterface[] = await response.json();

                const projetosConvertidos = data.map(converterProjeto);

                setProjetos(projetosConvertidos);

            } catch (error) {
                setErro('Não foi possível carregar os projetos. Verifique a ligação ao servidor.');
                console.error('Erro ao buscar projetos:', error);

            } finally {
                setCarregando(false);
            }
        }

        buscarProjetos();
    }, []);




async function adicionarProjeto(projeto: ProjectInterface): Promise<boolean> {
    setErroOperacao(null);

    try {
        const response = await fetch("http://localhost:3001/projetos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(projeto)
        });

        if (!response.ok) {
            throw new Error("Falha ao criar projeto.");
        }

        const projetoCriado = await response.json();

        setProjetos(atuais => [...atuais, projetoCriado]);
        return true;

    } catch (error) {
        registarErroOperacao(
            "Não foi possível criar o projeto. Tente novamente.",
            error
        );
        return false;
    }
}

async function editarProjeto(
    id: number,
    nome: string,
    descricao: string
): Promise<boolean> {
    setErroOperacao(null);

    try {
        // Procurar o projeto atual
        const projetoExistente = projetos.find(
            projeto => projeto.id === id
        );

        if (!projetoExistente) {
            throw new Error("Projeto não encontrado.");
        }

        // Reconstruir uma instância da classe Project
        const projetoAtualizado = converterProjeto(projetoExistente);

        // Utilizar o método da classe
        projetoAtualizado.editarProjeto(nome, descricao);

        // Enviar os dados atualizados para a API
        const response = await fetch(`http://localhost:3001/projetos/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                nome: projetoAtualizado.nome,
                descricao: projetoAtualizado.descricao
            })
        });

        if (!response.ok) {
            throw new Error("Falha ao editar projeto.");
        }

        // Converter novamente a resposta da API
        const dados: ProjectInterface = await response.json();
        const projetoConvertido = converterProjeto(dados);

        setProjetos(atuais =>
            atuais.map(projeto =>
                projeto.id === id ? projetoConvertido : projeto
            )
        );

        return true;

    } catch (error) {
        registarErroOperacao(
            "Não foi possível editar o projeto.",
            error
        );

        return false;
    }
}

async function removerProjeto(id: number): Promise<boolean> {
    setErroOperacao(null);

    try {
        const response = await fetch(`http://localhost:3001/projetos/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Falha ao remover projeto.");
        }

        setProjetos(atuais =>
            atuais.filter(projeto => projeto.id !== id)
        );

        return true;

    } catch (error) {
        registarErroOperacao(
            "Não foi possível remover o projeto.",
            error
        );
        return false;
    }
}

async function adicionarTarefa(
        projetoID: number,
        tarefa: TaskInterface
    ): Promise<boolean> {
        try {
            const projeto = projetos.find(
                projeto => projeto.id === projetoID
            );

            if (!projeto) {
                throw new Error("Projeto não encontrado");
            }

            // Reconstruir uma instância da classe Project
            const projetoAtualizado = converterProjeto(projeto);

            // Utilizar o método da classe Project
            projetoAtualizado.adicionarTarefa(
                tarefa instanceof Task
                    ? tarefa
                    : converterTarefa(tarefa)
            );

            const response = await fetch(
                `http://localhost:3001/projetos/${projetoID}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        tarefas: projetoAtualizado.tarefas
                    })
                }
            );

            if (!response.ok) {
                throw new Error("Erro ao adicionar tarefa");
            }

            const dadosAtualizados: ProjectInterface =
                await response.json();

            const projetoConvertido = converterProjeto(dadosAtualizados);

            setProjetos(projetosAtuais =>
                projetosAtuais.map(projeto =>
                    projeto.id === projetoID
                        ? projetoConvertido
                        : projeto
                )
            );

            return true;

        } catch (error) {
            console.error("Erro ao adicionar tarefa:", error);
            return false;
        }
}

async function removerTarefa(
        projetoID: number,
        tarefaID: number
    ): Promise<boolean> {
        setErroOperacao(null);

        try {
            const projeto = projetos.find(p => p.id === projetoID);

            if (!projeto) {
                throw new Error("Projeto não encontrado.");
            }

            const response = await fetch(`http://localhost:3001/projetos/${projetoID}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    tarefas: projeto.tarefas.filter(t => t.id !== tarefaID)
                })
            });

            if (!response.ok) {
                throw new Error("Falha ao remover tarefa.");
            }

            const projetoAtualizado = await response.json();

            setProjetos(atuais =>
                atuais.map(p => p.id === projetoID ? projetoAtualizado : p)
            );

            return true;

        } catch (error) {
            registarErroOperacao(
                "Não foi possível remover a tarefa.",
                error
            );
            return false;
    }
}

async function editarTarefa(
    projetoID: number,
    tarefaID: number,
    titulo: string,
    descricao: string,
    data: Date,
    status: Status
): Promise<boolean> {
    try {
        const projeto = projetos.find(
            projeto => projeto.id === projetoID
        );

        if (!projeto) {
            throw new Error("Projeto não encontrado");
        }

        const projetoAtualizado = converterProjeto(projeto);

        // Utilizar o método da classe Project
        projetoAtualizado.editarTarefa(tarefaID, {
            titulo,
            descricao,
            data,
            status
        });

        const response = await fetch(
            `http://localhost:3001/projetos/${projetoID}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    tarefas: projetoAtualizado.tarefas
                })
            }
        );

        if (!response.ok) {
            throw new Error("Erro ao editar tarefa");
        }

        const dadosAtualizados: ProjectInterface =
            await response.json();

        const projetoConvertido = converterProjeto(dadosAtualizados);

        setProjetos(projetosAtuais =>
            projetosAtuais.map(projeto =>
                projeto.id === projetoID
                    ? projetoConvertido
                    : projeto
            )
        );

        return true;

    } catch (error) {
        console.error("Erro ao editar tarefa:", error);
        return false;
    }
}

async function marcarTarefaComoConcluida(
    projetoID: number,
    tarefaID: number
): Promise<boolean> {
    try {
        const projeto = projetos.find(
            projeto => projeto.id === projetoID
        );

        if (!projeto) {
            throw new Error("Projeto não encontrado");
        }

        const projetoAtualizado = converterProjeto(projeto);

        // Utilizar o método da classe Project
        projetoAtualizado.editarTarefa(tarefaID, {
            status: "concluída"
        });

        const response = await fetch(
            `http://localhost:3001/projetos/${projetoID}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    tarefas: projetoAtualizado.tarefas
                })
            }
        );

        if (!response.ok) {
            throw new Error("Erro ao concluir tarefa");
        }

        const dadosAtualizados: ProjectInterface =
            await response.json();

        const projetoConvertido = converterProjeto(dadosAtualizados);

        setProjetos(projetosAtuais =>
            projetosAtuais.map(projeto =>
                projeto.id === projetoID
                    ? projetoConvertido
                    : projeto
            )
        );

        return true;

    } catch (error) {
        console.error("Erro ao concluir tarefa:", error);
        return false;
    }
}



    

    return <ProjectContext.Provider value={{
        projetos,
        carregando,
        erro,
        erroOperacao,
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





