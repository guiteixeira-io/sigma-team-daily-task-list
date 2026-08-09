# Sistema de Lista de Tarefas Diárias da Equipe - Sigma

## 📋 Descrição

Sistema desenvolvido em Angular para gerenciamento de tarefas diárias da equipe, permitindo o controle completo das responsabilidades de cada colaborador com status visuais de "A Fazer", "Em Andamento" e "Concluído".

## 🚀 Funcionalidades

### ✅ Funcionalidades Implementadas
- **Dashboard Kanban**: Visualização das tarefas em colunas por status
- **Drag & Drop**: Arrastar tarefas entre colunas para alterar status
- **Gerenciamento de Tarefas**: Listagem completa com filtros avançados
- **Gestão de Colaboradores**: Visualização da equipe com estatísticas
- **Interface Responsiva**: Adaptável a diferentes tamanhos de tela
- **Design Moderno**: Interface limpa com Angular Material

### 📊 Status das Tarefas
- **🔴 A Fazer** - Tarefas pendentes de execução
- **🟡 Em Andamento** - Tarefas sendo executadas
- **🟢 Concluído** - Tarefas finalizadas

### 👥 Gestão de Colaboradores
- Visualização de perfis da equipe
- Estatísticas individuais de tarefas
- Informações de contato e cargo

## 🛠️ Tecnologias Utilizadas

- **Angular 19** - Framework principal
- **Angular Material** - Componentes de UI
- **TypeScript** - Linguagem de programação
- **RxJS** - Programação reativa
- **SCSS** - Estilização avançada
- **Angular CDK** - Drag & Drop functionality

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── components/          # Componentes da aplicação
│   │   ├── dashboard/       # Dashboard principal
│   │   ├── task-list/       # Lista de tarefas
│   │   ├── task-card/       # Card de tarefa
│   │   └── colaborador-list/ # Lista de colaboradores
│   ├── models/              # Interfaces e tipos
│   │   └── task.model.ts    # Modelos de dados
│   ├── services/            # Serviços da aplicação
│   │   ├── task.service.ts  # Gerenciamento de tarefas
│   │   └── colaborador.service.ts # Gerenciamento de colaboradores
│   └── app.component.ts     # Componente raiz
└── styles.scss              # Estilos globais
```

## 🎯 Dados de Demonstração

O sistema vem pré-configurado com dados de exemplo incluindo:

### 👤 Colaboradores
- Ana Silva (Desenvolvedora Frontend)
- João Santos (Desenvolvedor Backend)  
- Maria Costa (UI/UX Designer)
- Pedro Lima (DevOps Engineer)
- Carla Mendes (Product Manager)

### 📋 Tarefas de Exemplo
- Implementar autenticação de usuário
- Configurar pipeline CI/CD
- Design do dashboard principal
- API REST para gerenciamento de tarefas
- Documentação do projeto
- Testes unitários componentes

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 18 ou superior)
- npm ou yarn
- Angular CLI

### Passos de Instalação

1. **Clone o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd sigma-team-daily-task-list
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Execute a aplicação**
   ```bash
   ng serve
   ```

4. **Acesse no navegador**
   ```
   http://localhost:4200
   ```

## 🎨 Funcionalidades da Interface

### 🏠 Dashboard
- **Kanban Board**: Três colunas representando os status das tarefas
- **Drag & Drop**: Arraste tarefas entre colunas para mudar status
- **Contadores**: Número de tarefas em cada status
- **Cards Informativos**: Detalhes completos de cada tarefa

### 📋 Lista de Tarefas
- **Filtros Avançados**: Por status, colaborador e prioridade
- **Visualização Grid**: Layout responsivo para melhor visualização
- **Detalhes Completos**: Informações completas de cada tarefa

### 👥 Colaboradores
- **Cards de Perfil**: Foto, nome, cargo e contato
- **Estatísticas**: Número de tarefas por status para cada colaborador
- **Status Ativo/Inativo**: Indicação visual do status do colaborador

## 🔧 Personalizações

### Cores e Temas
As cores podem ser personalizadas no arquivo `src/styles.scss`:

```scss
// Cores dos status
.todo-header { background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%); }
.progress-header { background: linear-gradient(135deg, #fff3e0 0%, #ffcc02 100%); }
.done-header { background: linear-gradient(135deg, #e8f5e8 0%, #c8e6c9 100%); }
```

### Adicionando Novos Colaboradores
No arquivo `src/app/services/colaborador.service.ts`, adicione novos colaboradores:

```typescript
const novoColaborador: Colaborador = {
  id: '6',
  nome: 'Novo Colaborador',
  email: 'novo@sigma.com',
  cargo: 'Cargo',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nome',
  ativo: true
};
```

## 📱 Responsividade

A aplicação é totalmente responsiva e se adapta a:
- **Desktop**: Layout completo com três colunas
- **Tablet**: Layout adaptado com melhor espaçamento
- **Mobile**: Layout em coluna única para melhor usabilidade

## 🔮 Próximas Funcionalidades

- [ ] Formulário para criar/editar tarefas
- [ ] Sistema de notificações
- [ ] Relatórios e dashboard analytics
- [ ] Integração com calendário
- [ ] Sistema de comentários nas tarefas
- [ ] Anexos de arquivos
- [ ] Histórico de mudanças
- [ ] API backend real
- [ ] Sistema de autenticação
- [ ] Temas personalizáveis

## 📄 Licença

Este projeto foi desenvolvido para a Sigma e é de propriedade da empresa.

## 👨‍💻 Desenvolvido por

Sistema desenvolvido com Angular seguindo as melhores práticas de desenvolvimento frontend.

---

**Sigma Team Daily Task List** - Organizando tarefas, potencializando resultados! 🚀