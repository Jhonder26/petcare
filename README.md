
# 🐾 PetCare — Cadastro de Pacientes

## 📋 Sobre o projeto

O PetCare é uma aplicação web desenvolvida para auxiliar
no cadastro e gerenciamento de pacientes de uma clínica
veterinária.

O projeto foi desenvolvido como atividade prática do
curso de Programação JavaScript do SENAI, utilizando
React, Vite e LocalStorage.

A aplicação permite cadastrar, consultar, editar,
excluir e acompanhar a situação de atendimento dos
pacientes, mantendo os dados armazenados localmente
no navegador.

## 🎓 Informações acadêmicas

- Instituição: SENAI Maracanã
- Curso: Programação JavaScript
- Professor: Nivaldo Batista de Araujo
- Desenvolvedor: Yonder Mendoza
- Projeto: PetCare
- Ano: 2026

## 🚀 Funcionalidades

- Cadastro de pacientes.
- Cadastro dos dados do tutor.
- Seleção da espécie do animal.
- Cadastro opcional da raça.
- Exibição de SRD quando a raça não é informada.
- Validação dos campos obrigatórios.
- Validação da idade do paciente.
- Validação do telefone do tutor.
- Listagem dos pacientes cadastrados.
- Formatação das datas de consulta.
- Edição de pacientes sem duplicação de registros.
- Exclusão de pacientes mediante confirmação.
- Controle de atendimento realizado.
- Destaque visual dos pacientes atendidos.
- Pesquisa pelo nome do pet ou do tutor.
- Contadores dinâmicos de pacientes.
- Persistência dos dados com LocalStorage.
- Interface responsiva.

## 🛠️ Tecnologias utilizadas

- React
- Vite
- JavaScript
- HTML5
- CSS3
- LocalStorage
- Oxlint
- Git
- GitHub

## 📁 Estrutura do projeto

```text
petcare/
├── evidencias/
│   ├── 01-INTERFACE.PNG
│   ├── 02-VALIDACAO.PNG
│   ├── 03-EDICAO.PNG
│   ├── 04-EXCLUSAO.PNG
│   └── 05-PESQUISA.png
├── public/
├── src/
│   ├── components/
│   │   ├── FormularioPet.jsx
│   │   ├── ListaPets.jsx
│   │   └── ItemPet.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
└── README.md
```

## 🧩 Componentes React

### FormularioPet

Responsável pelo cadastro, edição e validação
dos dados dos pacientes.

### ListaPets

Responsável pela renderização da lista de
pacientes cadastrados.

### ItemPet

Responsável pela apresentação individual dos
pacientes e pelas ações de edição, exclusão
e controle de atendimento.

### App

Responsável pelo gerenciamento do estado da
aplicação, pesquisa, contadores e integração
com o LocalStorage.

## 💾 Persistência dos dados

Os dados são armazenados no LocalStorage
do navegador utilizando a chave:

`petcare_pacientes`

O hook useState é utilizado para gerenciar
o estado da aplicação.

O hook useEffect é utilizado para atualizar
o armazenamento sempre que a lista de
pacientes sofre alguma alteração.

Os registros permanecem disponíveis após
a atualização da página ou o fechamento
do navegador, desde que os dados locais
sejam preservados.

A aplicação não utiliza servidor ou banco
de dados externo.

## 💻 Como executar o projeto

É necessário possuir Node.js e npm instalados.

### Instalar as dependências

```bash
npm install
```

### Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

Acesse o endereço informado pelo Vite
no terminal.

### Gerar a versão de produção

```bash
npm run build
```

### Verificar a qualidade do código

```bash
npm run lint
```

## ✅ Resultados da verificação técnica

O projeto foi submetido aos comandos
de compilação e análise estática do código.

| Verificação | Resultado |
|---|---|
| Build de produção | Sucesso |
| Módulos processados | 20 |
| Erros no Oxlint | 0 |
| Avisos no Oxlint | 0 |

## 📸 Evidências do funcionamento

### 01 — Interface principal

Apresentação do formulário de cadastro
e dos contadores de pacientes.

![Interface principal](evidencias/01-INTERFACE.PNG)

### 02 — Validação do formulário

Demonstração da validação do telefone,
impedindo o cadastro de dados inválidos.

![Validação](evidencias/02-VALIDACAO.PNG)

### 03 — Edição de pacientes

Recuperação dos dados de um paciente
existente para edição do cadastro.

![Edição](evidencias/03-EDICAO.PNG)

### 04 — Confirmação de exclusão

Solicitação de confirmação antes de
excluir um paciente.

![Exclusão](evidencias/04-EXCLUSAO.PNG)

### 05 — Pesquisa e LocalStorage

Demonstração da pesquisa de pacientes,
do controle de atendimento e dos dados
armazenados no navegador.

![Pesquisa e LocalStorage](evidencias/05-PESQUISA.png)

## 📱 Responsividade

A interface foi desenvolvida utilizando
CSS Grid, Flexbox e Media Queries,
permitindo sua adaptação a computadores,
tablets e dispositivos móveis.

## 🧠 Questão de reflexão

### O que aconteceria se a leitura do LocalStorage
fosse realizada em um segundo useEffect,
após a gravação?

O primeiro efeito poderia sobrescrever os
dados armazenados com um array vazio antes
que o segundo efeito recuperasse os registros.

Para evitar esse problema, o estado é
inicializado diretamente com os dados
recuperados do LocalStorage, utilizando
uma função de inicialização do useState.

Dessa forma, os registros existentes são
carregados antes da execução do efeito
responsável pela gravação.

## 📚 Conhecimentos aplicados

Durante o desenvolvimento deste projeto,
foram aplicados conhecimentos de:

- Componentização em React.
- Propriedades e comunicação entre componentes.
- Gerenciamento de estado.
- Hooks useState e useEffect.
- Formulários controlados.
- Validação de dados.
- Manipulação de arrays.
- Renderização condicional.
- Persistência de dados.
- Desenvolvimento de interfaces responsivas.
- Versionamento de código.

## 🏁 Conclusão

O desenvolvimento do PetCare possibilitou
a aplicação prática dos conhecimentos
adquiridos durante o curso de Programação
JavaScript.

O resultado é uma aplicação funcional
para o gerenciamento de pacientes
veterinários, com validação de dados,
controle de atendimento, pesquisa e
persistência local dos registros.

## 🤝 Agradecimentos

Agradeço ao professor Nivaldo Batista de
Araujo e ao SENAI pelos ensinamentos,
orientações e oportunidades de aprendizado
durante o curso.

---

Desenvolvido por Yonder Mendoza — 2026.

Projeto acadêmico com finalidade educacional.
