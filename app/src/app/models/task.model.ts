export interface Colaborador {
  id: string;
  nome: string;
  email: string;
  cargo: string;
  avatar?: string;
  ativo: boolean;
}

export interface Tarefa {
  id: string;
  titulo: string;
  descricao: string;
  colaboradorId: string;
  colaborador?: Colaborador;
  status: TaskStatus;
  prioridade: Prioridade;
  dataInicio: Date;
  dataPrevista: Date;
  dataConclusao?: Date;
  etiquetas: string[];
  observacoes?: string;
}

export enum TaskStatus {
  TODO = "todo",
  IN_PROGRESS = "in-progress",
  DONE = "done",
}

export enum Prioridade {
  BAIXA = "baixa",
  MEDIA = "media",
  ALTA = "alta",
  CRITICA = "critica",
}

export interface FiltroTarefas {
  status?: TaskStatus;
  colaboradorId?: string;
  prioridade?: Prioridade;
  dataInicio?: Date;
  dataPrevista?: Date;
}
