# Agente Gerenciador de Tarefas (Google ADK + Trello)

Agente de IA construído com **Google ADK** e integrado ao **Trello** (`py-trello`) para organizar tarefas diárias diretamente em um board chamado **`DIO`**.

## Funcionalidades

- Informar a data e hora atual automaticamente no início da conversa
- Adicionar novas tarefas (cards) na lista **A fazer** com título, descrição e prazo opcional
- Listar tarefas de todo o board ou filtradas por status (`todas`, `a fazer`, `em andamento`, `concluido`)
- Alterar o status de uma tarefa movendo o card entre as listas (**A fazer** → **Em andamento** → **Concluído**)
- Remover tarefas do board

## Estrutura da Pasta

```text
agent04/
├── README.md
├── requirements.txt
└── agenttaskmanager/
    ├── __init__.py
    ├── agent.py
    └── .env.example
```

## Pré-requisitos

- Python 3.10+
- Chave de API do Google Gemini (`GOOGLE_API_KEY`)
- Credenciais da API do Trello (`TRELLO_API_KEY`, `TRELLO_API_SECRET` e `TRELLO_TOKEN`)
- Um board no Trello chamado **`DIO`** com as listas **`A fazer`**, **`Em andamento`** e **`Concluído`**

## Como executar

1. Clone o repositório e acesse a pasta `agent04`:
   ```bash
   git clone https://github.com/davidmduraes/DIO.git
   cd DIO/agent04
   ```

2. Crie e ative o ambiente virtual:
   ```powershell
   py -m venv .lab-dio
   .\.lab-dio\Scripts\Activate.ps1
   ```

3. Instale as dependências:
   ```powershell
   pip install -r requirements.txt
   ```

4. Crie o arquivo `.env` dentro de `agent04/agenttaskmanager/` usando o modelo `.env.example` e preencha suas chaves:
   ```env
   GOOGLE_GENAI_USE_ENTERPRISE=0
   GOOGLE_API_KEY=sua_google_api_key_aqui
   TRELLO_API_KEY=sua_trello_api_key_aqui
   TRELLO_API_SECRET=seu_trello_api_secret_aqui
   TRELLO_TOKEN=seu_trello_token_aqui
   ```

5. Inicie o agente (a partir da pasta `agent04`):
   - **Interface web:**
     ```powershell
     adk web .
     ```
   - **Terminal:**
     ```powershell
     adk run agenttaskmanager
     ```
