import { fireEvent, render, screen } from "@testing-library/react";
import TaskForm from "./TaskForm";
import { ProjectContext } from "../context/ProjectContext";

test("deve adicionar uma tarefa válida", () => {
    const adicionarTarefa = jest.fn();

    const contextoFalso = {
        projetos: [],
        adicionarProjeto: jest.fn(),
        editarProjeto: jest.fn(),
        removerProjeto: jest.fn(),
        adicionarTarefa,
        removerTarefa: jest.fn(),
        editarTarefa: jest.fn(),
        marcarTarefaComoConcluida: jest.fn()
    };

    const projetoFalso = {
        id: 1,
        nome: "Projeto Teste",
        descricao: "Descrição",
        tarefas: []
    };

    render(
        <ProjectContext.Provider value={contextoFalso}>
            <TaskForm projeto={projetoFalso} />
        </ProjectContext.Provider>
    );

    fireEvent.change(
        screen.getByLabelText(/título da tarefa/i),
        {
            target: { value: "Tarefa Teste" }
        }
    );

    fireEvent.change(
        screen.getByLabelText(/descrição da tarefa/i),
        {
            target: { value: "Descrição da tarefa" }
        }
    );

    fireEvent.change(
        screen.getByLabelText(/data da tarefa/i),
        {
            target: { value: "2026-09-10" }
        }
    );
    fireEvent.click(
    screen.getByRole("button", {
        name: /adicionar tarefa/i
    })
    );


    expect(adicionarTarefa).toHaveBeenCalledWith(
        1,
        expect.objectContaining({
            titulo: "Tarefa Teste",
            descricao: "Descrição da tarefa",
            status: "pendente"
        })
    );
});