# AllPulver - Visão Geral do Projeto

AllPulver é um aplicativo React Native desenvolvido com o framework Expo, projetado para gestão agrícola, focando especificamente em operações de pulverização com drones. O app fornece ferramentas para gerenciar fazendas, talhões e caldas.

## Stack Técnica

- **Framework:** React Native (Expo SDK 51)
- **Linguagem:** TypeScript (Serviços) / JavaScript (Views & Componentes)
- **Bibliotecas de UI:**
  - [NativeBase](https://nativebase.io/) para layout e componentes.
  - [Phosphor React Native](https://github.com/duongphuhiep/phosphor-react-native) & Expo Vector Icons para iconografia.
  - [react-native-svg-charts](https://github.com/JesperLekberg/react-native-svg-charts) para visualização de dados.
- **Navegação:** [React Navigation](https://reactnavigation.org/) (Stack Navigation).
- **Armazenamento:** [expo-sqlite](https://docs.expo.dev/versions/latest/sdk/sqlite/) para gerenciamento de banco de dados local.
- **Fontes:** Kanit (via Google Fonts).

## Estrutura do Projeto

- `src/Views/`: Contém as telas principais da aplicação.
  - `Login.js`: Ponto de entrada inicial.
  - `Home.js`: Dashboard com gráficos de resumo.
  - `Calda.js`: Lógica de preparação da calda.
  - `Pulverizaçoes.js`: Gestão de operações de pulverização.
- `src/components/`: Componentes de UI reutilizáveis (botões, cards, headers, modais).
- `src/services/`: Camada de acesso a dados e lógica de negócio.
  - `SQLiteDatabase.ts`: Inicialização do banco de dados e helpers de transação.
  - Serviços de domínio (Fazendas, Talhoes, Produtos) atualmente seguem um padrão de repositório (Nota: alguns arquivos ainda podem conter código boilerplate).
- `src/routes/`: Configuração de navegação e definições de stack.
- `assets/`: Imagens, ícones e logos SVG.

## Compilação e Execução

Certifique-se de ter o Expo CLI instalado.

- **Iniciar Servidor de Desenvolvimento:** `npm start`
- **Android:** `npm run android`
- **iOS:** `npm run ios`
- **Web:** `npm run web`

## Convenções de Desenvolvimento

- **Linguagens Mistas:** O projeto usa TypeScript para a lógica central e serviços para garantir a segurança de tipos, enquanto os componentes de UI e views são escritos principalmente em JavaScript.
- **Banco de Dados:** O armazenamento local é gerenciado via SQLite. Use o helper `executeTransaction` em `src/services/SQLiteDatabase.ts` para operações de banco de dados.
- **Estilização:** Preferência por componentes NativeBase combinados com o `StyleSheet` padrão para layout.
- **Gerenciamento de Estado:** Atualmente usa `useState` local e parâmetros de navegação para passagem de dados; SQLite é usado para persistência.

## TODO / Roadmap
- [ ] Concluir a implementação de repositórios específicos de domínio em `src/services/`.
- [ ] Migrar as views em JavaScript para TypeScript para melhor consistência.
- [ ] Implementar persistência real no banco de dados para todos os módulos (atualmente muitas views usam dados de exemplo fixos).
