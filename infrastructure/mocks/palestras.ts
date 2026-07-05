import { Palestra } from "../../domain/entities/Palestra";

export const mockPalestras: Palestra[] = [
  // ==================== DIA 1 ====================
  {
    id: 1,
    titulo: "Abertura e Futuro do Desenvolvimento Web",
    palestrante: "Daniele Becker",
    dia: 1,
    inicio: "09:00",
    fim: "10:00"
  },
  {
    id: 2,
    titulo: "Next.js 16 Avançado: Server Actions e Renderização Híbrida",
    palestrante: "Guilherme Santos",
    dia: 1,
    inicio: "09:00",
    fim: "10:30" // Conflita parcialmente com id 1 e 4
  },
  {
    id: 3,
    titulo: "Zustand Desmistificado: Gerenciamento Simples de Estado",
    palestrante: "Sarah Connor",
    dia: 1,
    inicio: "09:00",
    fim: "10:00" // Conflita exatamente com id 1
  },
  {
    id: 4,
    titulo: "Arquitetura Hexagonal com Spring Boot",
    palestrante: "Alexandre Silva",
    dia: 1,
    inicio: "10:00",
    fim: "11:00" // Começa exatamente quando o id 1 e 3 terminam (Sem conflito)
  },
  {
    id: 5,
    titulo: "Explorando a Clean Architecture no Frontend",
    palestrante: "Juliana Mascarenhas",
    dia: 1,
    inicio: "10:00",
    fim: "11:00"
  },
  {
    id: 6,
    titulo: "Tailwind CSS v4: O Futuro da Estilização",
    palestrante: "Lucas Ramos",
    dia: 1,
    inicio: "10:30",
    fim: "12:00" // Conflita parcialmente com 4 e 5
  },
  {
    id: 7,
    titulo: "Bancos de Dados Modernos: PostgreSQL e JSONB",
    palestrante: "Camila Fernandes",
    dia: 1,
    inicio: "11:00",
    fim: "12:00"
  },
  {
    id: 8,
    titulo: "Construindo APIs Reativas com Spring WebFlux",
    palestrante: "Roberto Oliveira",
    dia: 1,
    inicio: "11:00",
    fim: "12:30"
  },
  {
    id: 9,
    titulo: "Docker para Desenvolvedores de Software",
    palestrante: "Felipe Souza",
    dia: 1,
    inicio: "14:00",
    fim: "15:00"
  },
  {
    id: 10,
    titulo: "Kubernetes Descomplicado na Nuvem",
    palestrante: "Gabriela Costa",
    dia: 1,
    inicio: "14:00",
    fim: "15:30"
  },
  {
    id: 11,
    titulo: "GraphQL vs REST: Escolhendo o Melhor para Sua API",
    palestrante: "Maurício Linhares",
    dia: 1,
    inicio: "14:30",
    fim: "16:00"
  },
  {
    id: 12,
    titulo: "Testes Unitários com Vitest e Jest",
    palestrante: "Tatiane Rezende",
    dia: 1,
    inicio: "15:00",
    fim: "16:00"
  },
  {
    id: 13,
    titulo: "TypeScript Avançado: Types, Generics e Mapped Types",
    palestrante: "Bruno Alencar",
    dia: 1,
    inicio: "16:00",
    fim: "17:00"
  },
  {
    id: 14,
    titulo: "Segurança de APIs com OAuth2 e Spring Security",
    palestrante: "Rodrigo Pontes",
    dia: 1,
    inicio: "16:00",
    fim: "17:30"
  },
  {
    id: 15,
    titulo: "Soft Skills para Engenheiros de Software",
    palestrante: "Alana Vieira",
    dia: 1,
    inicio: "17:00",
    fim: "18:00"
  },

  // ==================== DIA 2 ====================
  {
    id: 16,
    titulo: "Arquitetura de Microsserviços e Event-Driven",
    palestrante: "Marcos Vinícius",
    dia: 2,
    inicio: "09:00",
    fim: "10:00"
  },
  {
    id: 17,
    titulo: "Apache Kafka na Prática: Mensageria em Alta Escala",
    palestrante: "Vanessa Reis",
    dia: 2,
    inicio: "09:00",
    fim: "10:30"
  },
  {
    id: 18,
    titulo: "Introdução à Inteligência Artificial e LLMs",
    palestrante: "Daniel Lira",
    dia: 2,
    inicio: "09:00",
    fim: "10:00"
  },
  {
    id: 19,
    titulo: "Integração de LLMs no Backend com Spring AI",
    palestrante: "Arthur Dent",
    dia: 2,
    inicio: "10:00",
    fim: "11:00"
  },
  {
    id: 20,
    titulo: "Desenvolvendo Agentes Autónomos Inteligentes",
    palestrante: "Clara Croft",
    dia: 2,
    inicio: "10:00",
    fim: "11:00"
  },
  {
    id: 21,
    titulo: "Engenharia de Prompt: Técnicas e Estratégias",
    palestrante: "Helena Troia",
    dia: 2,
    inicio: "10:30",
    fim: "12:00"
  },
  {
    id: 22,
    titulo: "Bancos de Dados Vetoriais para Busca Semântica",
    palestrante: "Pedro Pascal",
    dia: 2,
    inicio: "11:00",
    fim: "12:00"
  },
  {
    id: 23,
    titulo: "Segurança de Aplicações Web e OWASP Top 10",
    palestrante: "Marina Silva",
    dia: 2,
    inicio: "11:00",
    fim: "12:30"
  },
  {
    id: 24,
    titulo: "Observabilidade de Sistemas: APM, Logs e Métricas",
    palestrante: "Jorge Aragão",
    dia: 2,
    inicio: "14:00",
    fim: "15:00"
  },
  {
    id: 25,
    titulo: "Monitorando Spring Boot com Prometheus e Grafana",
    palestrante: "Aline Santos",
    dia: 2,
    inicio: "14:00",
    fim: "15:30"
  },
  {
    id: 26,
    titulo: "DevOps no Frontend: CI/CD com GitHub Actions",
    palestrante: "Thiago Rocha",
    dia: 2,
    inicio: "14:30",
    fim: "16:00"
  },
  {
    id: 27,
    titulo: "Otimização de Performance no React e Hydration",
    palestrante: "Beatriz Nogueira",
    dia: 2,
    inicio: "15:00",
    fim: "16:00"
  },
  {
    id: 28,
    titulo: "WebAssembly: Executando C++ e Rust no Navegador",
    palestrante: "Vitor Valente",
    dia: 2,
    inicio: "16:00",
    fim: "17:00"
  },
  {
    id: 29,
    titulo: "Rust para Desenvolvedores Java: O Guia de Transição",
    palestrante: "Carlos Drummond",
    dia: 2,
    inicio: "16:00",
    fim: "17:30"
  },
  {
    id: 30,
    titulo: "Saúde Mental na Tecnologia: Como Evitar o Burnout",
    palestrante: "Dra. Patrícia Lima",
    dia: 2,
    inicio: "17:00",
    fim: "18:00"
  },

  // ==================== DIA 3 ====================
  {
    id: 31,
    titulo: "Microsserviços Serverless com AWS Lambda",
    palestrante: "Eduardo Amorim",
    dia: 3,
    inicio: "09:00",
    fim: "10:00"
  },
  {
    id: 32,
    titulo: "Gerenciamento de Infraestrutura com Terraform",
    palestrante: "Renata Vasconcellos",
    dia: 3,
    inicio: "09:00",
    fim: "10:30"
  },
  {
    id: 33,
    titulo: "Explorando NestJS: O Framework Node inspirado no Angular",
    palestrante: "Gabriel Jesus",
    dia: 3,
    inicio: "09:00",
    fim: "10:00"
  },
  {
    id: 34,
    titulo: "Introdução ao Flutter para Desenvolvedores Web",
    palestrante: "Carla Diaz",
    dia: 3,
    inicio: "10:00",
    fim: "11:00"
  },
  {
    id: 35,
    titulo: "Desenvolvimento Mobile com React Native e Expo",
    palestrante: "Igor Guimarães",
    dia: 3,
    inicio: "10:00",
    fim: "11:00"
  },
  {
    id: 36,
    titulo: "O Poder do CSS Moderno: Grid, Subgrid e Container Queries",
    palestrante: "Larissa Manoela",
    dia: 3,
    inicio: "10:30",
    fim: "12:00"
  },
  {
    id: 37,
    titulo: "Design Systems Escaláveis: Do Figma ao Código",
    palestrante: "Raphael Veiga",
    dia: 3,
    inicio: "11:00",
    fim: "12:00"
  },
  {
    id: 38,
    titulo: "Acessibilidade Web na Prática: WCAG e Componentes ARIA",
    palestrante: "Sandra Annenberg",
    dia: 3,
    inicio: "11:00",
    fim: "12:30"
  },
  {
    id: 39,
    titulo: "GraphQL Subscriptions para Aplicações em Tempo Real",
    palestrante: "William Bonner",
    dia: 3,
    inicio: "14:00",
    fim: "15:00"
  },
  {
    id: 40,
    titulo: "Redis na Prática: Cache, Fila e Rate Limiting",
    palestrante: "Neymar da Silva",
    dia: 3,
    inicio: "14:00",
    fim: "15:30"
  },
  {
    id: 41,
    titulo: "Desenvolvimento Orientado a Testes (TDD) no Core do Negócio",
    palestrante: "Marta Vieira",
    dia: 3,
    inicio: "14:30",
    fim: "16:00"
  },
  {
    id: 42,
    titulo: "Domain-Driven Design (DDD): Modelando Software Complexo",
    palestrante: "Richarlison Andrade",
    dia: 3,
    inicio: "15:00",
    fim: "16:00"
  },
  {
    id: 43,
    titulo: "Microsserviços em Go: Velocidade e Simplicidade",
    palestrante: "Vinicius Jr.",
    dia: 3,
    inicio: "16:00",
    fim: "17:00"
  },
  {
    id: 44,
    titulo: "Do Monólito ao Microsserviço: Estratégias de Estrangulamento",
    palestrante: "Casemiro Santos",
    dia: 3,
    inicio: "16:00",
    fim: "17:30"
  },
  {
    id: 45,
    titulo: "Encerramento: O Próximo Nível da Sua Carreira em Dev",
    palestrante: "Filipe Deschamps",
    dia: 3,
    inicio: "17:00",
    fim: "18:00"
  }
];
