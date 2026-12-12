/* Teste "O plano pode negar meu tratamento?" (versão do site publicado) */
(function () {
  var card = document.querySelector('[data-teste-card]');
  if (!card) return;
  var P = [
    { q: 'O que o plano de saúde negou?', o: ['Cirurgia ou internação', 'Exame', 'Medicamento ou terapia', 'Home care ou outro tratamento'] },
    { q: 'Quem indicou o tratamento?', o: ['Meu médico, com pedido por escrito', 'Meu médico, mas não tenho o pedido por escrito', 'Ainda não tenho indicação médica'] },
    { q: 'Existe urgência?', o: ['Sim, há risco para a minha saúde', 'Não é urgente, mas é necessário', 'Não sei dizer'] }
  ];
  var respostas = [];
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  var BTN = 'text-align: left; min-height: 52px; padding: 14px 18px; border-radius: 14px; border: 1.5px solid #E0CFAF; background: #FFFFFF; color: #2A1A1A; font: 500 16px Inter, system-ui, sans-serif; cursor: pointer';
  function pergunta() {
    var i = respostas.length, p = P[i];
    card.innerHTML =
      '<div style="display: flex; flex-direction: column; gap: 8px"><span style="font-size: 14px; font-weight: 600; color: #990000">Pergunta ' + (i + 1) + ' de 3</span>' +
      '<div aria-hidden="true" style="height: 6px; background: #EADFCB; border-radius: 999px; overflow: hidden"><div style="height: 100%; background: #990000; border-radius: 999px; width: ' + Math.round((i + 1) / 3 * 100) + '%"></div></div></div>' +
      '<h3 tabindex="-1" style="margin: 0; font-family: Marcellus, Georgia, serif; font-weight: 400; font-size: 26px; line-height: 1.3; color: #3D0A0D; outline: none">' + esc(p.q) + '</h3>' +
      '<div style="display: flex; flex-direction: column; gap: 10px">' +
      p.o.map(function (o, k) { return '<button type="button" data-k="' + k + '" class="teste-opcao" style="' + BTN + '">' + esc(o) + '</button>'; }).join('') + '</div>';
    card.querySelectorAll('button[data-k]').forEach(function (b) {
      b.addEventListener('click', function () {
        respostas.push(p.o[+b.dataset.k]);
        if (respostas.length < 3) pergunta(); else resultado();
        var h = card.querySelector('h3'); if (h) h.focus();
      });
    });
  }
  function resultado() {
    var t, x;
    if (respostas[1] === P[1].o[2]) {
      t = 'O primeiro passo é a indicação médica';
      x = 'Para discutir uma negativa, a indicação do seu médico é fundamental. Fale comigo pelo WhatsApp que eu explico o que pedir ao médico e como seguir a partir daí.';
    } else if (respostas[2] === P[2].o[0]) {
      t = 'Seu caso merece atenção imediata';
      x = 'Pelas suas respostas, a negativa pode ser questionada, e situações de urgência costumam pedir uma ação rápida. Mas cada caso depende do contrato, do laudo e do motivo da recusa. Fale comigo agora para eu analisar.';
    } else {
      t = 'A negativa pode ser questionada';
      x = 'Muitas recusas de cobertura podem ser revistas. A resposta certa, porém, depende do seu contrato, do laudo médico e do motivo informado pelo plano. Envie seu caso pelo WhatsApp para uma análise.';
    }
    var msg = 'Olá, Dr. Nathan! Fiz o teste no site. O plano negou: ' + respostas[0] + '. Indicação: ' + respostas[1] + '. Urgência: ' + respostas[2] + '. Gostaria de uma análise do meu caso.';
    card.innerHTML =
      '<span style="font-size: 14px; font-weight: 600; color: #990000">Seu resultado</span>' +
      '<h3 tabindex="-1" style="margin: 0; font-family: Marcellus, Georgia, serif; font-weight: 400; font-size: 28px; line-height: 1.25; color: #3D0A0D; outline: none">' + esc(t) + '</h3>' +
      '<p style="margin: 0; font-size: 17px; line-height: 1.7; color: #4A3434">' + esc(x) + '</p>' +
      '<a href="https://wa.me/5579998555505?text=' + encodeURIComponent(msg) + '" target="_blank" rel="noopener" style="align-self: flex-start; background: #1DA851; color: #FFFFFF; text-decoration: none; padding: 16px 26px; border-radius: 999px; font-weight: 700; font-size: 19px; min-height: 52px; box-sizing: border-box; display: inline-flex; align-items: center; gap: 10px">Quero uma análise do meu caso</a>' +
      '<button type="button" data-refazer style="align-self: flex-start; background: transparent; border: none; padding: 8px 0; color: #990000; font: 600 15px Inter, system-ui, sans-serif; text-decoration: underline; cursor: pointer; min-height: 44px">Refazer o teste</button>' +
      '<p style="margin: 0; font-size: 13px; line-height: 1.6; color: #6B5555">Teste de caráter informativo. Não substitui a análise do caso por um advogado.</p>';
    card.querySelector('[data-refazer]').addEventListener('click', function () { respostas = []; pergunta(); card.querySelector('h3').focus(); });
  }
  card.setAttribute('aria-live', 'polite');
  pergunta();
})();
