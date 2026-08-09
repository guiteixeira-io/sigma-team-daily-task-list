import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { Colaborador } from "../models";

@Injectable({
  providedIn: "root",
})
export class ColaboradorService {
  private colaboradoresSubject = new BehaviorSubject<Colaborador[]>([]);
  public colaboradores$ = this.colaboradoresSubject.asObservable();

  constructor() {
    this.inicializarDadosDemo();
  }

  private inicializarDadosDemo(): void {
    const colaboradoresDemo: Colaborador[] = [
      {
        id: "1",
        nome: "Ana Silva",
        email: "ana.silva@sigma.com",
        cargo: "Desenvolvedora Frontend",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ana",
        ativo: true,
      },
      {
        id: "2",
        nome: "João Santos",
        email: "joao.santos@sigma.com",
        cargo: "Desenvolvedor Backend",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Joao",
        ativo: true,
      },
      {
        id: "3",
        nome: "Maria Costa",
        email: "maria.costa@sigma.com",
        cargo: "UI/UX Designer",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria",
        ativo: true,
      },
      {
        id: "4",
        nome: "Pedro Lima",
        email: "pedro.lima@sigma.com",
        cargo: "DevOps Engineer",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Pedro",
        ativo: true,
      },
      {
        id: "5",
        nome: "Carla Mendes",
        email: "carla.mendes@sigma.com",
        cargo: "Product Manager",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Carla",
        ativo: true,
      },
    ];

    this.colaboradoresSubject.next(colaboradoresDemo);
  }

  getColaboradores(): Observable<Colaborador[]> {
    return this.colaboradores$;
  }

  getColaboradorById(id: string): Observable<Colaborador | undefined> {
    return new Observable((observer) => {
      const colaboradores = this.colaboradoresSubject.value;
      const colaborador = colaboradores.find((c) => c.id === id);
      observer.next(colaborador);
      observer.complete();
    });
  }

  adicionarColaborador(colaborador: Omit<Colaborador, "id">): void {
    const novoColaborador: Colaborador = {
      ...colaborador,
      id: this.gerarId(),
    };

    const colaboradores = this.colaboradoresSubject.value;
    this.colaboradoresSubject.next([...colaboradores, novoColaborador]);
  }

  atualizarColaborador(colaborador: Colaborador): void {
    const colaboradores = this.colaboradoresSubject.value;
    const index = colaboradores.findIndex((c) => c.id === colaborador.id);

    if (index !== -1) {
      colaboradores[index] = colaborador;
      this.colaboradoresSubject.next([...colaboradores]);
    }
  }

  removerColaborador(id: string): void {
    const colaboradores = this.colaboradoresSubject.value;
    const novaLista = colaboradores.filter((c) => c.id !== id);
    this.colaboradoresSubject.next(novaLista);
  }

  private gerarId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }
}
