
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import TaskForm from "./TaskForm";
import { ProjectContext } from "../context/ProjectContext";

test("deve adicionar uma tarefa válida", async () => {
    const adicionarTarefa = jest.fn().mockResolvedValue(true);

    const contextoFalso = {
        projetos: [],
        carregando: false,
        erro: null,
        erroOperacao: null,
        adicionarProjeto: jest.fn().mockResolvedValue(true),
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
        { target: { value: "Tarefa Teste" } }
    );

    fireEvent.change(
        screen.getByLabelText(/descrição da tarefa/i),
        { target: { value: "Descrição da tarefa" } }
    );

    fireEvent.change(
        screen.getByLabelText(/data da tarefa/i),
        { target: { value: "2026-09-10" } }
    );

    fireEvent.click(
        screen.getByRole("button", {
            name: /adicionar tarefa/i
        })
    );

    await waitFor(() => {
        expect(adicionarTarefa).toHaveBeenCalledWith(
            1,
            expect.objectContaining({
                titulo: "Tarefa Teste",
                descricao: "Descrição da tarefa",
                status: "pendente"
            })
        );
    });

    await waitFor(() => {
        expect(
            screen.getByLabelText(/título da tarefa/i)
        ).toHaveValue("");
    });
});
