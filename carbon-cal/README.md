# Calculadora de Emissões de CO₂

Projeto web estático criado para estimar as emissões de CO₂ de uma viagem e ajudar a comparar o impacto de diferentes meios de transporte. A aplicação roda diretamente no navegador, sem servidor próprio, banco de dados ou dependências externas.

**Acessar:** [Calculadora de emissões de CO₂](https://davidmduraes.github.io/DIO/)

## Como funciona

1. Informe a origem e o destino. A calculadora sugere cidades e preenche a distância quando a rota está cadastrada.
2. Se a rota não estiver disponível, selecione a opção para informar a distância manualmente.
3. Escolha bicicleta, carro, ônibus ou caminhão e calcule a emissão estimada para a viagem.
4. Consulte a comparação com os outros meios de transporte e a estimativa de créditos de carbono e custo.

O cálculo usa a distância e os fatores de emissão configurados em `js/config.js`. A lista de cidades e as distâncias conhecidas ficam em `js/routes-data.js`. Esses valores são estimativas definidas para o projeto e não substituem medições oficiais.

## Tecnologias e arquivos

- **HTML** define a estrutura e os campos da calculadora.
- **CSS** cuida do layout e da apresentação.
- **JavaScript** carrega as rotas, calcula as emissões, compara os transportes e mostra os resultados.
- `js/calculator.js` contém os cálculos; `js/ui.js` renderiza os resultados; `js/app.js` conecta a interface às funções.

## Executar localmente

Não é necessário instalar dependências nem compilar o projeto. Na raiz do repositório, inicie um servidor estático:

```powershell
py -m http.server 8080
```

Abra <http://localhost:8080/carbon-cal/> no navegador.

## Pull Requests e publicação

Para propor uma alteração, abra um Pull Request direcionado à branch `main`. O workflow de publicação não executa deploy em Pull Requests. Depois que as alterações forem mescladas, o GitHub Actions publica o conteúdo desta pasta no GitHub Pages quando o push à `main` inclui mudanças em `carbon-cal/` ou no workflow de publicação. O deploy também pode ser iniciado manualmente pela aba **Actions** do repositório.
