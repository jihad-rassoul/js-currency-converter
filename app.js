'use strict';

// Taxas de EXEMPLO, só pra demonstração. Não é cotação de mercado.
// O formato é: quanto vale 1 unidade da moeda em reais.
const TAXAS_PADRAO = { BRL: 1, USD: 5.20, EUR: 5.60 };

function converter(valor, de, para, taxas) {
  const v = Number(valor);
  if (!isFinite(v) || v < 0) return null;
  if (!taxas || !(taxas[de] > 0) || !(taxas[para] > 0)) return null;
  // Passa pelo real como moeda-ponte: valor -> BRL -> destino.
  return (v * taxas[de]) / taxas[para];
}

function formatarMoeda(valor, moeda) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: moeda }).format(valor);
}

if (typeof module !== 'undefined') module.exports = { converter, formatarMoeda, TAXAS_PADRAO };

if (typeof document !== 'undefined') {
  const $ = function (id) { return document.getElementById(id); };
  let historico = [];
  let taxas = Object.assign({}, TAXAS_PADRAO);
  try {
    historico = JSON.parse(localStorage.getItem('conversoes-demo')) || [];
    const salvas = JSON.parse(localStorage.getItem('taxas-exemplo'));
    if (salvas && salvas.USD > 0 && salvas.EUR > 0) taxas = { BRL: 1, USD: salvas.USD, EUR: salvas.EUR };
  } catch (e) { /* localStorage indisponível: segue com os padrões */ }

  $('taxa-usd').value = taxas.USD;
  $('taxa-eur').value = taxas.EUR;

  function renderHistorico() {
    const ul = $('historico');
    ul.innerHTML = '';
    historico.slice(0, 10).forEach(function (h) {
      const li = document.createElement('li');
      li.textContent = h.texto + '  (' + h.quando + ')';
      ul.appendChild(li);
    });
    $('sem-historico').hidden = historico.length > 0;
  }

  function lerTaxas() {
    const usd = Number($('taxa-usd').value);
    const eur = Number($('taxa-eur').value);
    if (!(usd > 0) || !(eur > 0)) return false;
    taxas = { BRL: 1, USD: usd, EUR: eur };
    localStorage.setItem('taxas-exemplo', JSON.stringify({ USD: usd, EUR: eur }));
    return true;
  }

  $('form-conversao').addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (!lerTaxas()) { $('resultado').textContent = 'Confira as taxas: precisam ser maiores que zero.'; return; }
    const valor = Number($('valor').value);
    const de = $('de').value, para = $('para').value;
    const convertido = converter(valor, de, para, taxas);
    if (convertido === null) { $('resultado').textContent = 'Digite um valor válido (zero ou maior).'; return; }
    const texto = formatarMoeda(valor, de) + ' = ' + formatarMoeda(convertido, para);
    $('resultado').textContent = texto + '  (taxa de exemplo)';
    historico.unshift({ texto: texto, quando: new Date().toLocaleString('pt-BR') });
    historico = historico.slice(0, 30);
    localStorage.setItem('conversoes-demo', JSON.stringify(historico));
    renderHistorico();
  });

  $('inverter').addEventListener('click', function () {
    const tmp = $('de').value; $('de').value = $('para').value; $('para').value = tmp;
  });
  $('limpar').addEventListener('click', function () {
    historico = []; localStorage.removeItem('conversoes-demo'); renderHistorico();
  });
  renderHistorico();
}
