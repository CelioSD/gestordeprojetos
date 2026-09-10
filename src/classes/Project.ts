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

    adicionarTarefa(tarefa:Task) {
        this.tarefas.push(tarefa)
    }

    editarTarefa(id:number, novoTitulo: string){
        const novaTarefa = this.tarefas.find((tf)=> tf.id === id)
        if(!novaTarefa){
            throw new Error ('Nenhuma tarefa encontrada');
        }else{

            novaTarefa.titulo = novoTitulo;
        }
    }

    removerTarefa(id:number){
        this.tarefas = this.tarefas.filter((tf)=> tf.id !== id)
       
    }

    editarProjeto(novoNome:string, novaDescricao: string){
        this.nome = novoNome;
        this.descricao = novaDescricao; 
    }

}