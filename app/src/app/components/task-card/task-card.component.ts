import { Component, Input } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MatCardModule } from "@angular/material/card";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatChipsModule } from "@angular/material/chips";
import { MatTooltipModule } from "@angular/material/tooltip";
import { MatBadgeModule } from "@angular/material/badge";

import { Tarefa, Prioridade } from "../../models";

@Component({
  selector: "app-task-card",
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatTooltipModule,
    MatBadgeModule,
  ],
  template: `
    <mat-card class="task-card" [ngClass]="'priority-' + tarefa.prioridade">
      <mat-card-header>
        <div class="task-header">
          <mat-card-title class="task-title">{{
            tarefa.titulo
          }}</mat-card-title>
          <mat-chip
            class="priority-chip"
            [ngClass]="'priority-' + tarefa.prioridade"
            selected
          >
            {{ getPriorityLabel(tarefa.prioridade) }}
          </mat-chip>
        </div>
      </mat-card-header>

      <mat-card-content>
        <p class="task-description">{{ tarefa.descricao }}</p>

        <div class="task-assignee" *ngIf="tarefa.colaborador">
          <img
            [src]="tarefa.colaborador.avatar"
            [alt]="tarefa.colaborador.nome"
            class="avatar"
            [matTooltip]="
              tarefa.colaborador.nome + ' - ' + tarefa.colaborador.cargo
            "
          />
          <div class="assignee-info">
            <span class="assignee-name">{{ tarefa.colaborador.nome }}</span>
            <span class="assignee-role">{{ tarefa.colaborador.cargo }}</span>
          </div>
        </div>

        <div class="task-dates">
          <div class="date-info">
            <mat-icon>event</mat-icon>
            <span
              >Previsto: {{ tarefa.dataPrevista | date : "dd/MM/yyyy" }}</span
            >
          </div>
          <div class="date-info" *ngIf="tarefa.dataConclusao">
            <mat-icon>done</mat-icon>
            <span
              >Concluído: {{ tarefa.dataConclusao | date : "dd/MM/yyyy" }}</span
            >
          </div>
        </div>

        <div class="task-tags" *ngIf="tarefa.etiquetas?.length">
          <mat-chip *ngFor="let tag of tarefa.etiquetas" class="tag-chip">
            {{ tag }}
          </mat-chip>
        </div>
      </mat-card-content>

      <mat-card-actions align="end">
        <button mat-icon-button matTooltip="Editar tarefa">
          <mat-icon>edit</mat-icon>
        </button>
        <button mat-icon-button matTooltip="Ver detalhes">
          <mat-icon>visibility</mat-icon>
        </button>
      </mat-card-actions>
    </mat-card>
  `,
  styles: [
    `
      .task-card {
        margin-bottom: 16px;
        cursor: pointer;
        transition: all 0.3s ease;
        border: 2px solid #711C91;
        background-color: transparent !important;
        color: #F8FAFC !important;
      }

      .task-card mat-card {
        background-color: transparent !important;
      }

      .task-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      }

      .task-card.priority-baixa {
        border-left-color: #4caf50;
      }

      .task-card.priority-media {
        border-left-color: #ff9800;
      }

      .task-card.priority-alta {
        border-left-color: #f44336;
      }

      .task-card.priority-critica {
        border-left-color: #9c27b0;
      }

      .task-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 12px;
        width: 100%;
      }

      .task-title {
        font-size: 16px;
        font-weight: 600;
        margin: 0;
        flex: 1;
        line-height: 1.4;
      }

      .priority-chip {
        font-size: 11px;
        min-height: 24px;
        font-weight: 600;
        text-transform: uppercase;
      }

      .priority-chip.priority-baixa {
        background-color: #e8f5e9 !important;
        color: #2e7d32 !important;
      }

      .priority-chip.priority-media {
        background-color: #fff3e0 !important;
        color: #f57c00 !important;
      }

      .priority-chip.priority-alta {
        background-color: #ffebee !important;
        color: #d32f2f !important;
      }

      .priority-chip.priority-critica {
        background-color: #f3e5f5 !important;
        color: #7b1fa2 !important;
      }

      .task-description {
        color: #f8fafc !important;
        margin: 12px 0;
        line-height: 1.5;
        font-size: 14px;
      }

      .task-assignee {
        display: flex;
        align-items: center;
        gap: 12px;
        margin: 12px 0;
        padding: 8px;
        background-color: transparent !important;
        border-radius: 8px;
        border: 1px solid #ea00d9;
      }

      .avatar {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        border: 2px solid #e0e0e0;
      }

      .assignee-info {
        display: flex;
        flex-direction: column;
      }

      .assignee-name {
        font-weight: 500;
        font-size: 14px;
      }

      .assignee-role {
        font-size: 12px;
        color: #f8fafc !important;
      }

      .task-dates {
        margin: 12px 0;
      }

      .date-info {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        color: #f8fafc !important;
        margin-bottom: 4px;
      }

      .date-info mat-icon {
        font-size: 16px;
        width: 16px;
        height: 16px;
      }

      .task-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 12px;
      }

      .tag-chip {
        font-size: 11px;
        min-height: 20px;
        background-color: #e3f2fd !important;
        color: #1976d2 !important;
      }

      mat-card-actions {
        padding: 8px 16px;
      }

      mat-card-actions button {
        color: #f8fafc !important;
      }
    `,
  ],
})
export class TaskCardComponent {
  @Input() tarefa!: Tarefa;

  getPriorityLabel(prioridade: Prioridade): string {
    const labels = {
      [Prioridade.BAIXA]: "Baixa",
      [Prioridade.MEDIA]: "Média",
      [Prioridade.ALTA]: "Alta",
      [Prioridade.CRITICA]: "Crítica",
    };
    return labels[prioridade];
  }
}
