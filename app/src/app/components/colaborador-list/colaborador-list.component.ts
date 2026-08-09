import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Observable } from "rxjs";
import { MatCardModule } from "@angular/material/card";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatChipsModule } from "@angular/material/chips";
import { MatGridListModule } from "@angular/material/grid-list";
import { MatBadgeModule } from "@angular/material/badge";

import { Colaborador, Tarefa } from "../../models";
import { ColaboradorService, TaskService } from "../../services";

@Component({
  selector: "app-colaborador-list",
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatGridListModule,
    MatBadgeModule,
  ],
  template: `
    <div class="colaborador-list-container">
      <h1>Equipe e Colaboradores</h1>

      <div class="colaborador-grid">
        <mat-card
          *ngFor="let colaborador of colaboradores | async"
          class="colaborador-card"
        >
          <mat-card-header>
            <div mat-card-avatar>
              <img
                [src]="colaborador.avatar"
                [alt]="colaborador.nome"
                class="avatar-large"
              />
            </div>
            <mat-card-title>{{ colaborador.nome }}</mat-card-title>
            <mat-card-subtitle>{{ colaborador.cargo }}</mat-card-subtitle>
          </mat-card-header>

          <mat-card-content>
            <div class="colaborador-info">
              <div class="info-item">
                <mat-icon>email</mat-icon>
                <span>{{ colaborador.email }}</span>
              </div>

              <div class="info-item">
                <mat-icon>business_center</mat-icon>
                <span>{{ colaborador.cargo }}</span>
              </div>

              <div class="info-item">
                <mat-icon
                  [ngClass]="
                    colaborador.ativo ? 'status-active' : 'status-inactive'
                  "
                >
                  {{ colaborador.ativo ? "check_circle" : "cancel" }}
                </mat-icon>
                <span>{{ colaborador.ativo ? "Ativo" : "Inativo" }}</span>
              </div>
            </div>

            <div
              class="task-stats"
              *ngIf="getColaboradorStats(colaborador.id) | async as stats"
            >
              <h4>Estatísticas de Tarefas</h4>
              <div class="stats-grid">
                <div class="stat-item todo">
                  <mat-icon>assignment</mat-icon>
                  <div class="stat-info">
                    <span class="stat-number">{{ stats.todo }}</span>
                    <span class="stat-label">A Fazer</span>
                  </div>
                </div>

                <div class="stat-item progress">
                  <mat-icon>update</mat-icon>
                  <div class="stat-info">
                    <span class="stat-number">{{ stats.progress }}</span>
                    <span class="stat-label">Em Andamento</span>
                  </div>
                </div>

                <div class="stat-item done">
                  <mat-icon>done</mat-icon>
                  <div class="stat-info">
                    <span class="stat-number">{{ stats.done }}</span>
                    <span class="stat-label">Concluídas</span>
                  </div>
                </div>
              </div>
            </div>
          </mat-card-content>

          <mat-card-actions align="end">
            <button mat-button color="primary">
              <mat-icon>visibility</mat-icon>
              Ver Tarefas
            </button>
            <button mat-button>
              <mat-icon>edit</mat-icon>
              Editar
            </button>
          </mat-card-actions>
        </mat-card>
      </div>
    </div>
  `,
  styles: [
    `
      .colaborador-list-container {
        padding: 20px;
      }

      h1 {
        color: #f8fafc !important;
        margin-bottom: 30px;
      }

      .colaborador-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
        gap: 24px;
      }

      @media (max-width: 768px) {
        .colaborador-grid {
          grid-template-columns: 1fr;
        }
      }

      .colaborador-card {
        transition: all 0.3s ease;
        border: 2px solid #711C91;
        background-color: transparent !important;
        color: #F8FAFC !important;
      }

      .colaborador-card mat-card {
        background-color: transparent !important;
      }

      .colaborador-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
      }

      .avatar-large {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        border: 2px solid #e0e0e0;
      }

      .colaborador-info {
        margin-bottom: 20px;
      }

      .info-item {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 8px;
        font-size: 14px;
      }

      .info-item mat-icon {
        color: #f8fafc !important;
        font-size: 20px;
        width: 20px;
        height: 20px;
      }

      .status-active {
        color: #4caf50 !important;
      }

      .status-inactive {
        color: #f44336 !important;
      }

      .task-stats {
        border-top: 1px solid #e0e0e0;
        padding-top: 16px;
      }

      .task-stats h4 {
        margin: 0 0 12px 0;
        color: #f8fafc !important;
        font-size: 16px;
      }

      .stats-grid {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 12px;
      }

      .stat-item {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px;
        border-radius: 8px;
        background-color: transparent !important;
        border: 1px solid #ea00d9;
      }

      .stat-item.todo {
        border-color: #ea00d9;
      }

      .stat-item.progress {
        border-color: #ea00d9;
      }

      .stat-item.done {
        border-color: #ea00d9;
      }

      .stat-item mat-icon {
        font-size: 18px;
        width: 18px;
        height: 18px;
      }

      .stat-info {
        display: flex;
        flex-direction: column;
      }

      .stat-number {
        font-weight: 600;
        font-size: 16px;
        line-height: 1;
      }

      .stat-label {
        font-size: 11px;
        color: #f8fafc !important;
        line-height: 1;
      }

      mat-card-actions {
        padding: 16px;
      }
    `,
  ],
})
export class ColaboradorListComponent implements OnInit {
  colaboradores!: Observable<Colaborador[]>;

  constructor(
    private colaboradorService: ColaboradorService,
    private taskService: TaskService
  ) {}

  ngOnInit(): void {
    this.colaboradores = this.colaboradorService.getColaboradores();
  }

  getColaboradorStats(colaboradorId: string): Observable<any> {
    return new Observable((observer) => {
      this.taskService
        .getTarefasPorColaborador(colaboradorId)
        .subscribe((tarefas) => {
          const stats = {
            todo: tarefas.filter((t) => t.status === "todo").length,
            progress: tarefas.filter((t) => t.status === "in-progress").length,
            done: tarefas.filter((t) => t.status === "done").length,
          };
          observer.next(stats);
        });
    });
  }
}
