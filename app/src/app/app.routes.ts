import { Routes } from "@angular/router";
import { LandingComponent } from "./components/landing/landing.component";

export const routes: Routes = [
  { path: "", component: LandingComponent },
  {
    path: "dashboard",
    loadComponent: () =>
      import("./components/dashboard/dashboard.component").then(
        (m) => m.DashboardComponent
      ),
  },
  {
    path: "tarefas",
    loadComponent: () =>
      import("./components/task-list/task-list.component").then(
        (m) => m.TaskListComponent
      ),
  },
  {
    path: "colaboradores",
    loadComponent: () =>
      import("./components/colaborador-list/colaborador-list.component").then(
        (m) => m.ColaboradorListComponent
      ),
  },
];
