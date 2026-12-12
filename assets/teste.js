/* Testes interativos do site (saúde e bancário), versão do site publicado */
(function () {
  var TESTES = {
    saude: {
      P: [
        { q: 'O que o plano de saúde negou?', o: ['Cirurgia ou internação', 'Exame', 'Medicamento ou terapia', 'Home care ou outro tratamento'] },
        { q: 'Quem indicou o tratamento?', o: ['Meu médico, com pedido por escrito', 'Meu médico, mas não tenho o pedido por escrito', 'Ainda não tenho indicação médica'] },
        { q: 'Existe urgência?', o: ['Sim, há risco para a minha saúde', 'Não é urgente, mas é necessário', 'Não sei dizer'] }
      ],
      res: function (r, P) {
        if (r[1] === P[1].o[2]) return ['O primeiro passo é a indicação médica', 'Para discutir uma negativa, a indicação do seu médico é fundamental. Fale comigo pelo WhatsApp que eu explico o que pedir ao médico e como seguir a partir daí.'];
        if (r[2] === P[2].o[0]) return ['Seu caso merece atenção imediata', 'Pelas suas respostas, a negativa pode ser questionada, e situações de urgência costumam pedir uma ação rápida. Mas cada caso depende do contrato, do laudo e do motivo da recusa. Fale comigo agora para eu analisar.'];
        return ['A negativa pode ser questionada', 'Muitas recusas de cobertura podem ser revistas. A resposta certa, porém, depende do seu contrato, do laudo médico e do motivo informado pelo plano. Envie seu caso pelo WhatsApp para uma análise.'];
      },
      msg: function (r) { return 'Olá, Dr. Nathan! Fiz o teste no site. O plano negou: ' + r[0] + '. Indicação: ' + r[1] + '. Urgência: ' + r[2] + '. Gostaria de uma análise do meu caso.'; }
    },
    bancario: {
      P: [
        { q: 'Qual é o tipo de dívida ou contrato?', o: ['Empréstimo pessoal ou consignado', 'Financiamento de veículo', 'Cartão de crédito ou cartão consignado (RMC)', 'Cheque especial ou outro'] },
        { q: 'O que mais preocupa você?', o: ['Parcelas ou juros altos demais', 'Descontos que eu não reconheço', 'Dívidas que não consigo mais pagar', 'A dívida não diminui, mesmo pagando'] },
        { q: 'Você tem o contrato ou os extratos?', o: ['Sim, tenho', 'Tenho só uma parte', 'Não tenho'] }
      ],
      res: function (r, P) {
        var t;
        if (r[1] === P[1].o[1]) t = ['Descontos não autorizados podem ser contestados', 'Cobranças que você não contratou podem ser questionadas, e em alguns casos há devolução dos valores. Tudo depende dos extratos e do que foi realmente contratado. Fale comigo pelo WhatsApp para uma análise.'];
        else if (r[1] === P[1].o[2]) t = ['Existem caminhos para reorganizar as dívidas', 'A lei prevê formas de renegociar dívidas preservando o mínimo para viver. O caminho certo depende da sua renda e de cada dívida. Fale comigo para analisarmos juntos.'];
        else t = ['Seu contrato pode ter cobranças acima do razoável', 'Juros e encargos podem ser revistos quando ficam muito acima do mercado. Só a análise do contrato e dos pagamentos mostra se é o seu caso. Envie pelo WhatsApp para uma análise.'];
        if (r[2] === P[2].o[2]) t[1] += ' Não se preocupe se não tiver o contrato: o banco tem o dever de fornecer uma cópia.';
        return t;
      },
      msg: function (r) { return 'Olá, Dr. Nathan! Fiz o teste de direito bancário no site. Contrato: ' + r[0] + '. Preocupação: ' + r[1] + '. Documentos: ' + r[2] + '. Gostaria de uma análise do meu caso.'; }
    }
  };
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  var BTN = 'text-align: left; min-height: 52px; padding: 14px 18px; border-radius: 14px; border: 1.5px solid #E0CFAF; background: #FFFFFF; color: #2A1A1A; font: 500 16px Inter, system-ui, sans-serif; cursor: pointer';
  document.querySelectorAll('[data-teste-card]').forEach(function (card) {
    var T = TESTES[card.getAttribute('data-teste-card')] || TESTES.saude, P = T.P, r = [];
    function foco() { var h = card.querySelector('h3'); if (h) h.focus(); }
    function pergunta() {
      var i = r.length, p = P[i];
      card.innerHTML =
        '<div style="display: flex; flex-direction: column; gap: 8px"><span style="font-size: 14px; font-weight: 600; color: #990000">Pergunta ' + (i + 1) + ' de 3</span>' +
        '<div aria-hidden="true" style="height: 6px; background: #EADFCB; border-radius: 999px; overflow: hidden"><div style="height: 100%; background: #990000; border-radius: 999px; width: ' + Math.round((i + 1) / 3 * 100) + '%"></div></div></div>' +
        '<h3 tabindex="-1" style="margin: 0; font-family: Marcellus, Georgia, serif; font-weight: 400; font-size: 26px; line-height: 1.3; color: #3D0A0D; outline: none">' + esc(p.q) + '</h3>' +
        '<div style="display: flex; flex-direction: column; gap: 10px">' +
        p.o.map(function (o, k) { return '<button type="button" data-k="' + k + '" class="teste-opcao" style="' + BTN + '">' + esc(o) + '</button>'; }).join('') + '</div>';
      card.querySelectorAll('button[data-k]').forEach(function (b) {
        b.addEventListener('click', function () { r.push(p.o[+b.dataset.k]); if (r.length < 3) pergunta(); else resultado(); foco(); });
      });
    }
    function resultado() {
      var t = T.res(r, P);
      card.innerHTML =
        '<span style="font-size: 14px; font-weight: 600; color: #990000">Seu resultado</span>' +
        '<h3 tabindex="-1" style="margin: 0; font-family: Marcellus, Georgia, serif; font-weight: 400; font-size: 28px; line-height: 1.25; color: #3D0A0D; outline: none">' + esc(t[0]) + '</h3>' +
        '<p style="margin: 0; font-size: 17px; line-height: 1.7; color: #4A3434">' + esc(t[1]) + '</p>' +
        '<a href="https://wa.me/5579998555505?text=' + encodeURIComponent(T.msg(r)) + '" target="_blank" rel="noopener" style="align-self: flex-start; background: #1DA851; color: #FFFFFF; text-decoration: none; padding: 16px 26px; border-radius: 999px; font-weight: 700; font-size: 19px; min-height: 52px; box-sizing: border-box; display: inline-flex; align-items: center; gap: 10px">Quero uma análise do meu caso</a>' +
        '<button type="button" data-refazer style="align-self: flex-start; background: transparent; border: none; padding: 8px 0; color: #990000; font: 600 15px Inter, system-ui, sans-serif; text-decoration: underline; cursor: pointer; min-height: 44px">Refazer o teste</button>' +
        '<p style="margin: 0; font-size: 13px; line-height: 1.6; color: #6B5555">Teste de caráter informativo. Não substitui a análise do caso por um advogado.</p>';
      card.querySelector('[data-refazer]').addEventListener('click', function () { r = []; pergunta(); foco(); });
    }
    card.setAttribute('aria-live', 'polite');
    pergunta();
  });
})();
