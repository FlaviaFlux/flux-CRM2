---
impacto: nada_mudou
secao: alterado
titulo: "O aviso de link de e-mail recusado deixa de mostrar instrução de servidor na tela de entrar"
---

Quando um link de e-mail não conseguia concluir o acesso, a tela de entrar mostrava ao cliente o nome de um script e de variáveis do servidor. Agora ela diz o que a pessoa pode fazer: falar com quem administra o sistema para liberar a entrada. Quem administra continua encontrando a causa no registro de auditoria (`auth.email_link_rejected`, formato `code`), e o conserto é gravar os modelos de e-mail da instalação.
