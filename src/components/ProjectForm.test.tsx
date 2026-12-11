import { fireEvent, render, screen } from "@testing-library/react";
import ProjectForm from "./ProjectForm";
import { ProjectContext } from "../context/ProjectContext";

test("deve adicionar um projeto", () => {
    const adicionarProjeto = jest.fn();

    const contextoFalso = {
        projetos: [],
        carregando: false,
        erro: null,
        erroOperacao: null,
        adicionarProjeto,
        editarProjeto: jest.fn(),
        removerProjeto: jest.fn(),
        adicionarTarefa: jest.fn(),
        removerTarefa: jest.fn(),
        editarTarefa: jest.fn(),
        marcarTarefaComoConcluida: jest.fn()
    };

    render(
        <ProjectContext.Provider value={contextoFalso}>
            <ProjectForm />
        </ProjectContext.Provider>
    );

    const inputDescricao = screen.getByLabelText(/descrição do projeto/i);
    const botao = screen.getByRole("button");


    fireEvent.change(inputDescricao, {
        target: { value: "Descrição Teste" }
    });

    fireEvent.click(botao);

    expect(adicionarProjeto).not.toHaveBeenCalledWith();
    expect(screen.getByText(/nome do projeto é obrigatório/i)).toBeInTheDocument();

    
});

