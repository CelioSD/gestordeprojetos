
type Status = "pendente" | "em progresso" | "concluída";

export class Task {
    titulo: string;
    descricao: string;
    data: Date;
    status: Status;
    id:number;
    constructor(titulo: string, descricao: string, data: Date, status: Status, id:number){
        this.titulo = titulo;
        this.descricao = descricao;
        this.data = data;
        this.status = status;
        this.id = id;
    }
} 