/* ===========================================================
   MONTE O SEU PACOTE — DURÃES FOTOGRAFIA
   O cliente escolhe os serviços e a cidade do evento na
   proposta; ao enviar, cai no WhatsApp com tudo listado.

   valor: preço do serviço (ex.: "800,00"). Deixe null para
          não mostrar preço daquele serviço.
   Se TODOS os serviços escolhidos tiverem valor, a proposta
   mostra o total estimado. Senão, mostra só a lista.
   =========================================================== */
window.MONTE = {
  origem: "Artur Nogueira",       // cidade de onde a equipe sai
  fatorEstrada: 1.25,             // linha reta x 1,25 ≈ distância por estrada

  // Taxa de deslocamento por distância (ida, aproximada)
  // taxa: "150,00" = valor | 0 = sem taxa | null = "a combinar"
  faixas: [
    { ate: 40,   taxa: 0 },
    { ate: 100,  taxa: null },
    { ate: 200,  taxa: null },
    { ate: 9999, taxa: null, consulta: true }   // acima disso: sob consulta
  ],

  servicos: {
    casamento: [
      { nome: "Fotografia da Cerimônia", valor: null },
      { nome: "Fotografia da Festa", valor: null },
      { nome: "Making Of da Noiva", valor: null },
      { nome: "Making Of do Noivo", valor: null },
      { nome: "Ensaio Pré-Wedding", valor: null },
      { nome: "Filmagem Teaser (até 1min30)", valor: null },
      { nome: "Filmagem Standard (até 10 minutos)", valor: null },
      { nome: "Filmagem Premium (até 30 minutos)", valor: null },
      { nome: "Vídeo Trend", valor: null }
    ],
    civil: [
      { nome: "Fotografia do Cartório", valor: null },
      { nome: "Ensaio Após a Cerimônia", valor: null },
      { nome: "Fotografia da Comemoração", valor: null },
      { nome: "Filmagem Teaser (até 1min30)", valor: null },
      { nome: "Vídeo Trend", valor: null }
    ],
    ensaio: [
      { nome: "Ensaio Fotográfico", valor: null },
      { nome: "Filmagem Teaser (até 1min30)", valor: null }
    ],
    quinze: [
      { nome: "Fotografia da Festa", valor: null },
      { nome: "Fotografia do Pré-15 (Ensaio)", valor: null },
      { nome: "Making Of da Debutante", valor: null },
      { nome: "Filmagem Teaser (até 1min30)", valor: null },
      { nome: "Filmagem Standard (até 10 minutos)", valor: null },
      { nome: "Filmagem Premium (até 30 minutos)", valor: null }
    ],
    infantil: [
      { nome: "Fotografia da Festa", valor: null },
      { nome: "Ensaio Pré-Aniversário", valor: null },
      { nome: "Filmagem Teaser (até 1min30)", valor: null },
      { nome: "Filmagem Standard (até 10 minutos)", valor: null }
    ],
    evento: [
      { nome: "Fotografia do Evento", valor: null },
      { nome: "Cobertura para Redes Sociais (Stories no Dia)", valor: null },
      { nome: "Filmagem Teaser (até 1min30)", valor: null },
      { nome: "Filmagem Standard (até 10 minutos)", valor: null }
    ]
  }
};
