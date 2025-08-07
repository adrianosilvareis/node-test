# Desafio de código para engenheiro de backend sênior (Node.js / TypeScript / Java)

## Desafio de código

### Desafio: Construir um endpoint de API RESTful escalável e seguro com TypeScript e Node.js

**Cenário:**\
Você tem a tarefa de criar um ponto de extremidade de serviço de backend para um sistema simplificado de catálogo de produtos. O serviço deve expor uma API RESTful para:

* Criar um novo produto
* Recuperar um produto por ID
* Listar todos os produtos com suporte de paginação

Cada produto tem as seguintes propriedades:

* `id` (string, UUID)
* `nome` (string, obrigatório, comprimento mínimo 3)
* `description` (string, opcional)
* `preço` (número, obrigatório, > 0)
* `createdAt` (carimbo de data/hora ISO, gerado automaticamente)

### Requisitos:

1. **Implemente a API usando Node.js e TypeScript.**

2. Use **armazenamento na memória** (por exemplo, uma matriz) para armazenar produtos (não é necessário banco de dados).

3. Valide os dados de entrada rigorosamente (por exemplo, o preço deve ser positivo, o nome deve ter pelo menos 3 caracteres).

4. Implemente a paginação para o endpoint "listar todos os produtos" usando parâmetros de consulta:

* `page` (padrão 1)
* `limite` (padrão 10)

5. Certifique-se de que a API seja **segura em termos de tipo** e use interfaces/tipos TypeScript de forma eficaz.

6. Trate os erros com elegância e retorne mensagens e códigos de status HTTP apropriados.

7. Escreva pelo menos um **teste unitário** para a lógica de criação do produto usando uma estrutura de teste de sua escolha (por exemplo, Jest).

8. A API deve ser assíncrona e usar recursos modernos do ES6+ (async/await, funções de seta, desestruturação, etc.).

9. Documente brevemente os pontos de extremidade da API em comentários ou no estilo README.

### Bônus (opcional se o tempo permitir):

* Implementar higienização básica de entrada para evitar ataques de injeção.
* Adicione um middleware simples para registrar solicitações recebidas (método, URL, registro de data e hora).

### Entregas:

* Um único arquivo ou pequeno projeto com a implementação da API.
* Instruções sobre como executar a API e os testes localmente.
* Exemplos de comandos curl ou solicitações HTTP para testar os endpoints.

## Recursos externos

* Use **Node.js** (v14+) e **TypeScript** (v4+).

* Use **Express.js** ou qualquer estrutura HTTP mínima para Node.js (gratuita e de código aberto).

* Use **Jest** ou **Mocha** para testes (grátis e de código aberto).

* Não é necessário banco de dados externo nem serviços pagos.

* Você pode executar o código localmente ou em qualquer playground Node.js online, como:

* [Replit]( https://replit.com/languages/nodejs )
* [Falha]( https://glitch.com/ )
* [StackBlitz]( https://stackblitz.com/fork/node )