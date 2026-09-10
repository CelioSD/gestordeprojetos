export type Status= "pendente"|"em progresso"| "concluída";

export interface TaskInterface{
    id: number;
    titulo: string;
    descricao: string;
    data: Date;
    status: Status;
}