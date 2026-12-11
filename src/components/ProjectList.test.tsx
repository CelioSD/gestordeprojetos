import { render, screen } from "@testing-library/react";
import { ProjectContext } from "../context/ProjectContext";
import { ProjectList } from "./ProjectList";

test("deve mostrar 50% de progresso quando metade das tarefas está concluída", () => {

   

    const projetoFalso2 = {
    id: 2,
    nome: "Projeto Teste 2",
    descricao: "Descrição Teste 2",
    tarefas: [
        {
            id: 1,
            titulo: "Tarefa 1",
            descricao: "Descrição",
            data: new Date(),
            status: "concluída" as const
        },
        {
            id: 2,
            titulo: "Tarefa 2",
            descricao: "Descrição",
            data: new Date(),
            status: "pendente" as const
        }
    ]
    };

    const contextoFalso = {
        projetos: [ projetoFalso2],
        carregando: false,
        erro: null,
        erroOperacao: null,
        adicionarProjeto: jest.fn(),
        editarProjeto: jest.fn(),
        removerProjeto: jest.fn(),
        adicionarTarefa: jest.fn(),
        removerTarefa: jest.fn(),
        editarTarefa: jest.fn(),
        marcarTarefaComoConcluida: jest.fn()
    };

    render(
        <ProjectContext.Provider value={contextoFalso}>
            <ProjectList />
        </ProjectContext.Provider>
    );

    expect(
        screen.getByText(/Progresso: 50%/i)
    ).toBeInTheDocument();
});