# Roadmap Exponencial: C# & .NET (Guia Didático Completo + Ramificações)

> **Como usar este documento:**\
> Este arquivo foi projetado para ser tanto uma **base de conhecimento viva no Obsidian/Markdown** quanto a **fonte de dados principal de um site em formato de linha do tempo**.
>
> * Não há prazo fixo: o aprendizado é contínuo e em curva exponencial.
> * Cada **Parte** da espinha dorsal aprofunda a linguagem C# e o ecossistema .NET.
> * Cada **Ramificação (`↳`)** nasce no exato momento em que o C#/.NET pede aquele conhecimento paralelo — explicando aquela matéria **desde o absoluto zero** (o que é, para que serve, conceitos passo a passo e vídeos de apoio).
> * Ao final de cada Parte estão os **enunciados** dos exercícios (fáceis e médios) e o **projeto de fechamento**.

---

## Sumário da Jornada

* **Parte 1 — Reforço Estrutural & Orientação a Objetos em C#**
  * `↳` **Ramificação 1A:** Git & Fluxo de Trabalho
* **Parte 2 — Genéricos, Coleções Avançadas & Programação Funcional no C#**
  * `↳` **Ramificação 2A:** SQL & Modelagem de Dados
* **Parte 3 — Assincronismo, Concorrência & Performance de Base**
* **Parte 4 — Web APIs com ASP.NET Core & Entity Framework Core**
  * `↳` **Ramificação 4A:** O que é uma API & Protocolo HTTP
  * `↳` **Ramificação 4B:** Autenticação, Autorização & JWT
  * `↳` **Ramificação 4C:** Testes Automatizados (xUnit & Moq)
  * `↳` **Ramificação 4D:** Docker & Containerização
* **Parte 5 — Arquitetura, Escalabilidade & Produção**
  * `↳` **Ramificação 5A:** Arquitetura de Software (Layered, Clean & DDD)
  * `↳` **Ramificação 5B:** Caching (Redis) & Mensageria (RabbitMQ)
  * `↳` **Ramificação 5C:** Observabilidade (Logs, Métricas & Health Checks)
  * `↳` **Ramificação 5D:** CI/CD & Deploy

---

# Parte 1 — Reforço Estrutural & Orientação a Objetos em C#

> **Objetivo da Parte 1:** Consolidar o alicerce real da linguagem C# para parar de apenas "fazer o código funcionar" e passar a modelar software sustentável, seguro contra nulos e fiel ao jeito moderno do .NET.

---

### 1.1 Tipos de Valor vs. Tipos de Referência (Stack vs. Heap)

Em C#, todo tipo pertence a uma de duas famílias fundamentais: **Value Types** (tipos de valor) ou **Reference Types** (tipos de referência). Entender isso evita bugs sutis onde você altera um objeto em um lugar e ele muda magicamente em outro.

* **Stack (Pilha):** É uma região pequena e extremamente rápida da memória onde ficam variáveis locais, parâmetros de métodos e **tipos de valor** (`int`, `double`, `bool`, `DateTime`, `struct`, `enum`). Quando você copia um `int` de `a` para `b`, o valor inteiro é **clonado**.
* **Heap (Monte):** É uma região maior e dinâmica da memória gerenciada pelo *Garbage Collector* (GC). **Tipos de referência** (`class`, `string`, `array`, `delegate`, `record class`) armazenam o **objeto real** no Heap, enquanto a variável na Stack guarda apenas o **endereço de memória (ponteiro)** para lá. Se você faz `var p2 = p1;`, ambos apontam para o mesmo objeto no Heap.
* **`class` vs. `struct` vs. `record`:**
  * **`class`:** Tipo de referência. Identidade por referência (duas instâncias com os mesmos dados são consideradas diferentes por padrão). Ideal para entidades com comportamento e ciclo de vida (ex.: `Pedido`, `Usuario`).
  * **`struct`:** Tipo de valor. Cópia por valor. Ideal para estruturas pequenas e imutáveis que representam apenas dados matemáticos ou de medida (ex.: `Point`, `CorRGB`).
  * **`record`:** Introduzido no C# 9, é feito para **dados imutáveis** e **igualdade por valor** (`p1 == p2` compara as propriedades, não o endereço de memória). Além disso, já vem com `ToString()` legível e suporte à expressão `with` para clonar alterando só um campo.

```csharp
// Exemplo: class vs record
public class PessoaClass
{
    public string Nome { get; set; } = string.Empty;
}

public record PessoaRecord(string Nome, int Idade);

var c1 = new PessoaClass { Nome = "Ana" };
var c2 = new PessoaClass { Nome = "Ana" };
Console.WriteLine(c1 == c2); // False (endereços diferentes no Heap)

var r1 = new PessoaRecord("Ana", 25);
var r2 = new PessoaRecord("Ana", 25);
Console.WriteLine(r1 == r2); // True (igualdade por valor)

var r3 = r1 with { Idade = 26 }; // Cria uma NOVA cópia alterando só Idade
```

**Vídeos de apoio:**

