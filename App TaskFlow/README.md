TaskFlow — Gerenciador de Tarefas 

Aplicativo React Native + TypeScript + Expo para cadastrar, consultar, editar, concluir e excluir tarefas, com lembretes locais nas notificações do celular.

Recursos
- Cadastro com título obrigatório, descrição e prioridade.
- Listagem dinâmica com FlatList, consulta, edição, conclusão/reabertura e exclusão.
- Contadores de tarefas pendentes e concluídas.
- Lembretes locais com data e horário escolhidos pelo usuário.
- Cancelamento do lembrete ao concluir ou excluir uma tarefa.
- Persistência local com AsyncStorage (os dados continuam após fechar e abrir o app).
- Navegação entre tela de listagem e tela de cadastro/edição.

Requisito do ambiente
- Node.js 22.13 ou superior (linha 22), Node 24.3 ou superior (linha 24), ou Node 26+.
- npm instalado.
- Para testar notificações, use um celular físico.

Instalação no Windows / VS Code
1. Extraia o arquivo ZIP.
2. No VS Code, abra a pasta `TaskFlow` (a pasta que contém `package.json`).
3. Abra **Terminal > Novo Terminal**.
4. Execute, nesta ordem:

```bash
npm install
npx expo start
```

O comando `expo install --fix` ajusta as bibliotecas Expo para as versões compatíveis com o SDK 58. Se o Expo Doctor apontar algum problema, copie a mensagem completa para receber ajuda.

Testar lembretes
Crie uma tarefa, ative “Lembrete no celular”, escolha uma data e horário futuros e permita as notificações quando solicitado. Aguarde o horário programado. O sistema pode limitar notificações dependendo das permissões e configurações de economia de bateria.

Observações
- O projeto está configurado com `expo` na linha `~58.0.0`, React Native `0.88.0` e React `19.3.0`.
- O Expo SDK 58 requer versões recentes do Node.js; confira a seção de ambiente acima.
- Expo Go para SDK 58 pode depender da versão disponível na loja do celular. Se houver incompatibilidade, será necessário usar uma development build compatível.
- Notificações locais devem ser testadas em dispositivo físico.

Estrutura
`App.tsx`, `app.json`, `package.json`, `src/components`, `src/navigation`, `src/screens`, `src/services` e `src/types`.
