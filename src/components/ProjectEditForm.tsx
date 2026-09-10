import {useContext, useState, type FormEvent} from "react";
import { ProjectContext } from "../context/ProjectContext";
import { ProjectInterface } from "../interfaces/ProjetoInterface";

function ProjectEditForm({projeto, aoSalvar}:{projeto:ProjectInterface, aoSalvar: () => void}){
    const[nome, setNome] = useState(projeto.nome);
    const[descricao, setDescricao] = useState(projeto.descricao);
    

    const {editarProjeto} = useContext(ProjectContext);
    
    function handleSubmit(e: FormEvent){
        e.preventDefault();
        editarProjeto(projeto.id, nome, descricao)
        aoSalvar();
    }

    return (
        <form onSubmit={handleSubmit}>
            <label>Nome do projeto:</label>
            <input type="text" value={nome} onChange={(e)=>setNome(e.target.value)}/>
            <label>Descrição do prjeto</label>
            <textarea value={descricao} onChange={(e)=>setDescricao(e.target.value)}/>

            <button type="submit">
                Guardar Edição
            </button>

        </form>
    )
}

export default ProjectEditForm;



