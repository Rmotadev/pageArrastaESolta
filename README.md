# 🎯 Gerenciador de Atividades - Drag & Drop

Uma interface moderna e intuitiva para gerenciar atividades usando funcionalidade de arrastar e soltar (drag and drop). Desenvolvido com HTML, CSS e JavaScript puro.

## ✨ Funcionalidades

- **Drag & Drop**: Arraste atividades entre as colunas Pendente, Executando e Concluído
- **Criação de Atividades**: Adicione novas atividades com título, descrição e prioridade
- **Níveis de Prioridade**: Alta, Média e Baixa com cores diferenciadas
- **Persistência**: As atividades são salvas no localStorage do navegador
- **Interface Responsiva**: Funciona perfeitamente em desktop e mobile
- **Animações Suaves**: Transições e efeitos visuais modernos
- **Contador de Atividades**: Visualize quantas atividades existem em cada coluna

## 🚀 Como Usar

1. **Abrir o Projeto**: Abra o arquivo `index.html` em seu navegador
2. **Adicionar Atividade**: Clique no botão "+ Nova Atividade"
3. **Preencher Dados**: Adicione título, descrição (opcional) e prioridade
4. **Arrastar Atividades**: Clique e arraste as atividades entre as colunas
5. **Excluir Atividades**: Use o botão 🗑️ para remover atividades

## ⌨️ Atalhos de Teclado

- `Ctrl + N` (ou `Cmd + N` no Mac): Criar nova atividade
- `Esc`: Fechar modal

## 🎨 Características Visuais

- **Design Moderno**: Interface com glassmorphism e gradientes
- **Cores Intuitivas**: 
  - 🔴 Vermelho: Prioridade Alta
  - 🟠 Laranja: Prioridade Média  
  - 🟢 Verde: Prioridade Baixa
- **Responsivo**: Adapta-se a diferentes tamanhos de tela
- **Animações**: Efeitos suaves de hover e transição

## 📱 Compatibilidade

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Dispositivos móveis

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilização moderna com flexbox/grid
- **JavaScript ES6+**: Funcionalidade interativa e drag & drop
- **LocalStorage**: Persistência de dados local

## 📂 Estrutura do Projeto

```
pageArrastaESolta/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # Lógica JavaScript
└── README.md           # Documentação
```

## 🔧 Funcionalidades Técnicas

- **Classe TaskManager**: Gerencia todas as operações das atividades
- **Event Listeners**: Controla drag & drop e interações do usuário
- **LocalStorage**: Salva automaticamente as alterações
- **Validação**: Impede ações inválidas e garante integridade dos dados
- **Animações CSS**: Transições suaves e feedback visual

## 🎯 Próximas Melhorias

- [ ] Filtros por prioridade
- [ ] Busca de atividades
- [ ] Categorias/Tags
- [ ] Exportar dados
- [ ] Modo escuro
- [ ] Notificações

---

