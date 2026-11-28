---
impacto: nada_mudou
secao: corrigido
titulo: "Webhook da Meta avisa quando descarta mensagens por a conta do evento ser diferente da conta conectada"
---

Antes, se o ID da conta WhatsApp Business gravado na conexão não fosse o que a Meta usa nos eventos, as mensagens eram descartadas em silêncio e o inbox ficava vazio com a conexão em WORKING. Agora o descarte vai ao log e ao `outcomes` da resposta (visível em Recent deliveries no painel da Meta), com os dois IDs. O comportamento de descartar continua o mesmo.

O webhook também passa a registrar, a cada entrega, que ela chegou (com o resultado da assinatura) e quais ids de conta e de número vieram, sem corpo, telefone ou texto de cliente.
