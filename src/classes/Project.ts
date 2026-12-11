import {Task} from './task';
import { Entidade } from './Entidades';


export class Project extends Entidade {
    nome: string;
    descricao: string;
    tarefas: Task[];
    constructor(nome:string, descricao:string, tarefas:Task[], id:number){
        super(id);
        this.nome = nome;
        this.descricao = descricao;
        this.tarefas= tarefas;
    }

    adicionarTarefa(tarefa: Task) {
        this.tarefas = [...this.tarefas, tarefa];
    }

    editarTarefa(
        id: number,
        dados: Partial<Pick<Task, "titulo" | "descricao" | "data" | "status">>
    ) {
        const tarefa = this.tarefas.find((tf) => tf.id === id);

        if (!tarefa) {
            throw new Error("Nenhuma tarefa encontrada");
        }

        Object.assign(tarefa, dados);
    }

    removerTarefa(id:number){
        this.tarefas = this.tarefas.filter((tf)=> tf.id !== id)
       
    }

    editarProjeto(novoNome:string, novaDescricao: string){
        this.nome = novoNome;
        this.descricao = novaDescricao; 
    }

}