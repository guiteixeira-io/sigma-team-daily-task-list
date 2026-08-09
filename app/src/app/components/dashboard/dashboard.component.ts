import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Observable } from "rxjs";
import { MatCardModule } from "@angular/material/card";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatChipsModule } from "@angular/material/chips";
import { MatGridListModule } from "@angular/material/grid-list";
import {
  CdkDragDrop,
  DragDropModule,
  moveItemInArray,
  transferArrayItem,
} from "@angular/cdk/drag-drop";

import { Tarefa, TaskStatus } from "../../models";
import { TaskService } from "../../services";
import { TaskCardComponent } from "../task-card/task-card.component";

@Component({
  selector: "app-dashboard",
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatGridListModule,
    DragDropModule,
    TaskCardComponent,
  ],
  template: `
    <div class="dashboard">
      <h1>Dashboard - Tarefas da Equipe</h1>

      <div class="task-board">
        <div class="column">
          <div class="column-header todo-header">
            <mat-icon>assignment</mat-icon>
            <span>A Fazer</span>
            <span class="task-count"
              >({{ (tarefasTodo | async)?.length || 0 }})</span
            >
          </div>
          <div
            class="task-list"
            cdkDropList
            [cdkDropListData]="tarefasTodo | async"
            (cdkDropListDropped)="drop($event, 'todo')"
            cdkDropListConnectedTo="['progress-list', 'done-list']"
          >
            <app-task-card
              *ngFor="let tarefa of tarefasTodo | async"
              [tarefa]="tarefa"
              cdkDrag
            >
            </app-task-card>
            <div
              *ngIf="(tarefasTodo | async)?.length === 0"
              class="empty-state"
            >
              <mat-icon>assignment_turned_in</mat-icon>
              <p>Nenhuma tarefa pendente</p>
            </div>
          </div>
        </div>

        <div class="column">
          <div class="column-header progress-header">
            <mat-icon>update</mat-icon>
            <span>Em Andamento</span>
            <span class="task-count"
              >({{ (tarefasProgresso | async)?.length || 0 }})</span
            >
          </div>
          <div
            id="progress-list"
            class="task-list"
            cdkDropList
            [cdkDropListData]="tarefasProgresso | async"
            (cdkDropListDropped)="drop($event, 'in-progress')"
            cdkDropListConnectedTo="['cdk-drop-list-0', 'done-list']"
          >
            <app-task-card
              *ngFor="let tarefa of tarefasProgresso | async"
              [tarefa]="tarefa"
              cdkDrag
            >
            </app-task-card>
            <div
              *ngIf="(tarefasProgresso | async)?.length === 0"
              class="empty-state"
            >
              <mat-icon>hourglass_empty</mat-icon>
              <p>Nenhuma tarefa em andamento</p>
            </div>
          </div>
        </div>

        <div class="column">
          <div class="column-header done-header">
            <mat-icon>done</mat-icon>
            <span>Concluído</span>
            <span class="task-count"
              >({{ (tarefasConcluidas | async)?.length || 0 }})</span
            >
          </div>
          <div
            id="done-list"
            class="task-list"
            cdkDropList
            [cdkDropListData]="tarefasConcluidas | async"
            (cdkDropListDropped)="drop($event, 'done')"
            cdkDropListConnectedTo="['cdk-drop-list-0', 'progress-list']"
          >
            <app-task-card
              *ngFor="let tarefa of tarefasConcluidas | async"
              [tarefa]="tarefa"
              cdkDrag
            >
            </app-task-card>
            <div
              *ngIf="(tarefasConcluidas | async)?.length === 0"
              class="empty-state"
            >
              <mat-icon>check_circle</mat-icon>
              <p>Nenhuma tarefa concluída</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .dashboard {
        padding: 20px;
      }

      h1 {
        color: #f8fafc !important;
        margin-bottom: 30px;
        text-align: center;
      }

      .task-board {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 20px;
        min-height: 600px;
      }

      @media (max-width: 768px) {
        .task-board {
          grid-template-columns: 1fr;
        }
      }

      .column {
        background: transparent;
        border-radius: 12px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        overflow: hidden;
      }

      .column-header {
        padding: 16px 20px;
        font-weight: 600;
        font-size: 16px;
        display: flex;
        align-items: center;
        gap: 8px;
        background: transparent !important;
        color: #0abdc6 !important;
      }

      .todo-header {
        background: transparent !important;
        color: #0abdc6 !important;
      }

      .progress-header {
        background: transparent !important;
        color: #0abdc6 !important;
      }

      .done-header {
        background: transparent !important;
        color: #0abdc6 !important;
      }

      .task-count {
        margin-left: auto;
        font-weight: 500;
        background: rgba(255, 255, 255, 0.3);
        padding: 4px 8px;
        border-radius: 12px;
      }

      .task-list {
        padding: 16px;
        min-height: 500px;
      }

      .empty-state {
        text-align: center;
        color: #666;
        padding: 40px 20px;
      }

      .empty-state mat-icon {
        font-size: 48px;
        width: 48px;
        height: 48px;
        color: #ccc;
        margin-bottom: 16px;
      }

      .cdk-drag-preview {
        box-sizing: border-box;
        border-radius: 8px;
        box-shadow: 0 5px 5px -3px rgba(0, 0, 0, 0.2),
          0 8px 10px 1px rgba(0, 0, 0, 0.14), 0 3px 14px 2px rgba(0, 0, 0, 0.12);
      }

      .cdk-drag-placeholder {
        opacity: 0.4;
      }

      .cdk-drag-animating {
        transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);
      }

      .task-list.cdk-drop-list-dragging .task-card:not(.cdk-drag-placeholder) {
        transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);
      }
    `,
  ],
})
export class DashboardComponent implements OnInit {
  tarefasTodo!: Observable<Tarefa[]>;
  tarefasProgresso!: Observable<Tarefa[]>;
  tarefasConcluidas!: Observable<Tarefa[]>;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.tarefasTodo = this.taskService.getTarefasPorStatus(TaskStatus.TODO);
    this.tarefasProgresso = this.taskService.getTarefasPorStatus(
      TaskStatus.IN_PROGRESS
    );
    this.tarefasConcluidas = this.taskService.getTarefasPorStatus(
      TaskStatus.DONE
    );
  }

  drop(event: CdkDragDrop<Tarefa[] | null>, status: string): void {
    if (!event.previousContainer.data || !event.previousContainer.data.length) {
      return;
    }

    const tarefa = event.previousContainer.data[event.previousIndex];

    if (tarefa) {
      let novoStatus: TaskStatus;
      switch (status) {
        case "todo":
          novoStatus = TaskStatus.TODO;
          break;
        case "in-progress":
          novoStatus = TaskStatus.IN_PROGRESS;
          break;
        case "done":
          novoStatus = TaskStatus.DONE;
          break;
        default:
          return;
      }

      this.taskService.atualizarStatusTarefa(tarefa.id, novoStatus);
    }
  }
}
