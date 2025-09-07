# 🚀 Habits API — Gerencie Hábitos e Produtividade

[![Node.js](https://img.shields.io/badge/Node.js-20.x-green?logo=node.js)](https://nodejs.org/)  
[![NestJS](https://img.shields.io/badge/NestJS-Framework-red?logo=nestjs)](https://nestjs.com/)  
[![Prisma](https://img.shields.io/badge/Prisma-ORM-blue?logo=prisma)](https://www.prisma.io/)  
[![PostgreSQL](https://img.shields.io/badge/Postgres-Database-blue?logo=postgresql)](https://www.postgresql.org/)  
[![Redis](https://img.shields.io/badge/Redis-Cache-red?logo=redis)](https://redis.io/)  
[![Docker](https://img.shields.io/badge/Docker-Ready-blue?logo=docker)](https://www.docker.com/)  

Uma API moderna para gerenciamento de hábitos e check-ins diários, construída com **NestJS + Prisma + PostgreSQL + Redis**.  
O projeto foi arquitetado para demonstrar **boas práticas de desenvolvimento backend**, **segurança**, **observabilidade** e **escalabilidade**.

---

## ✨ Principais Features
- **Autenticação JWT + Refresh Tokens** com suporte a **RBAC** (roles).
- **CRUD de hábitos e check-ins** com estatísticas de streaks.
- **Fila de jobs (Bull + Redis)** para lembretes assíncronos.
- **Documentação automática** com Swagger (OpenAPI).
- **Métricas Prometheus** e endpoint de **healthcheck**.
- **Rate limiting global** para proteção contra abuso.
- **Infra containerizada** com Docker (Postgres, Redis, Mailhog).
- **CI/CD com GitHub Actions** (lint, testes, build, migrations).
- **Prisma ORM** com migrations + seed inicial.

---

## ⚙️ Tecnologias
- **Backend:** NestJS (TypeScript)  
- **ORM:** Prisma  
- **Banco de Dados:** PostgreSQL  
- **Cache & Fila:** Redis + Bull  
- **Documentação:** Swagger + OpenAPI  
- **Testes:** Jest + Supertest  
- **Infra:** Docker & Docker Compose  
- **CI/CD:** GitHub Actions  
- **Observabilidade:** Prometheus + Grafana (extensível), Health endpoints  

---

## 🚀 Executando Localmente
### Pré-requisitos
- Node.js 20+
- Docker + Docker Compose

### Passos
```bash
# Clone o repositório
git clone https://github.com/eduardojanegitz/api-habits.git
cd api-habits

# Crie seu .env
cp .env.example .env

# Suba a infra
cd docker && docker compose up -d && cd ..

# Gere cliente e rode migrações
npx prisma generate
npx prisma migrate dev

# Rode a API
npm run start:dev
```

---

## Endpoints principais

- Swagger UI → http://localhost:3000/docs
- Healthcheck → http://localhost:3000/health
- Métricas Prometheus → http://localhost:3000/metrics
- Mailhog (visualizar e-mails) → http://localhost:8025

---

## 📊 Fluxo básico

- POST /api/v1/auth/register → cria usuário
- POST /api/v1/auth/login → retorna access e refresh token
- POST /api/v1/habits → cria hábito
- POST /api/v1/checkins/:habitId → registra check-in
- GET /api/v1/stats/streak/:habitId → mostra streak atual

---

## ✅ Qualidade e Boas Práticas

- Arquitetura limpa (módulos bem definidos).
- Validações com class-validator.
- Guards e decorators para autenticação e autorização.
- Rate limiting nativo do NestJS.
- Seed inicial para demo rápida (npm run prisma:seed).
- Testes automatizados (unitários + e2e).
- CI/CD com pipeline configurado.

---

## 🔮 Possíveis Extensões

- Suporte a GraphQL além de REST.
- Webhooks para notificações externas.
- Multi-tenant (usuários por grupo/empresa).
- OpenTelemetry para tracing distribuído.

---

## 🧑‍💻 Autor
Desenvolvido por *Eduardo Alves* — Fullstack Developer & Software Architect
