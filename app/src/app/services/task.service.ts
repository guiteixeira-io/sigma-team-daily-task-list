import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, combineLatest, map } from "rxjs";
import { Tarefa, TaskStatus, Prioridade, FiltroTarefas } from "../models";
import { ColaboradorService } from "./colaborador.service";

@Injectable({
  providedIn: "root",
})
export class TaskService {
  private tarefasSubject = new BehaviorSubject<Tarefa[]>([]);
  public tarefas$ = this.tarefasSubject.asObservable();

  constructor(private colaboradorService: ColaboradorService) {
    this.inicializarDadosDemo();
  }

  private inicializarDadosDemo(): void {
    const hoje = new Date();
    const amanha = new Date(hoje);
    amanha.setDate(hoje.getDate() + 1);

    const tarefasDemo: Tarefa[] = [
      {
        id: "1",
        titulo: "Implementar autenticação de usuário",
        descricao: "Desenvolver sistema de login e registro com JWT",
        colaboradorId: "1",
        status: TaskStatus.TODO,
        prioridade: Prioridade.ALTA,
        dataInicio: hoje,
        dataPrevista: amanha,
        etiquetas: ["frontend", "segurança"],
      },
      {
        id: "2",
        titulo: "Configurar pipeline CI/CD",
        descricao: "Setup do GitHub Actions para deploy automático",
        colaboradorId: "4",
        status: TaskStatus.IN_PROGRESS,
        prioridade: Prioridade.MEDIA,
        dataInicio: hoje,
        dataPrevista: amanha,
        etiquetas: ["devops", "ci/cd"],
      },
      {
        id: "3",
        titulo: "Design do dashboard principal",
        descricao: "Criar wireframes e protótipos do painel principal",
        colaboradorId: "3",
        status: TaskStatus.DONE,
        prioridade: Prioridade.ALTA,
        dataInicio: hoje,
        dataPrevista: hoje,
        dataConclusao: hoje,
        etiquetas: ["design", "ui/ux"],
      },
      {
        id: "4",
        titulo: "API REST para gerenciamento de tarefas",
        descricao: "Implementar endpoints CRUD para tarefas",
        colaboradorId: "2",
        status: TaskStatus.IN_PROGRESS,
        prioridade: Prioridade.ALTA,
        dataInicio: hoje,
        dataPrevista: amanha,
        etiquetas: ["backend", "api"],
      },
      {
        id: "5",
        titulo: "Documentação do projeto",
        descricao: "Escrever documentação técnica e manual do usuário",
        colaboradorId: "5",
        status: TaskStatus.TODO,
        prioridade: Prioridade.BAIXA,
        dataInicio: hoje,
        dataPrevista: amanha,
        etiquetas: ["documentação"],
      },
      {
        id: "6",
        titulo: "Testes unitários componentes",
        descricao: "Implementar testes para componentes Angular",
        colaboradorId: "1",
        status: TaskStatus.TODO,
        prioridade: Prioridade.MEDIA,
        dataInicio: hoje,
        dataPrevista: amanha,
        etiquetas: ["testes", "frontend"],
      },
    ];

    this.tarefasSubject.next(tarefasDemo);
  }

  getTarefas(): Observable<Tarefa[]> {
    return combineLatest([
      this.tarefas$,
      this.colaboradorService.getColaboradores(),
    ]).pipe(
      map(([tarefas, colaboradores]) => {
        return tarefas.map((tarefa) => ({
          ...tarefa,
          colaborador: colaboradores.find((c) => c.id === tarefa.colaboradorId),
        }));
      })
    );
  }

  getTarefasPorStatus(status: TaskStatus): Observable<Tarefa[]> {
    return this.getTarefas().pipe(
      map((tarefas) => tarefas.filter((tarefa) => tarefa.status === status))
    );
  }

  getTarefasPorColaborador(colaboradorId: string): Observable<Tarefa[]> {
    return this.getTarefas().pipe(
      map((tarefas) =>
        tarefas.filter((tarefa) => tarefa.colaboradorId === colaboradorId)
      )
    );
  }

  filtrarTarefas(filtro: FiltroTarefas): Observable<Tarefa[]> {
    return this.getTarefas().pipe(
      map((tarefas) => {
        return tarefas.filter((tarefa) => {
          if (filtro.status && tarefa.status !== filtro.status) return false;
          if (
            filtro.colaboradorId &&
            tarefa.colaboradorId !== filtro.colaboradorId
          )
            return false;
          if (filtro.prioridade && tarefa.prioridade !== filtro.prioridade)
            return false;
          return true;
        });
      })
    );
  }

  adicionarTarefa(tarefa: Omit<Tarefa, "id">): void {
    const novaTarefa: Tarefa = {
      ...tarefa,
      id: this.gerarId(),
    };

    const tarefas = this.tarefasSubject.value;
    this.tarefasSubject.next([...tarefas, novaTarefa]);
  }

  atualizarTarefa(tarefa: Tarefa): void {
    const tarefas = this.tarefasSubject.value;
    const index = tarefas.findIndex((t) => t.id === tarefa.id);

    if (index !== -1) {
      tarefas[index] = tarefa;
      this.tarefasSubject.next([...tarefas]);
    }
  }

  atualizarStatusTarefa(id: string, novoStatus: TaskStatus): void {
    const tarefas = this.tarefasSubject.value;
    const tarefa = tarefas.find((t) => t.id === id);

    if (tarefa) {
      const tarefaAtualizada: Tarefa = {
        ...tarefa,
        status: novoStatus,
        dataConclusao: novoStatus === TaskStatus.DONE ? new Date() : undefined,
      };

      this.atualizarTarefa(tarefaAtualizada);
    }
  }

  removerTarefa(id: string): void {
    const tarefas = this.tarefasSubject.value;
    const novaLista = tarefas.filter((t) => t.id !== id);
    this.tarefasSubject.next(novaLista);
  }

  private gerarId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }
}
