# Conversor de moedas

Conversor simples entre real, dólar e euro. Abre o `index.html` e usa — não precisa instalar nada.

Um aviso importante antes de qualquer coisa: **as taxas são de exemplo**. Eu digitei 5,20 pro dólar e 5,60 pro euro só pra ter número pra converter; não busco cotação em lugar nenhum. Dá pra editar as duas taxas na própria página (fica salvo no navegador), o que serve pra testar cenários, tipo "e se o dólar estivesse a 6?". Pra cotação de verdade, procure um banco ou corretora.

O que ele faz:

- converte nos dois sentidos, com botão pra inverter as moedas;
- formata o resultado com `Intl.NumberFormat` em pt-BR, então sai "R$ 1.234,50" em vez de número cru;
- guarda as últimas conversões num histórico em `localStorage`, com botão pra limpar.

A conta usa o real como ponte: primeiro transforma o valor em reais, depois divide pela taxa da moeda de destino. Parece volta desnecessária, mas evita ter que cadastrar taxa pra cada par (USD→EUR, EUR→USD e por aí vai). Com três moedas tanto faz; se um dia entrar libra, iene etc., esse desenho continua funcionando.

Testes da conversão: `node test.js`.

O que falta / o que eu faria diferente: hoje só tem três moedas porque a lista está escrita no HTML. Se fosse crescer, eu geraria os `<select>` a partir do objeto de taxas. Fica de TODO.
