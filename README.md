# Login — demonstração

Protótipo de uma tela de login feita com HTML, CSS e JavaScript. A interface tem fundo roxo animado, imagem lateral, campos de usuário e senha, validação básica e mensagens de retorno. Em telas estreitas, a imagem lateral é ocultada.

## Como abrir

Abra `index.html` em um navegador moderno. Não há instalação, compilação nem dependências externas.

## Acesso de demonstração

- Usuário: `admin`
- Senha: `123`

Com esses valores, a página mostra uma mensagem de sucesso e tenta redirecionar para o endereço do Carômetro configurado em `src/Login.js`. Outros valores exibem uma mensagem de erro.

## Limitações de segurança

Este é apenas um protótipo visual. A verificação acontece no JavaScript enviado ao navegador e as credenciais ficam no código-fonte. Portanto, qualquer pessoa pode inspecioná-las ou contornar a tela. Não use este projeto para proteger contas, dados pessoais ou qualquer serviço real. Uma aplicação real precisa validar credenciais em um servidor e usar sessões seguras.

## Arquivos

```text
.
├── index.html
└── src
    ├── Login.js
    ├── login.css
    └── img
        ├── Logo.jpg
        └── Perfil.jpg
```