* [Entenda Gerenciamento de Memória em C# (heap vs stack) — Giaretta](http://www.youtube.com/watch?v=h_IzKc9-Z2k)
* [Records no C# | Desvendando o Poder que um Record tem — Giaretta](http://www.youtube.com/watch?v=AuEbExQsC9g)
* [Class, Struct or Record - Which Should You Choose? (EN) — Bald. Bearded. Builder.](http://www.youtube.com/watch?v=HAybBV-A1Gg)

---

### 1.2 Encapsulamento e Modelagem Moderna

Encapsulamento não é apenas criar `get; set;` em tudo. É **proteger as regras de negócio (invariantes)** de um objeto para que ele nunca entre em um estado inválido.

* **Propriedades com `init`:** Permite definir o valor apenas na inicialização do objeto (`new Produto { Nome = "Teclado" }`), tornando-o imutável depois.
* **Modificador `required`:** Obriga o compilador a exigir que a propriedade seja preenchida na criação do objeto, evitando esquecimentos em DTOs e entidades.
* **Construtores Primários (C# 12+):** Reduzem código repetitivo permitindo declarar parâmetros direto na assinatura da classe.
* **`private set`:** Impede que código externo altere diretamente uma propriedade crítica (como `Saldo`). A mudança só acontece através de métodos com validação (como `Sacar(decimal valor)`).
* **File-scoped namespaces:** Usar `namespace MeuProjeto.Dominio;` sem chaves economiza um nível inteiro de indentação em todos os arquivos.

```csharp
namespace MeuProjeto.Dominio;

public class ContaBancaria(string titular, decimal saldoInicial)
{
    public string Titular { get; init; } = titular;
    public decimal Saldo { get; private set; } = saldoInicial;

    public void Depositar(decimal valor)
    {
        if (valor <= 0) throw new ArgumentException("Valor deve ser positivo.");
        Saldo += valor;
    }
}
```

---

### 1.3 Abstração, Herança e Polimorfismo

* **Abstração (`abstract`):** Modela um conceito genérico que não faz sentido ser instanciado sozinho (ex.: `Pagamento`), definindo o que todas as classes filhas precisam fazer.
* **Herança (`:`):** Permite reaproveitar código e comportamento em uma relação **"é um"** (`Pix : Pagamento`). Em C#, uma classe só pode herdar de **uma** única classe base.
* **Polimorfismo (`virtual` / `override` / `sealed`):** Permite tratar objetos diferentes através do mesmo tipo base, mas executando comportamentos específicos em tempo de execução.
  * `virtual`: a classe base oferece uma implementação padrão, mas autoriza filhas a sobrescreverem.
  * `override`: a classe filha substitui o comportamento.
  * `sealed`: impede que outras classes continuem herdando dela (bom para segurança e até pequenas otimizações de performance do compilador JIT).
* **Composição vs. Herança:** Prefira **composição** ("tem um") a heranças profundas. Cadeias longas de herança geram acoplamento rígido e difícil de manter.

---

### 1.4 Interfaces e Contratos

Uma **interface** (`interface IExemplo`) é um contrato puro: ela diz **o que** uma classe deve fazer, sem dizer **como** fazer.

* **Por que é essencial no .NET?** Porque **Injeção de Dependência**, **Testes Unitários (Mocks)** e **Clean Architecture** dependem inteiramente de interfaces. Em vez de sua classe depender diretamente de `SqlServerRepositorio`, ela depende de `IRepositorio`.
* **Múltiplas interfaces:** Uma classe só pode herdar de 1 classe base, mas pode implementar **quantas interfaces precisar**.
* **Implementação explícita:** Útil quando duas interfaces implementadas pela mesma classe possuem métodos com o mesmo nome.

---

### 1.5 Tratamento de Exceções e Fluxo Seguro

Exceções (`throw new ...`) são caras computacionalmente e devem ser usadas para **situações verdadeiramente excepcionais** (banco caiu, arquivo sumiu), e **não** para controlar fluxo normal de negócio (ex.: "usuário digitou senha errada" ou "CPF inválido").

* **`try / catch / finally`:** Capture sempre exceções específicas primeiro (`catch (IOException ex)`), e nunca engula uma exceção com um `catch` vazio.
* **`TryParse`:** Prefira `int.TryParse(texto, out var numero)` a `int.Parse(texto)` dentro de `try/catch`.
* **Introdução ao Padrão *Result*:** Em vez de lançar exceção para erros esperados, retorne um objeto `Result<T>` indicando `IsSuccess`, `Value` e `Error`. Isso deixa o fluxo explícito e muito mais performático.

```csharp
public record Result<T>(bool IsSuccess, T? Value, string? Error)
{
    public static Result<T> Ok(T value) => new(true, value, null);
    public static Result<T> Fail(string error) => new(false, default, error);
}
```

---

### 1.6 Nullable Reference Types & Pattern Matching

O erro mais famoso da programação (`NullReferenceException`) acontece quando você tenta acessar um método ou propriedade de algo que é `null`.

* **Nullable Reference Types (`<Nullable>enable</Nullable>`):** O compilador passa a diferenciar `string` (não deveria ser nula) de `string?` (pode ser nula) e emite avisos antes de você rodar o programa.
* **Operadores de segurança:**
  * `?.` (*null-conditional*): `cliente?.Endereco?.Cidade`
  * `??` (*null-coalescing*): `nome ?? "Visitante"`
* **Pattern Matching & `switch` expressions:** Permitem testar tipo, valor e propriedades de forma muito mais legível que longos blocos de `if/else`.

```csharp
public decimal CalcularDesconto(object cliente) => cliente switch
{
    PessoaFisica { EhVip: true } => 0.15m,
    PessoaFisica => 0.05m,
    PessoaJuridica { FaturamentoAnual: > 1_000_000 } => 0.20m,
    _ => 0m
};
```

---

### Exercícios & Projeto — Parte 1

* **Fácil 1:** Crie um `record` chamado `Produto` com `Id`, `Nome` e `Preco`. Instancie dois produtos iguais, compare-os com `==`, e crie um terceiro usando `with` para aplicar 10% de desconto. Imprima os resultados.
* **Fácil 2:** Modele uma classe `Temperatura` usando *switch expression* com *pattern matching* que classifique um valor `double` em "Congelante", "Frio", "Agradável", "Quente" ou "Extremo".
* **Médio 1:** Modele um sistema de **Meios de Pagamento** usando uma classe abstrata `Pagamento` e uma interface `IReembolsavel`. Implemente `CartaoCredito` (reembolsável), `Pix` (reembolsável) e `Boleto` (não reembolsável). Use polimorfismo para processar uma lista de pagamentos.
* **Médio 2:** Implemente uma classe `CadastroService` que valide nome, e-mail e idade retornando `Result<Usuario>` em vez de lançar exceções para erros de validação.
* **Projeto de Fechamento da Parte 1 — Sistema Bancário de Console (Domínio Rico):**\
  Construa uma aplicação de console que modele **Contas (Corrente e Poupança)**, **Clientes** e **Transações (Depósito, Saque, Transferência)**. Aplique encapsulamento (`private set`), validação via padrão `Result`, polimorfismo para regras de tarifa/rendimento diferentes entre contas e uma interface `IGeradorExtrato` com implementação para saída formatada no console.

---

## ↳ Ramificação 1A: Git & Fluxo de Trabalho

* **Gatilho:** Quando o código da Parte 1 passar a ter múltiplas classes e refatorações.
* **O que é:** Um sistema de controle de versão distribuído que registra o histórico completo das alterações feitas em um projeto ao longo do tempo.
* **Para que serve:** Permitir experimentar mudanças sem medo de quebrar o que funciona, voltar para versões anteriores se algo der errado e colaborar com outras pessoas sem sobrescrever arquivos.

### Trilha do Zero ao Intermediário

1. **Repositório Local vs. Remoto:**
   * Um repositório local é a pasta oculta `.git` no seu computador que guarda todo o histórico. O remoto (ex.: GitHub) é a cópia na nuvem.
   * Comandos iniciais: `git init`, `git clone <url>`, `git status`.
2. **Ciclo de Salvamento (Working Directory → Staging → Commit):**
   * `git add .` (ou arquivo específico) coloca as mudanças na área de preparação (*Staging Area*).
   * `git commit -m "feat: adiciona calculo de desconto"` salva uma foto permanente daquele estado.
   * **Mensagens Semânticas (Conventional Commits):** `feat:`, `fix:`, `refactor:`, `docs:`, `test:`.
   * **`.gitignore`:** Arquivo que impede que pastas geradas (`bin/`, `obj/`, `.vs/`, segredos) sejam enviadas ao Git.
3. **Branches e Isolamento de Features:**
   * Nunca desenvolva tudo direto na `main`. Crie uma branch separada para cada funcionalidade: `git switch -c feat/sistema-pagamento`.
   * Ao terminar, volte para a `main` (`git switch main`) e una as alterações com `git merge feat/sistema-pagamento`.
4. **Resolução de Conflitos de Merge:**
   * Acontece quando duas branches editam a mesma linha do mesmo arquivo. O Git marca os trechos com `<<<<<<<`, `=======` e `>>>>>>>` para você escolher o código correto, remover os marcadores e fazer um novo commit.
5. **Sincronização Remota e Pull Requests (PRs):**
   * `git push -u origin <branch>` envia suas alterações; `git fetch` verifica novidades sem misturar; `git pull` baixa e já faz merge.
   * No GitHub, um **Pull Request** é o pedido formal para revisar e incorporar sua branch na `main`.
6. **Boas Práticas Essenciais:**
   * `git stash` guarda mudanças inacabadas temporariamente para trocar de branch sem commitar código quebrado.
   * `git revert <hash>` desfaz um commit criando um novo commit inverso (seguro para histórico compartilhado).

**Vídeos de apoio:**

* [Aprenda Git e GitHub em 5 minutos — Igor Mucharski](http://www.youtube.com/watch?v=-l4Aa8wef8s)
* [Tutorial GitHub para Iniciantes | Como usar o GitHub — Alexandre Leutz](http://www.youtube.com/watch?v=BUGZZaChiYw)

---

# Parte 2 — Genéricos, Coleções Avançadas & Programação Funcional no C#

> **Objetivo da Parte 2:** Dominar as estruturas que diferenciam quem só escreve código repetitivo de quem escreve código reutilizável, expressivo e performático em C#.

---

### 2.1 Generics (`<T>`)

Generics permitem escrever classes, interfaces e métodos que funcionam com **qualquer tipo de dado**, mantendo **segurança de tipo em tempo de compilação** (sem precisar usar `object` e ficar fazendo conversões perigosas/casting).

* **Restrições (`where T : ...`):** Você pode limitar o que `T` pode ser:
  * `where T : class` (apenas tipos de referência)
  * `where T : struct` (apenas tipos de valor)
  * `where T : new()` (precisa ter construtor sem parâmetros)
  * `where T : IEntidade` (precisa implementar determinada interface)

```csharp
public interface IEntidade { Guid Id { get; } }

public class RepositorioEmMemoria<T> where T : class, IEntidade
{
    private readonly List<T> _itens = [];

    public void Adicionar(T item) => _itens.Add(item);
    public T? BuscarPorId(Guid id) => _itens.FirstOrDefault(x => x.Id == id);
}
```

**Vídeo de apoio:**

* [C# Generics - Aqui você aprenderá definitivamente — C# Prático](http://www.youtube.com/watch?v=HexgKTZ1UiE)

---

### 2.2 Estruturas de Dados na Prática e Big-O Básico

Escolher a coleção errada é uma das causas mais comuns de lentidão silenciosa.

| Coleção | Como funciona | Busca | Quando usar |
| :--- | :--- | :--- | :--- |
| **`List<T>`** | Array dinâmico indexado | $O(n)$ (por valor) / $O(1)$ (por índice) | Lista ordenada geral, percorrer itens |
| **`Dictionary<TKey, TValue>`** | Tabela hash (Chave → Valor) | $O(1)$ em média | Buscar rápido por ID, CPF, código |
| **`HashSet<T>`** | Conjunto sem duplicatas | $O(1)$ em média | Garantir unicidade, verificar se "contém" |
| **`Queue<T>`** | Fila (FIFO — primeiro que entra, sai) | $O(1)$ enfileirar/desenfileirar | Processamento em ordem de chegada |
| **`Stack<T>`** | Pilha (LIFO — último que entra, sai) | $O(1)$ empilhar/desempilhar | Histórico de desfazer (Undo), navegação |

---

### 2.3 Iteradores e Contratos de Coleção

Entender a hierarquia de interfaces evita erros de performance e de arquitetura:

* **`IEnumerable<T>`:** Contrato mais simples — permite apenas **percorrer** os dados para frente (somente leitura). Em LINQ para objetos na memória, ele usa **execução adiada (*deferred execution*)**.
* **`ICollection<T>`:** Herda de `IEnumerable<T>` e adiciona `Count`, `Add()`, `Remove()`.
* **`IList<T>`:** Herda de `ICollection<T>` e adiciona acesso por índice (`lista[0]`).
* **`IQueryable<T>`:** Herda de `IEnumerable<T>`, mas representa uma **árvore de expressão** traduzida para SQL pelo Entity Framework Core antes de ir para o banco!
* **`yield return`:** Permite criar métodos iteradores que devolvem um item por vez sob demanda, sem carregar milhões de registros na memória de uma vez só.

---

### 2.4 Delegates, `Action`, `Func` e `Predicate`

Um **delegate** é um tipo que guarda a **referência para um método**. Isso permite passar funções como parâmetros para outras funções (base da programação funcional).

Para não ficar declarando delegates manualmente o tempo todo, o .NET já oferece três tipos prontos:

* **`Action<T>`:** Recebe parâmetros e **não retorna nada** (`void`). Ex.: `Action<string> log = Console.WriteLine;`
* **`Func<T, TResult>`:** Recebe parâmetros e **retorna um valor** (o último tipo genérico é sempre o retorno). Ex.: `Func<int, int, int> somar = (a, b) => a + b;`
* **`Predicate<T>`:** Recebe um parâmetro e retorna sempre `bool`.

---

### 2.5 Expressões Lambda, Closures e Events

* **Lambda (`=>`):** Forma enxuta de escrever uma função anônima: `x => x * 2`.
* **Closure:** Quando uma lambda captura uma variável declarada fora dela (cuidado ao usar closures dentro de loops em versões antigas ou código assíncrono).
* **Events (`event`):** Um mecanismo seguro baseado em delegates que implementa o padrão **Observer** (um objeto avisa vários outros inscritos quando algo acontece, ex.: `PedidoFinalizado`).

**Vídeo de apoio:**

* [C# - O poder dos delegates e eventos — Jose Carlos Macoratti](http://www.youtube.com/watch?v=oUBP0zWOGG0)

---

### 2.6 LINQ (Language Integrated Query)

O LINQ permite consultar e transformar qualquer coleção (ou banco de dados) de forma declarativa, encadeando métodos:

* **Filtros:** `Where`, `OfType`
* **Projeção/Transformação:** `Select`, `SelectMany` (achatar listas dentro de listas)
* **Agrupamento e Junção:** `GroupBy`, `Join`
* **Agregação:** `Count`, `Sum`, `Average`, `Min`, `Max`, `Aggregate`
* **Verificação e Seleção Única:** `Any`, `All`, `FirstOrDefault`, `SingleOrDefault`
* **Materialização (quando realmente executa):** `ToList()`, `ToArray()`, `ToDictionary()`, `Count()`, `FirstOrDefault()` ou um `foreach`.

```csharp
var resumoPorCategoria = produtos
    .Where(p => p.Ativo)
    .GroupBy(p => p.Categoria)
    .Select(g => new
    {
        Categoria = g.Key,
        TotalItens = g.Count(),
        ValorMedio = g.Average(p => p.Preco)
    })
    .OrderByDescending(x => x.ValorMedio)
    .ToList();
```

**Vídeo de apoio:**

* [Desvendando o PODER do LINQ em C# — Giaretta](http://www.youtube.com/watch?v=5qpXQIlL2Wc)

---

### 2.7 Extension Methods

Métodos de extensão permitem adicionar novos métodos a tipos existentes (até mesmo `string`, `int` ou classes de bibliotecas externas) **sem alterar o código original**. Basta criar uma `static class` com um `static` method usando `this` no primeiro parâmetro.

```csharp
public static class StringExtensions
{
    public static string Truncar(this string texto, int tamanhoMaximo)
        => texto.Length <= tamanhoMaximo ? texto : $"{texto[..tamanhoMaximo]}...";
}
// Uso: "Texto muito longo".Truncar(10);
```

---

### Exercícios & Projeto — Parte 2

* **Fácil 1:** Crie um `Extension Method` para `string` chamado `EhPalindromo()` e outro para `decimal` chamado `ParaReais()` que retorne o valor formatado em moeda brasileira.
* **Fácil 2:** Dado um array de palavras, use `Dictionary<string, int>` para contar a frequência de cada palavra em $O(n)$ (sem usar `Count()` dentro de loop).
* **Médio 1:** Construa uma classe genérica `CacheEmMemoria<TChave, TValor>` usando `Dictionary`, com métodos `Adicionar`, `ObterOuCriar(TChave chave, Func<TValor> fabrica)` e `Remover`.
* **Médio 2:** Crie um simulador de atendimento com `Queue<Cliente>` e um histórico de ações com `Stack<string>` (permitindo desfazer a última operação).
* **Projeto de Fechamento da Parte 2 — Motor de Análise de Vendas em Memória:**\
  Crie uma aplicação que gere/leia uma lista de vendas (com produto, categoria, cliente, região, data e valor) e use **LINQ**, **Generics**, **Delegates (`Func`/`Action`)** e **`yield return`** para gerar relatórios: Top 5 produtos, faturamento por região/mês, ticket médio, busca por CPF em $O(1)$ usando `Dictionary` e sistema de filtros dinâmicos recebendo `Func<Venda, bool>`.

---

## ↳ Ramificação 2A: SQL & Modelagem de Dados

* **Gatilho:** Logo após dominar `Join`, `GroupBy` e projeções no LINQ.
* **O que é:** Uma linguagem declarativa (*Structured Query Language*) usada para estruturar, consultar e manipular dados em bancos de dados relacionais (PostgreSQL, SQL Server, MySQL).
* **Para que serve:** Persistir dados com integridade e segurança fora da memória da aplicação, evitando perda de informações quando o programa fecha e permitindo buscas rápidas em milhões de registros.

### Trilha do Zero ao Intermediário

1. **O que é um Banco Relacional:**
   * **Tabela** (como uma planilha/entidade), **Linha/Registro** (um objeto), **Coluna/Campo** (uma propriedade com tipo rígido: `INT`, `VARCHAR`, `DECIMAL`, `TIMESTAMP`, `UUID`).
   * **Chave Primária (PK):** Identificador único de cada linha.
   * **Chave Estrangeira (FK):** Coluna que referencia a PK de outra tabela, garantindo que não existam registros "órfãos".
2. **Relacionamentos & Modelagem (MER/DER):**
   * **1:1 (Um para Um):** Ex.: `Usuario` ↔ `Perfil`.
   * **1:N (Um para Muitos):** Ex.: `Cliente` ↔ `Pedidos` (a FK fica sempre no lado N).
   * **N:N (Muitos para Muitos):** Ex.: `Aluno` ↔ `Curso` (exige uma tabela intermediária, ex.: `Matriculas`).
3. **Normalização Essencial:**
   * **1FN:** Sem campos multivalorados (nunca salve `"azul, vermelho, verde"` numa única coluna de texto).
   * **2FN:** Todo campo não-chave depende da chave primária inteira.
   * **3FN:** Sem dependências transitivas (não repita o nome da cidade e estado em toda linha de pedido se já existe `ClienteId`).
4. **CRUD em SQL e Filtros:**
   * `INSERT INTO`, `SELECT ... FROM ... WHERE`, `UPDATE ... SET ... WHERE`, `DELETE FROM ... WHERE`. *(Nunca esqueça o `WHERE` no `UPDATE`/`DELETE`!)*
   * Agrupamento e ordenação: `ORDER BY`, `GROUP BY`, `HAVING` (filtro *depois* do agrupamento).
5. **Junções (JOINs) e Subqueries:**
   * **`INNER JOIN`:** Retorna apenas registros que têm correspondência nas duas tabelas.
   * **`LEFT JOIN`:** Retorna todos da tabela da esquerda, mesmo sem correspondência na direita (`NULL`).
   * **`RIGHT JOIN` / `FULL JOIN`** e subconsultas com `EXISTS` / `IN`.
6. **Índices e Transações (ACID):**
   * **Índice:** Como o índice remissivo de um livro. Acelera drasticamente `SELECT`/`WHERE`/`JOIN`, mas deixa `INSERT`/`UPDATE` ligeiramente mais lentos porque o índice também precisa ser atualizado.
   * **Transações (`BEGIN`, `COMMIT`, `ROLLBACK`):** Garantem **ACID** (Atomicidade, Consistência, Isolamento, Durabilidade) — ou todas as operações dão certo (ex.: debitar de A e creditar em B), ou nenhuma é aplicada.

**Vídeos de apoio:**

* [Curso Completo de SQL com SQL Server para Iniciantes — Bóson Treinamentos](http://www.youtube.com/watch?v=KOhd3R5kLks)
* [Curso Completo de SQL com PostgreSQL - Do Zero ao Avançado — Stack Mobile](http://www.youtube.com/watch?v=9cAKQWodpvM)

---

# Parte 3 — Assincronismo, Concorrência & Performance de Base

> **Objetivo da Parte 3:** Entender o que acontece por baixo dos panos quando o código espera banco de dados, disco ou requisições HTTP — e evitar os erros que derrubam APIs sob carga.

---

### 3.1 Síncrono vs. Assíncrono vs. Paralelo

* **Síncrono:** A thread fica **bloqueada** esperando a operação terminar (desperdiça recurso enquanto espera o banco responder).
* **Assíncrono (I/O-bound):** A thread inicia a chamada (rede, banco, arquivo) e é **devolvida ao ThreadPool** para atender outras requisições enquanto o sistema operacional aguarda a resposta. É a chave para escalabilidade em APIs web!
* **Paralelo (CPU-bound):** Múltiplas threads/núcleos da CPU executam cálculos pesados **ao mesmo tempo** (ex.: processamento de imagem, criptografia).

---

### 3.2 `Task`, `Task<T>` e `ValueTask<T>`

* **`async` e `await`:** Não criam uma nova thread! Por baixo dos panos, o compilador transforma seu método em uma **State Machine** (máquina de estados) que salva o ponto onde parou e retoma quando a `Task` termina.
* **`Task` / `Task<T>`:** Representa uma operação futura (com ou sem retorno). Evite `async void` (exceto em event handlers), pois exceções não podem ser capturadas corretamente.
* **`ValueTask<T>`:** Uma alternativa em `struct` que evita alocar memória no Heap quando o resultado costuma estar disponível imediatamente (ex.: leitura de cache).

**Vídeos de apoio:**

* [Async/Await no C# | Como melhorar a performance do seu código? — Giaretta](http://www.youtube.com/watch?v=_rvVFgRWSX4)
* [Deep .NET: Writing async/await from scratch in C# (EN) — dotnet](http://www.youtube.com/watch?v=R-z2Hv-7nxk)

---

### 3.3 `CancellationToken`

Se o usuário fecha o navegador ou cancela uma requisição HTTP demorada, seu servidor não deveria continuar gastando CPU e banco de dados à toa. O `CancellationToken` propaga esse sinal de cancelamento cooperativo por toda a cadeia `async/await` (inclusive para o EF Core e `HttpClient`).

---

### 3.4 Concorrência e Thread-Safety

* **`Task.WhenAll`:** Dispara várias tarefas independentes em paralelo e aguarda **todas** terminarem (tempo total = a mais lenta, não a soma de todas).
* **`Task.WhenAny`:** Continua assim que a **primeira** terminar (útil para *timeouts* ou *fallback*).
* **Deadlocks comuns:** Nunca chame `.Result` ou `.Wait()` em código assíncrono em aplicações com contexto de sincronização. Use sempre *async all the way*.
* **Thread-Safety:** Coleções comuns (`List<T>`, `Dictionary<TKey, TValue>`) **não** são seguras para escrita simultânea por várias threads. Para concorrência use `ConcurrentDictionary<TKey, TValue>`, `lock` (código síncrono) ou `SemaphoreSlim` (código assíncrono).

---

### 3.5 Noções de Memória & Garbage Collector (GC)

O **Garbage Collector** libera automaticamente objetos que não têm mais referências no Heap, dividindo-os em 3 gerações:

* **Gen 0:** Objetos recém-criados e curtos (coletados rápido e frequentemente).
* **Gen 1:** Sobreviveram a uma coleta da Gen 0 (zona de transição).
* **Gen 2:** Objetos de vida longa e objetos grandes (LOH). Coletas aqui são mais caras.
* **`IDisposable` e `using`:** Recursos *não gerenciados* (conexões de banco, streams de arquivo, sockets HTTP) não dependem só do GC — devem ser liberados explicitamente com `using var stream = ...;`.

---

### 3.6 Introdução a `Span<T>` e `Memory<T>`

Manipular strings com `Substring()` cria várias cópias novas na memória (alocações no Heap). `Span<T>` (Stack) e `Memory<T>` (compatível com `async/await`) permitem criar "janelas" (fatias) sobre um bloco de memória já existente **sem alocar nada novo**.

---

### Exercícios & Projeto — Parte 3

* **Fácil 1:** Crie um método assíncrono que simule 3 chamadas de I/O de 2 segundos cada (`Task.Delay`). Meça o tempo com `Stopwatch` executando sequencialmente (`await` um por um) e depois com `Task.WhenAll`.
* **Fácil 2:** Implemente um loop assíncrono que aceita um `CancellationToken` e é cancelado automaticamente após 3 segundos usando `CancellationTokenSource(TimeSpan.FromSeconds(3))`.
* **Médio 1:** Use `SemaphoreSlim` para limitar a concorrência de 20 tarefas assíncronas simultâneas para que apenas 3 executem por vez.
* **Médio 2:** Escreva um parser de uma string CSV grande comparando o uso de `Split`/`Substring` vs. `ReadOnlySpan<char>`.
* **Projeto de Fechamento da Parte 3 — Downloader / Agregador Assíncrono:**\
  Construa uma ferramenta de console que receba uma lista de URLs (ou tarefas simuladas), baixe/processe com limite máximo de concorrência (`SemaphoreSlim`), suporte cancelamento via `Ctrl+C` (`CancellationToken`), use `ConcurrentDictionary` para registrar status/tempo de cada item e gere um resumo final.

---

# Parte 4 — Web APIs com ASP.NET Core & Entity Framework Core

> **Objetivo da Parte 4:** Juntar toda a base da linguagem para construir serviços HTTP reais, desacoplados, validados e persistidos em banco de dados relacional.

*(Antes de codar o primeiro endpoint, faça a **Ramificação 4A: API & HTTP** abaixo.)*

---

## ↳ Ramificação 4A: O que é uma API & Protocolo HTTP

* **Gatilho:** Antes de escrever o primeiro Controller ou Minimal API.
* **O que é:** Uma interface de comunicação (*Application Programming Interface*) que define um contrato para que dois sistemas troquem dados pela rede.
* **Para que serve:** Permitir que um front-end (React, Vue, HTML/JS), um aplicativo mobile ou outro servidor consuma regras de negócio e dados sem acessar diretamente o banco ou o código interno.

### Trilha do Zero ao Intermediário

1. **Modelo Cliente-Servidor:** O cliente faz uma *Request* (requisição) e o servidor devolve uma *Response* (resposta).
2. **Verbos HTTP e Semântica REST:**
   * `GET`: Buscar/ler dados (não altera estado).
   * `POST`: Criar novo recurso.
   * `PUT`: Atualizar recurso substituindo-o por completo.
   * `PATCH`: Atualizar parcialmente.
   * `DELETE`: Remover recurso.
3. **Status Codes Essenciais:**
   * **2xx (Sucesso):** `200 OK`, `201 Created`, `204 No Content`.
   * **3xx (Redirecionamento):** `301`, `304`.
   * **4xx (Erro do Cliente):** `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `409 Conflict`, `422 Unprocessable Entity`.
   * **5xx (Erro do Servidor):** `500 Internal Server Error`, `503 Service Unavailable`.
4. **Headers e JSON:** Cabeçalhos carregam metadados (`Authorization`, `Content-Type: application/json`). O corpo (Body) geralmente trafega em **JSON**.
5. **Versionamento, Paginação e OpenAPI/Swagger:** Nunca devolva 100.000 registros de uma vez; use `page` e `pageSize`. Documente a API automaticamente com Swagger / OpenAPI.

---

### 4.1 Ciclo de Vida no ASP.NET Core & Pipeline de Middlewares

* **`Program.cs`:** Onde você configura o container de serviços (`builder.Services`) e o pipeline HTTP (`app.Use...`).
* **Kestrel:** Servidor web multiplataforma ultrarrápido embutido no ASP.NET Core.
* **Middlewares:** São camadas pelas quais **toda requisição passa na ida e na volta** (ex.: logging → tratamento global de erros → HTTPS → CORS → autenticação → autorização → endpoint). A **ordem** em que você registra os middlewares importa!

---

### 4.2 Injeção de Dependência (DI) e Tempos de Vida

O ASP.NET Core já traz um container de DI nativo. Você registra a interface e a implementação em `Program.cs`, e o framework injeta automaticamente no construtor:

* **`Transient` (`AddTransient`):** Cria uma **nova instância toda vez** que alguém pede. Bom para serviços leves e sem estado.
* **`Scoped` (`AddScoped`):** Cria **uma instância por requisição HTTP**. É o padrão para `DbContext` e repositórios.
* **`Singleton` (`AddSingleton`):** Cria **uma única instância para toda a vida da aplicação**. Cuidado: nunca injete um serviço `Scoped` dentro de um `Singleton` (*captive dependency*).

---

### 4.3 Controllers vs. Minimal APIs, DTOs e Validação

* **Controllers:** Abordagem clássica orientada a classes (`[ApiController]`), excelente para organizar APIs grandes com filtros e convenções.
* **Minimal APIs:** Abordagem moderna e enxuta (`app.MapGet(...)`), com menor boilerplate e excelente performance.
* **DTOs (Data Transfer Objects):** Nunca exponha sua entidade de banco diretamente na API! Use `Request` e `Response` DTOs (geralmente `record`) para evitar *over-posting* e vazamento de dados sensíveis (como hash de senha).
* **Validação:** Valide entradas na borda com **Data Annotations** ou **FluentValidation**.

---

### 4.4 Configuração e Ambientes

* **`appsettings.json` e `appsettings.Development.json`:** Configurações hierárquicas.
* **Padrão `IOptions<T>`:** Faz binding fortemente tipado de uma seção JSON para uma classe C#.
* **Segredos:** **Nunca** commite senhas ou chaves no Git! Use `dotnet user-secrets` em desenvolvimento e variáveis de ambiente / cofre de segredos em produção.

---

### 4.5 Entity Framework Core (EF Core)

O EF Core é o ORM (Object-Relational Mapper) oficial do .NET: ele traduz suas classes C# e consultas LINQ em tabelas e SQL.

* **`DbContext` e `DbSet<T>`:** Representam a sessão com o banco e suas tabelas.
* **Code-First e Migrations:** Você modela as classes C#, configura chaves/relacionamentos/índices via **Fluent API** (`OnModelCreating`), e gera o script de banco com `dotnet ef migrations add Nome` e `dotnet ef database update`.
* **`AsNoTracking()`:** Em consultas **somente leitura**, desligue o rastreamento de mudanças para economizar memória e CPU.
* **Carregamento e o Problema `N+1`:** Use `.Include()` (*Eager Loading*) para trazer relacionamentos em uma única consulta SQL, evitando fazer 1 query para listar pedidos e mais N queries dentro de um loop.

**Vídeos de apoio:**

* [Como fazer uma API com ASP.NET, EF Core e SQLite — balta](http://www.youtube.com/watch?v=QzCSN9wN4JA)
* [Curso Completo | WEB API com .NET e SQL Server | CRUD + Repository Pattern — Crislaine D'Paula](http://www.youtube.com/watch?v=bnAuqSgmTyc)
* [\[CRUD\] Como fazer uma API com C# .NET, EF Core e MySQL — Gustavo Caetano](http://www.youtube.com/watch?v=iUAMr_ZF4qQ)

---

### 4.6 Tratamento Global de Erros (`IExceptionHandler` & `ProblemDetails`)

Em vez de espalhar `try/catch` em todos os endpoints, centralize o tratamento usando `IExceptionHandler` (.NET 8+) e devolva sempre o formato padronizado **RFC 7807 (`ProblemDetails`)** com `type`, `title`, `status` e `detail` (nunca vaze stack trace em produção!).

---

### 4.7 Consumo de APIs Externas (`HttpClientFactory`)

Nunca instancie `new HttpClient()` dentro de um `using` a cada requisição (isso causa *socket exhaustion*). Registre clientes tipados ou nomeados usando `builder.Services.AddHttpClient(...)` e combine com políticas de resiliência (retry, timeout, circuit breaker).

---

### Exercícios & Projeto — Parte 4

* **Fácil 1:** Crie uma Minimal API de **Lista de Tarefas (To-Do)** com CRUD completo em memória usando DTOs (`record`) e status codes REST corretos (`201 Created`, `404 Not Found`, `204 No Content`).
* **Fácil 2:** Adicione validação de entrada (ex.: título obrigatório, tamanho mínimo/máximo) e um middleware simples que registre no console o método, rota e tempo em ms de cada requisição.
* **Médio 1:** Evolua o CRUD para usar **EF Core + SQLite ou PostgreSQL**, configurando relacionamentos `1:N` (Categoria ↔ Tarefas) via Fluent API e aplicando Migrations.
* **Médio 2:** Adicione paginação (`page`, `pageSize`), filtros por query string, `AsNoTracking()` nas listagens e tratamento global de erros com `ProblemDetails`.
* **Projeto de Fechamento da Parte 4 — API de Gestão Financeira Pessoal:**\
  Construa uma Web API completa (usuários, contas/carteiras, categorias e lançamentos de receita/despesa) com EF Core, DTOs, FluentValidation, `ProblemDetails`, paginação, autenticação JWT (após a Ramificação 4B), testes unitários dos serviços (após 4C) e rodando em container com `docker-compose` (após 4D).

---

## ↳ Ramificação 4B: Autenticação, Autorização & JWT

* **Gatilho:** Assim que a primeira API com cadastro de usuários estiver funcionando.
* **O que é:** Autenticação é provar **quem você é**; Autorização é definir **o que você pode acessar**. O **JWT (JSON Web Token)** é um token compacto e assinado digitalmente que carrega essas informações.
* **Para que serve:** Proteger rotas privadas em APIs *stateless* (onde o servidor não precisa guardar sessões de usuários na memória).

### Trilha do Zero ao Intermediário

1. **401 vs. 403:**
   * `401 Unauthorized`: não autenticado (sem token ou token inválido/expirado).
   * `403 Forbidden`: autenticado, mas sem permissão/role para aquele recurso.
2. **Senhas Seguras:** **Nunca** salve senha em texto puro ou MD5/SHA1 simples. Use hash adaptativo com salt (BCrypt, Argon2 ou ASP.NET Core Identity).
3. **Anatomia de um JWT (`Header.Payload.Signature`):**
   * **Header:** algoritmo de assinatura (ex.: `HS256`).
   * **Payload:** *Claims* (ex.: `sub`, `email`, `role`, `exp`). **Atenção:** o payload é apenas Base64, **não é criptografado** — nunca coloque senha ou dados secretos lá dentro!
   * **Signature:** garante que ninguém adulterou o token usando a chave secreta do servidor.
4. **Access Token & Refresh Token:** Access Token tem vida curta (ex.: 15 min) e vai no header `Authorization: Bearer <token>`. Refresh Token permite renovar o acesso sem pedir login toda hora.
5. **Roles e Policies no ASP.NET Core:** `[Authorize(Roles = "Admin")]` e políticas baseadas em claims.
6. **Segurança Básica:** CORS restrito às origens corretas, HTTPS obrigatório e queries parametrizadas (EF Core já protege contra SQL Injection por padrão).

**Vídeos de apoio:**

* [A forma MAIS FÁCIL de criar Tokens JWT no ASP.NET — balta](http://www.youtube.com/watch?v=-eGSRK7z8-w)
* [Autenticação JWT | Tudo o que você precisa saber — Café com Bug](http://www.youtube.com/watch?v=dglEyFdOUKM)
* [ASP.NET - Autenticação e Autorização com Bearer e Token JWT — balta](http://www.youtube.com/watch?v=vAUXU0YIWlU)

---

## ↳ Ramificação 4C: Testes Automatizados (xUnit & Moq)

* **Gatilho:** Logo após entender Interfaces e Injeção de Dependência (DI).
* **O que é:** Código escrito especificamente para testar e validar automaticamente as regras do seu sistema.
* **Para que serve:** Permitir refatorar e evoluir o projeto com confiança, garantindo que mudanças novas não quebrem comportamentos antigos.

### Trilha do Zero ao Intermediário

1. **Pirâmide de Testes:**
   * **Unitários (Base):** rápidos, isolados (sem banco/rede real), testam uma classe/método por vez.
   * **Integração (Meio):** testam camadas conversando juntas (ex.: endpoint + pipeline + banco de teste).
   * **E2E (Topo):** testam o fluxo completo pela perspectiva do usuário.
2. **Padrão AAA com xUnit:**
   * **Arrange** (preparar dados/mocks), **Act** (executar a ação), **Assert** (validar o resultado).
   * `[Fact]` para teste único; `[Theory]` + `[InlineData]` para testar vários cenários com o mesmo código.
3. **Mocks e Test Doubles (Moq / NSubstitute):** Como sua classe depende de interfaces (`IUsuarioRepositorio`), você pode simular o comportamento do banco em memória para testar cenários de sucesso, erro e exceção.
4. **Testes de Integração com `WebApplicationFactory`:** Permite subir sua API ASP.NET Core em memória dentro do teste e fazer chamadas HTTP reais com `HttpClient`.

**Vídeos de apoio:**

* [Exemplo de testes unitários (TDD) com C#, .NET, Moq e xUnit — Vitor Araújo Alcântara](http://www.youtube.com/watch?v=gky4OuHKNd8)
* [Unit Test - testes unitários .NET — Pub Dev](http://www.youtube.com/watch?v=HkAFMxpE964)

---

## ↳ Ramificação 4D: Docker & Containerização

* **Gatilho:** Quando a API já precisa rodar junto com um banco de dados real (PostgreSQL/SQL Server).
* **O que é:** Uma plataforma que empacota sua aplicação, runtime (.NET) e dependências em um pacote isolado chamado **container**.
* **Para que serve:** Acabar com o "na minha máquina funciona" e subir API, banco de dados, Redis e RabbitMQ localmente com um único comando.

### Trilha do Zero ao Intermediário

1. **Container vs. Máquina Virtual:** A VM virtualiza um sistema operacional inteiro (pesada). O container compartilha o kernel do hospedeiro, iniciando em milissegundos e gastando pouca memória.
2. **Conceitos Centrais:**
   * **Imagem:** O "molde" somente leitura.
   * **Container:** Uma instância em execução de uma imagem.
   * **Volume:** Pasta persistente para não perder dados do banco quando o container parar.
   * **Network:** Rede virtual para os containers conversarem pelo nome do serviço.
3. **Comandos Essenciais:** `docker run`, `docker ps`, `docker logs -f`, `docker stop`, `docker rm`, `docker exec -it`.
4. **`Dockerfile` Multi-stage para .NET:** Um estágio com o **SDK** (para compilar e publicar) e um estágio final apenas com o **ASP.NET Runtime** (imagem muito menor e mais segura).
5. **`docker-compose.yml`:** Define múltiplos serviços (ex.: `api` + `postgres`), portas, volumes e variáveis de ambiente em um único arquivo.

**Vídeos de apoio:**

* [O mínimo que você precisa saber sobre Docker! — Diolinux](http://www.youtube.com/watch?v=ntbpIfS44Gw)
* [APRENDA DOCKER DO ZERO | TUTORIAL COMPLETO — Fernanda Kipper](http://www.youtube.com/watch?v=DdoncfOdru8)
* [Microsoft SQL Server no Docker: do Zero ao Banco Rodando — Erudio](http://www.youtube.com/watch?v=PSeIDXD8ayQ)

---

# Parte 5 — Arquitetura, Escalabilidade & Produção

> **Objetivo da Parte 5:** Organizar projetos maiores sem virar código espaguete, resolver gargalos de performance e saber operar/implantar sua aplicação com qualidade de produção.

---

### 5.1 Princípios SOLID na Prática

* **S — Single Responsibility:** Uma classe deve ter apenas um motivo para mudar (ex.: não misture cálculo de imposto, envio de e-mail e query SQL no mesmo serviço).
* **O — Open/Closed:** Aberto para extensão, fechado para modificação (adicione um novo tipo de desconto criando uma nova classe que implementa `IEstrategiaDesconto`, sem alterar um `switch` gigante).
* **L — Liskov Substitution:** Uma classe filha deve poder substituir a classe pai sem quebrar o comportamento esperado.
* **I — Interface Segregation:** Prefira várias interfaces pequenas e coesas a uma interface gigante que obriga classes a implementar métodos que não usam.
* **D — Dependency Inversion:** Módulos de alto nível não devem depender de detalhes de infraestrutura — ambos devem depender de abstrações (interfaces).

---

### 5.2 Design Patterns Recorrentes no .NET

* **Repository & Unit of Work:** Abstraem acesso a dados e coordenação de transações.
* **Strategy:** Troca algoritmos em tempo de execução via interface (ex.: provedores de frete/pagamento).
* **Factory:** Centraliza criação complexa de objetos.
* **Decorator:** Adiciona comportamento extra (ex.: logging ou cache) envolvendo uma implementação existente sem modificá-la.
* **CQRS (Command Query Responsibility Segregation):** Separa operações que **alteram estado** (*Commands*) das que apenas **leem dados** (*Queries*), permitindo otimizar cada lado de forma independente.

---

### 5.3 Background Services & Workers

Com `BackgroundService` (baseado em `IHostedService`), sua API pode rodar tarefas contínuas em segundo plano (ex.: limpar tokens expirados, consumir filas do RabbitMQ, gerar relatórios periódicos) sem travar requisições HTTP.

---

### 5.4 Performance de API

* **Rate Limiting nativo (.NET 7+):** Protege sua API contra abuso e sobrecarga (`AddRateLimiter`).
* **Compressão de Resposta:** Brotli / Gzip para payloads JSON grandes.
* **Otimização EF Core:** Projeções diretas com `.Select()` (traga só as colunas que precisa), `AsNoTracking()` e índices nas colunas usadas em `WHERE`/`ORDER BY`.

---

### Exercícios & Projeto — Parte 5

* **Fácil 1:** Refatore um bloco `if/else` de cálculo de frete (Correios, Sedex, Retirada) aplicando o padrão **Strategy** com Injeção de Dependência.
* **Fácil 2:** Crie um `BackgroundService` que execute a cada 30 segundos, registre um log estruturado com Serilog e respeite o `stoppingToken`.
* **Médio 1:** Adicione **Cache-Aside com Redis** (via `IDistributedCache`) em um endpoint de listagem pesada, com TTL de 5 minutos e invalidação quando um item for criado/atualizado.
* **Médio 2:** Implemente um **Health Check** verificando conexão com Banco de Dados e Redis (`/health`).
* **Projeto de Fechamento da Parte 5 — Plataforma de E-commerce / Pedidos (Arquitetura de Produção):**\
  Reestruture ou crie uma solução com **Clean Architecture** (Domain, Application, Infrastructure, Api), autenticação JWT, persistência em PostgreSQL via EF Core, cache de catálogo com **Redis**, processamento assíncrono de confirmação de pedido via **RabbitMQ** + `BackgroundService`, logs estruturados com **Serilog**, **OpenTelemetry**, testes automatizados e **pipeline CI/CD no GitHub Actions** gerando a imagem Docker.

---

## ↳ Ramificação 5A: Arquitetura de Software (Layered, Clean & DDD)

* **Gatilho:** Quando a API da Parte 4 começar a misturar regras de negócio, Controllers e EF Core no mesmo lugar.
* **O que é:** A organização de projetos, camadas e regras de dependência dentro de uma solução.
* **Para que serve:** Manter o sistema fácil de testar, entender e evoluir conforme cresce.

### Trilha do Zero ao Intermediário

1. **Arquitetura em Camadas (N-Tier):** Presentation → Business/Service → Data/Repository. Simples e suficiente para muitos CRUDs.
2. **Clean Architecture / Hexagonal:** A regra de ouro é que as **dependências apontam sempre para o centro (Domínio)**. O domínio não conhece EF Core, ASP.NET ou HTTP.
3. **Noções de DDD (Domain-Driven Design):**
   * **Entidades Ricas:** Comportamento e validação moram dentro da entidade, não em serviços anêmicos.
   * **Value Objects:** Tipos imutáveis definidos pelo valor (ex.: `Email`, `Cpf`, `Dinheiro`).
   * **Aggregates e Bounded Contexts:** Delimitar fronteiras de consistência e contexto no negócio.

**Vídeos de apoio:**

* [Clean Architecture (Arquitetura Limpa) — Código Fonte TV](http://www.youtube.com/watch?v=ow8UUjS5vzU)
* [Descomplicando Clean Architecture — Fernanda Kipper](http://www.youtube.com/watch?v=zcDKQqFmjEA)
* [.NET - Usando a Clean Architecture - I — Jose Carlos Macoratti](http://www.youtube.com/watch?v=luyGoZa9is4)

---

## ↳ Ramificação 5B: Caching (Redis) & Mensageria (RabbitMQ)

* **Gatilho:** Quando houver consultas repetitivas pesadas ou processos demorados que não precisam travar a resposta HTTP.
* **O que é:** **Redis** é um armazenamento chave-valor em memória ultrarrápido; **RabbitMQ** é um *message broker* que trafega mensagens por filas entre serviços.
* **Para que serve:** Redis alivia o banco de dados e acelera leituras; RabbitMQ desacopla tarefas demoradas (e-mails, pagamentos, integrações) e aumenta a resiliência do sistema.

### Trilha do Zero ao Intermediário

1. **Caching:** *In-Memory Cache* (local na instância) vs. *Distributed Cache* (Redis compartilhado entre várias instâncias).
2. **Padrão Cache-Aside & TTL:** Checa o cache → se der *miss*, busca no banco → salva no cache com expiração (TTL) → devolve.
3. **Mensageria:** Conceitos de **Producer** (quem publica), **Exchange** (roteador), **Queue** (fila) e **Consumer** (quem processa).
4. **Resiliência:** *Retries*, **Dead-Letter Queue (DLQ)** para mensagens que falharam repetidamente e **idempotência** (processar a mesma mensagem duas vezes não pode duplicar cobrança).
5. **Integração no .NET:** `StackExchange.Redis` / `IDistributedCache` e `MassTransit` (abstração muito popular para RabbitMQ).

**Vídeos de apoio:**

* [ASP.NET Core e Redis: cache distribuído — Luis Felipe (LuisDev)](http://www.youtube.com/watch?v=9z3vHqrbuM0)
* [Como funciona o RabbitMQ — Full Cycle](http://www.youtube.com/watch?v=2YWHtbZJ0QI)

---

## ↳ Ramificação 5C: Observabilidade (Logs, Métricas & Health Checks)

* **Gatilho:** Quando a aplicação tiver mais de um serviço/container ou precisar ser diagnosticada em produção.
* **O que é:** A capacidade de entender o estado interno do sistema observando os dados que ele emite em execução.
* **Para que serve:** Descobrir rapidamente *onde*, *quando* e *por que* algo falhou ou ficou lento.

### Trilha do Zero ao Intermediário

1. **Os 3 Pilares:** **Logs** (eventos discretos), **Métricas** (números ao longo do tempo, ex.: requisições/s, uso de memória) e **Traces** (caminho completo de uma requisição entre serviços).
2. **Logs Estruturados com Serilog:** Em vez de texto solto, registre JSON com propriedades (`PedidoId`, `UsuarioId`, `CorrelationId`) e níveis (`Debug`, `Information`, `Warning`, `Error`, `Fatal`).
3. **Health Checks:** Endpoint `/health` para checar se API, banco, Redis e mensageria estão saudáveis.
4. **OpenTelemetry:** Padrão aberto da indústria para instrumentar logs, métricas e traces no .NET.

**Vídeos de apoio:**

* [OpenTelemetry na Prática — Erick Wendel](http://www.youtube.com/watch?v=Wu0Ajkxh69Y)
* [OpenTelemetry: Tudo o que você precisa saber — Full Cycle](http://www.youtube.com/watch?v=tKfummynBbg)
* [A practical introduction to OpenTelemetry for .NET developers (EN) — Milan Jovanović](http://www.youtube.com/watch?v=HrRrJ5wTtdk)

---

## ↳ Ramificação 5D: CI/CD & Deploy

* **Gatilho:** Quando a API estiver containerizada, testada e pronta para sair da sua máquina.
* **O que é:** **CI** (Integração Contínua) e **CD** (Entrega/Implantação Contínua) — automações que compilam, testam e publicam seu código.
* **Para que serve:** Evitar deploys manuais sujeitos a erro humano e garantir que nenhum código quebrado entre na branch principal.

### Trilha do Zero ao Intermediário

1. **Pipelines e Workflows:** Arquivos `.yml` em `.github/workflows/` executados em máquinas virtuais temporárias (*runners*) no GitHub Actions.
2. **Pipeline de CI:** A cada `push` ou `pull_request` na `main`, executa `dotnet restore` → `dotnet build` → `dotnet test`.
3. **Build & Push de Imagem Docker:** Constrói a imagem a partir do `Dockerfile` e publica automaticamente no GitHub Container Registry (GHCR) ou Docker Hub.
4. **Ambientes, Segredos e Deploy:** Separar `Development`, `Staging` e `Production`, configurar variáveis/secrets no provedor e publicar a imagem em uma nuvem/PaaS de containers.

**Vídeos de apoio:**

* [O que é CI e CD? Como usar GitHub Actions — Mario Souto (Dev Soutinho)](http://www.youtube.com/watch?v=IKjcdYQvcDo)
* [Criando um Workflow Automatizado de CI com GitHub Actions — Fernanda Kipper](http://www.youtube.com/watch?v=F51HlrEeedw)
* [CI/CD GRÁTIS: Deploy Automático com GitHub Actions e Docker — Gustavo Irentti](http://www.youtube.com/watch?v=vxfMC1O90ZI)