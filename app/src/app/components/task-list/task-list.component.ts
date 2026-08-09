import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Observable } from "rxjs";
import { MatSelectModule } from "@angular/material/select";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatChipsModule } from "@angular/material/chips";

import { Tarefa, TaskStatus, Prioridade, Colaborador } from "../../models";
import { TaskService, ColaboradorService } from "../../services";
import { TaskCardComponent } from "../task-card/task-card.component";

@Component({
  selector: "app-task-list",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatSelectModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    TaskCardComponent,
  ],
  template: `
    <div class="task-list-container">
      <h1>Gerenciar Tarefas</h1>

      <div class="filters">
        <mat-form-field appearance="outline">
          <mat-label>Filtrar por Status</mat-label>
          <mat-select
            [(value)]="filtroStatus"
            (selectionChange)="aplicarFiltros()"
          >
            <mat-option value="">Todos</mat-option>
            <mat-option value="todo">A Fazer</mat-option>
            <mat-option value="in-progress">Em Andamento</mat-option>
            <mat-option value="done">Concluído</mat-option>
          </mat-select>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Filtrar por Colaborador</mat-label>
          <mat-select
            [(value)]="filtroColaborador"
            (selectionChange)="aplicarFiltros()"
          >
            <mat-option value="">Todos</mat-option>
            <mat-option
              *ngFor="let colaborador of colaboradores | async"
              [value]="colaborador.id"
            >
              {{ colaborador.nome }}
            </mat-option>
          </mat-select>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Filtrar por Prioridade</mat-label>
          <mat-select
            [(value)]="filtroPrioridade"
            (selectionChange)="aplicarFiltros()"
          >
            <mat-option value="">Todas</mat-option>
            <mat-option value="baixa">Baixa</mat-option>
            <mat-option value="media">Média</mat-option>
            <mat-option value="alta">Alta</mat-option>
            <mat-option value="critica">Crítica</mat-option>
          </mat-select>
        </mat-form-field>

        <button mat-raised-button color="primary" (click)="limparFiltros()">
          <mat-icon>clear</mat-icon>
          Limpar Filtros
        </button>
      </div>

      <div class="task-grid">
        <app-task-card
          *ngFor="let tarefa of tarefasFiltradas | async"
          [tarefa]="tarefa"
        >
        </app-task-card>

        <div
          *ngIf="(tarefasFiltradas | async)?.length === 0"
          class="empty-state"
        >
          <mat-icon>search_off</mat-icon>
          <h3>Nenhuma tarefa encontrada</h3>
          <p>Tente ajustar os filtros para encontrar tarefas</p>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .task-list-container {
        padding: 20px;
      }

      h1 {
        color: #f8fafc !important;
        margin-bottom: 30px;
      }

      .filters {
        display: flex;
        gap: 16px;
        margin-bottom: 30px;
        flex-wrap: wrap;
        align-items: end;
      }

      .filters mat-form-field {
        min-width: 200px;
      }

      .task-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
        gap: 20px;
      }

      @media (max-width: 768px) {
        .filters {
          flex-direction: column;
          align-items: stretch;
        }

        .task-grid {
          grid-template-columns: 1fr;
        }
      }

      .empty-state {
        grid-column: 1 / -1;
        text-align: center;
        padding: 60px 20px;
        color: #666;
      }

      .empty-state mat-icon {
        font-size: 64px;
        width: 64px;
        height: 64px;
        color: #ccc;
        margin-bottom: 16px;
      }

      .empty-state h3 {
        margin: 16px 0 8px 0;
        color: #999;
      }

      .empty-state p {
        color: #bbb;
      }
    `,
  ],
})
export class TaskListComponent implements OnInit {
  tarefas!: Observable<Tarefa[]>;
  tarefasFiltradas!: Observable<Tarefa[]>;
  colaboradores!: Observable<Colaborador[]>;

  filtroStatus: string = "";
  filtroColaborador: string = "";
  filtroPrioridade: string = "";

  constructor(
    private taskService: TaskService,
    private colaboradorService: ColaboradorService
  ) {}

  ngOnInit(): void {
    this.tarefas = this.taskService.getTarefas();
    this.tarefasFiltradas = this.tarefas;
    this.colaboradores = this.colaboradorService.getColaboradores();
  }

  aplicarFiltros(): void {
    const filtros: any = {};

    if (this.filtroStatus) {
      filtros.status = this.filtroStatus as TaskStatus;
    }

    if (this.filtroColaborador) {
      filtros.colaboradorId = this.filtroColaborador;
    }

    if (this.filtroPrioridade) {
      filtros.prioridade = this.filtroPrioridade as Prioridade;
    }

    this.tarefasFiltradas = this.taskService.filtrarTarefas(filtros);
  }

  limparFiltros(): void {
    this.filtroStatus = "";
    this.filtroColaborador = "";
    this.filtroPrioridade = "";
    this.tarefasFiltradas = this.tarefas;
  }
}
