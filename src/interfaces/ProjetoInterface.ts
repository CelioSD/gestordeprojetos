import { TaskInterface } from "./TaskInterface";

export interface ProjectInterface{
    id: number;
    nome: string;
    descricao: string;
    tarefas: TaskInterface[];
}