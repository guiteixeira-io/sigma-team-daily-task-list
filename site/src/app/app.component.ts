import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  AppLayoutComponent,
  SubnavItem,
  AppsDropdownItem,
  Notification,
} from '@sigma/shared/ui';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, AppLayoutComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'Lista de Tarefas Diárias da Equipe - Sigma';
  logo = '/assets/logo.png';

  appsSubnav: SubnavItem[] = [
    { title: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { title: 'Tarefas', icon: 'assignment', route: '/tarefas' },
    { title: 'Colaboradores', icon: 'people', route: '/colaboradores' },
  ];

  appsDropdown: AppsDropdownItem[] = [
    { title: 'Painel', icon: 'dashboard', route: '/panel' },
    { title: 'Contas a Pagar/Receber', icon: 'account_balance', route: '/accounts' },
    { title: 'Controle de Horas', icon: 'schedule', route: '/hours' },
    { title: 'Controle de Despesas', icon: 'attach_money', route: '/expenses' },
    { title: 'Alocação de Custos', icon: 'pie_chart', route: '/costs' },
    { title: 'Controle de Agendamentos', icon: 'calendar_today', route: '/appointments' },
    { title: 'Fluxo de Caixa Diário', icon: 'account_balance_wallet', route: '/cash' },
    { title: 'Agendamento de Entregas', icon: 'local_shipping', route: '/deliveries' },
    { title: 'E-commerce', icon: 'shopping_cart', route: '/ecommerce' },
    { title: 'Monitoramento de Orçamentos', icon: 'assessment', route: '/budgets' },
    { title: 'Cadastro Rápido de Leads', icon: 'person_add', route: '/leads' },
    { title: 'Acompanhamento de Vendas', icon: 'trending_up', route: '/sales' },
    { title: 'Controle de Estoque Pequeno', icon: 'inventory', route: '/stock' },
    { title: 'Calendário de Postagens', icon: 'event', route: '/posts' },
  ];

  notifications: Notification[] = [
    { id: 1, message: 'Nova tarefa atribuída', time: '2 min atrás' },
    { id: 2, message: 'Prazo vencendo', time: '5 min atrás' },
  ];

  onLogout() {
    console.log('Logout clicked');
    // Implement logout logic
  }

  onNotificationRemove(notificationId: number) {
    console.log('Notification removed', notificationId);
    // Implement notification remove logic
  }
}
