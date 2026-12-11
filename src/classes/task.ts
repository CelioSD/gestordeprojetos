
import { Entidade } from './Entidades';

export type Status = "pendente" | "em progresso" | "concluída";

export class Task extends Entidade {
    titulo: string;
    descricao: string;
    data: Date;
    status: Status;
    constructor(titulo: string, descricao: string, data: Date, status: Status, id:number){
        super(id);
        this.titulo = titulo;
        this.descricao = descricao;
        this.data = data;
        this.status = status;
    }
} 