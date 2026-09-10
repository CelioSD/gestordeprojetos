import {Task} from './task';

export class Project {
    nome: string;
    descricao: string;
    tarefas: Task[];
    id: number;
    constructor(nome:string, descricao:string, tarefas:Task[], id:number){
        this.nome = nome;
        this.descricao = descricao;
        this.tarefas= tarefas;
        this.id = id;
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