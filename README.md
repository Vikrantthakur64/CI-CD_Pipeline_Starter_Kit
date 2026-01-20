# CI/CD Pipeline Starter Kit

## What this kit provides
- GitHub Actions CI & CD
- Docker-based deployment
- GitLab CI support
- Jenkins pipeline
- Makefile for local usage

## CI (Continuous Integration)
Runs on every push and pull request:
- Install dependencies
- Run tests
- Build application

## CD (Continuous Deployment)
Runs on main branch:
- Build Docker image
- Run container

## Local Development
```bash
docker-compose up --build
```

## Makefile Usage
```bash
make install
make test
make build
make run
```
