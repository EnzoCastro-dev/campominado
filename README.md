# Campo Minado

Projeto feito para o desafio técnico FullStack Python.

## Stack

- Python
- FastAPI
- PostgreSQL
- SQLAlchemy
- HTML, CSS e JavaScript puro
- JWT
- bcrypt

## Como rodar

Crie o banco no PostgreSQL:

```sql
CREATE USER campo_user WITH PASSWORD '123456';
CREATE DATABASE campo_minado OWNER campo_user;
GRANT ALL PRIVILEGES ON DATABASE campo_minado TO campo_user;
```

Crie o arquivo `.env` com base no `.env.example`:

```env
DATABASE_URL=postgresql://campo_user:123456@localhost:5432/campo_minado
SECRET_KEY=campo_minado_dev_key_2026
```

Instale as dependências:

```bash
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip setuptools wheel
pip install -r requirements.txt
```

Rode a aplicação:

```bash
python3 -m uvicorn app.main:app --reload
```

Acesse:

```text
http://127.0.0.1:8000
```

## Telas

- `/login`
- `/`
- `/ranking`

## Endpoints

- `POST /auth/register`
- `POST /auth/login`
- `POST /scores`
- `GET /scores/ranking`

## Observações

O jogo permite os tamanhos 9x9, 16x16 e 30x16. Ao vencer, a pontuação é salva com o tempo e o tamanho do campo.
