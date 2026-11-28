---
impacto: nada_mudou
secao: corrigido
titulo: "Conectar o canal oficial da Meta não trava mais quando a conta WhatsApp Business não expõe a lista de números"
---

Contas na estrutura legada da Meta respondiam `nonexisting field (phone_numbers)` ao conferir se o número pertence à conta, e a conexão era recusada mesmo com o par de IDs certo. Agora essa resposta específica deixa a conexão seguir, já que o número foi validado pela credencial na etapa anterior. Os demais erros (par trocado, lista vazia, ID inválido) continuam bloqueando.
