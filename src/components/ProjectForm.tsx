import {useContext, useState, type FormEvent} from "react";
import { ProjectContext } from "../context/ProjectContext";

// import styles from './ProjectForm.module.css';






function ProjectForm(){
    const {adicionarProjeto} = useContext(ProjectContext);
    const [nome, setNome] = useState('');
    const [descricao, setDescricao] = useState(''); 
    const [erro, setErro] = useState('');

    function handleSubmit(e: FormEvent){
        e.preventDefault();
        if(!nome.trim()){
            setErro('O nome do projeto é obrigatório');
            return;
        }
        if(!descricao.trim()){
            setErro('A descrição do projeto é obrigatória');
            return;
        }
        const novoProjeto = {
            id: Date.now(),
            nome,
            descricao,
            tarefas: []
        };
        adicionarProjeto(novoProjeto);  
        setNome('');
        setDescricao('');
        setErro('');
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="nome">Nome do projeto:</label>
            <input id="nome" type="text" value={nome} onChange={(e) => setNome(e.target.value)} />

            <label htmlFor="descricao">Descrição do projeto:</label>
            <textarea id="descricao" value={descricao} onChange={(e) => setDescricao(e.target.value)}/>
            {erro && <p style={{ color: 'red' }}>{erro}</p>}

            <button type="submit">
                Adicionar projeto
            </button>
        </form>
    )

}

export default ProjectForm;

