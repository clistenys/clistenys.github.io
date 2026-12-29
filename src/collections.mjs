import { tours } from './tours.mjs';

// Each lab pairs a topic in the VR demo with a small independent web illustration.
// The last values configure the slider (PT, EN, min, max, initial).
const labs = [
  ['Lançamento oblíquo', 'Projectile motion',
    'Compare trajetórias com a mesma velocidade inicial. Sem resistência do ar, dois ângulos como 30° e 60° dão o mesmo alcance quando o projétil volta à altura de partida.',
    'Compare paths at the same initial speed. Without air resistance, launch angles such as 30° and 60° give the same range when the projectile lands at its starting height.',
    'Ângulo', 'Angle', 5, 85, 35],
  ['Plano inclinado', 'Inclined plane',
    'O peso aponta para baixo e a força normal é perpendicular à rampa. Aumente a inclinação para ver quanto do peso puxa o bloco ao longo do plano, antes de considerar o atrito.',
    'Weight points down and the normal force is perpendicular to the ramp. Tilt the ramp to see how much of the weight acts along the slope before accounting for friction.',
    'Inclinação', 'Slope', 0, 55, 25],
  ['Gravitação', 'Gravitation',
    'O laboratório usa o Sistema Solar para explorar as órbitas. Neste modelo circular, uma órbita quatro vezes maior em raio leva oito vezes mais tempo para se completar em torno do mesmo astro.',
    'The lab uses the Solar System to explore orbits. In this circular model, quadrupling the radius makes a trip around the same star take eight times as long.',
    'Raio orbital', 'Orbital radius', 1, 5, 3],
  ['Circuitos resistivos', 'Resistor circuits',
    'No laboratório, interruptores e instrumentos de medição ajudam a investigar a corrente. Aqui a fonte mantém 12 V. Dobre a resistência e confira a leitura da corrente.',
    'Switches and meters help investigate current in the lab. Here the source holds steady at 12 V. Double the resistance and check the current.',
    'Resistência', 'Resistance', 1, 24, 6],
  ['Termodinâmica', 'Thermodynamics',
    'Pressão, volume e temperatura estão ligados. Comprima o mesmo gás ideal mantendo a temperatura constante. Quando o volume cai à metade, a pressão dobra.',
    'Pressure, volume and temperature are linked. Compress the same ideal gas at a constant temperature. Halving its volume doubles its pressure.',
    'Volume', 'Volume', 1, 8, 4],
  ['Ondas', 'Waves',
    'Um pulso isolado, uma onda periódica e uma onda estacionária têm perfis diferentes. Nesta onda periódica, veja o que acontece à distância entre cristas quando a frequência aumenta e a velocidade é constante.',
    'A pulse, a periodic wave and a standing wave have distinct shapes. In this periodic wave, see how the distance between crests changes as frequency increases at constant speed.',
    'Frequência', 'Frequency', 1, 8, 3],
  ['Sólidos geométricos', 'Geometric solids',
    'Observe as faces, arestas e vértices de um sólido em 3D. Um cubo sempre tem seis faces. Ao dobrar a aresta, quantos cubos do tamanho original cabem dentro dele?',
    'Explore the faces, edges and vertices of a 3D solid. A cube always has six faces. If you double its edge length, how many original cubes fit inside?',
    'Aresta', 'Edge', 1, 6, 4],
  ['Funções e gráficos', 'Functions and graphs',
    'Compare o gráfico de y = ax² para diferentes valores de a. Troque o sinal para inverter a concavidade. Em zero, o gráfico se transforma em uma reta horizontal.',
    'Compare graphs of y = ax² for different values of a. Change the sign to flip the curve. At zero the graph becomes a horizontal line.',
    'Coeficiente a', 'Coefficient a', -4, 4, 1],
  ['Probabilidade e estatística', 'Probability and statistics',
    'Com um dado equilibrado, qual a chance de tirar até certo número? Selecione o limite e conte os resultados favoráveis entre as seis faces. Compare essa chance com a frequência em uma série de lançamentos.',
    'How likely is a fair die to roll at or below a number? Pick a limit and count favorable outcomes among the six faces. Compare this chance with the frequency in a series of rolls.',
    'Resultado até', 'Roll at most', 1, 6, 3],
  ['Plano cartesiano', 'Cartesian plane',
    'Um par ordenado localiza um ponto. Mude a primeira coordenada e mantenha a segunda em 2. Observe onde o ponto cruza o eixo vertical e como ele troca de quadrante.',
    'An ordered pair locates a point. Change the first coordinate while keeping the second at 2. Watch where the point crosses the vertical axis and changes quadrants.',
    'Coordenada x', 'Coordinate x', -6, 6, -3],
  ['Geometria plana', 'Plane geometry',
    'Dois triângulos com a mesma base podem ocupar áreas diferentes. Mantenha a base em 8 cm e mude a altura. A área é metade da área do retângulo correspondente.',
    'Two triangles with the same base can have different areas. Keep the base at 8 cm and change the height. The area is half that of the matching rectangle.',
    'Altura', 'Height', 1, 6, 4],
  ['Frações e proporções', 'Fractions and proportions',
    'O círculo foi dividido em oito partes iguais. Pinte quatro fatias para representar a metade e depois compare duas e seis fatias com o círculo inteiro.',
    'The circle is split into eight equal slices. Fill four slices to show one half, then compare two and six slices with the whole.',
    'Fatias', 'Slices', 0, 8, 3]
];

const bins = [
  ['Papel', 'Paper', 'Lixeira azul', 'Blue bin', '#65baff', 'Do jornal dobrado à caixa de papelão, o formato muda e o material continua o mesmo.', 'From folded newsprint to a cardboard box, the shape changes but the material stays the same.'],
  ['Plástico', 'Plastic', 'Lixeira vermelha', 'Red bin', '#ff757b', 'A sacola flexível, o copo e a garrafa PET têm silhuetas diferentes. Os três valem um acerto no vermelho.', 'The flexible bag, cup and PET bottle have different silhouettes. All three score in the red bin.'],
  ['Metal', 'Metal', 'Lixeira amarela', 'Yellow bin', '#ffda51', 'Além das latas, procure uma ferramenta no meio das embalagens. A chave de boca também conta como metal.', 'Look for a tool among the cans and packages. The wrench counts as metal too.'],
  ['Vidro', 'Glass', 'Lixeira verde', 'Green bin', '#69e692', 'Há duas peças de vidro na esteira. Compare a garrafa de gargalo comprido com a de plástico antes de arremessar.', 'Two glass objects appear on the belt. Compare the long-necked bottle with the plastic one before you throw.'],
  ['Orgânicos', 'Organics', 'Lixeira marrom', 'Brown bin', '#efaf82', 'Os restos de comida vão para o marrom. A lata de comida tem outro destino, porque o objeto em jogo é a embalagem.', 'Food scraps go in the brown bin. A food can belongs elsewhere because the item in play is the packaging.']
];

const waste = [
  ['Jornal', 'Newspaper', 0], ['Caderno', 'Notebook', 0], ['Caixa de papelão', 'Cardboard box', 0],
  ['Sacola', 'Bag', 1], ['Copo de plástico', 'Plastic cup', 1], ['Garrafa PET', 'PET bottle', 1],
  ['Latinha', 'Soda can', 2], ['Chave de boca', 'Wrench', 2], ['Lata de comida', 'Food can', 2],
  ['Garrafa de vidro', 'Glass bottle', 3], ['Pote de vidro', 'Glass jar', 3],
  ['Maçã', 'Apple', 4], ['Banana', 'Banana', 4], ['Peixe', 'Fish', 4]
];

const park = [
  ['Inovação', 'Innovation', 'Centro de Inovação em Saúde', 'Health Innovation Center', 'A árvore de problemas ajuda a investigar as causas de uma situação. A missão passa pelo Design Thinking e pela prototipação até chegar a um produto mínimo viável (MVP).', 'The problem tree helps uncover the causes of a problem. The mission explores design thinking and prototyping on the way to a minimum viable product (MVP).'],
  ['Pesquisa', 'Research', 'Pesquisa em saúde digital', 'Digital health research', 'Como descobrir se uma solução funciona? Este eixo explora o papel das pesquisas e dos ensaios clínicos na avaliação de novas ideias.', 'How do we know whether a solution works? This area explores research and clinical trials as ways to evaluate new ideas.'],
  ['Negócios', 'Business', 'Empreendedorismo em saúde', 'Health entrepreneurship', 'O caminho entre uma descoberta técnica e um produto que atenda às necessidades de quem trabalha com saúde.', 'The journey from a technical discovery to a product that meets the needs of healthcare professionals.'],
  ['Regulação', 'Regulation', 'Regulamentação em saúde digital', 'Digital health regulation', 'O projeto prevê discutir como critérios éticos, técnicos e sanitários afetam a criação de uma tecnologia.', 'This area will explore how ethical, technical and regulatory considerations shape new technologies.'],
  ['Telemedicina', 'Telemedicine', 'Telemedicina', 'Telemedicine', 'Como a distância muda uma consulta? O tema reúne o acesso ao atendimento e as informações geradas nesses encontros.', 'How does distance change a consultation? Topics include access to care and the information these visits generate.'],
  ['Big Data', 'Big data', 'Big Data e análise de dados', 'Big data and analytics', 'O que se pode aprender ao comparar muitos registros de saúde? O foco é encontrar padrões em grandes conjuntos de dados.', 'What can we learn by comparing many health records? This area focuses on finding patterns in large datasets.'],
  ['Privacidade', 'Privacy', 'Governança e proteção de dados', 'Data governance and privacy', 'Quem pode consultar as informações de um paciente? Este eixo é dedicado à responsabilidade sobre dados sensíveis.', 'Who can access patient information? This topic explores responsibility for sensitive data.'],
  ['IA', 'AI', 'Inteligência artificial', 'Artificial intelligence', 'O uso de IA na saúde levanta perguntas sobre a origem dos dados e os limites das decisões automatizadas.', 'The use of AI in healthcare raises questions about where data comes from and the limits of automated decisions.'],
  ['Sensores', 'Sensors', 'Internet das Coisas', 'Internet of Things', 'Dispositivos conectados podem reunir medições ao longo do tempo. O parque prevê uma área para explorar esses sensores.', 'Connected devices can gather measurements over time. A planned area of the park explores these sensors.'],
  ['Monitoramento', 'Monitoring', 'Monitoramento em saúde', 'Health monitoring', 'O tema acompanha o percurso das medições entre a casa de uma pessoa e a equipe de saúde que acompanha os dados a distância.', 'This topic follows measurements from a person’s home to the care team reviewing them remotely.'],
  ['Imersão', 'Immersion', 'Tecnologias imersivas', 'Immersive technologies', 'Ambientes virtuais como o próprio parque da Ayara servem de ponto de partida para pensar em outras formas de aprender e treinar em 3D.', 'Virtual environments like Ayara’s own park are a starting point for exploring other ways to learn and train in 3D.']
];

const inspections = [
  ['Pneus', 'Tires', 'Gire o pneu virtual e examine a lateral por diferentes ângulos. Você registra se a superfície parece regular ou se encontrou uma saliência.', 'Rotate the virtual tire to inspect the sidewall from different angles. Record whether it looks even or has a bulge.'],
  ['Luzes de freio', 'Brake lights', 'Atrás do carro, acione o teste e observe as duas lanternas. Indique se as duas acenderam ou qual lado ficou apagado. Dá para repetir o teste antes de responder.', 'Start the test behind the car and compare both lights. Indicate whether both lit up or which side stayed dark. You can repeat the test before answering.'],
  ['Cinto', 'Seat belt', 'Dentro do carro, segure a lingueta, puxe o cinto e solte junto ao fecho. Uma vez concluído o teste, consulte os registros da inspeção para decidir o destino do carro.', 'Inside the car, grab the latch plate, pull the belt across and release it at the buckle. Review the inspection notes before deciding what happens to the car.'],
  ['Faróis e setas', 'Front lights', 'Na vista frontal planejada, o participante poderá alternar entre farol baixo, farol alto, luzes de posição e setas. A parede da garagem vai ajudar a visualizar o facho.', 'The planned front view will let participants switch between low beams, high beams, position lights and turn signals. The garage wall will help reveal the beam.'],
  ['Retrovisores', 'Mirrors', 'A proposta é comparar os dois espelhos laterais e o interno a partir da cabine. Uma referência atrás do carro ajudará a observar o que aparece em cada um.', 'The proposed task compares the two side mirrors and the rearview mirror from inside the cabin. A reference behind the car will help players check each view.'],
  ['Limpadores', 'Wipers', 'A ideia é acompanhar um ciclo dos limpadores pelo para-brisa e, se necessário, repeti-lo para comparar o alcance e o ritmo das palhetas.', 'The planned test asks players to observe a full wiper cycle through the windshield and repeat it to compare the sweep and timing of the blades.']
];

export function collections(slug, t) {
  if (slug === 'checklist-veicular-vr') return [{
    id:'inspecoes', sheet:'garage', title:t('Na garagem','In the garage'),
    hint:t('Explore as três inspeções do protótipo e as três previstas para a expansão. A avaliação vale apenas para a simulação.', 'Explore three prototype checks and three planned additions. The assessment applies only to the simulation.'),
    items:inspections.map(([pt,en,desc,body],i)=>({
      name:t(pt,en), body:t(desc,body), sprite:i, photo:[5,6,9][i],
      subtitle:i<3?t('Protótipo','Prototype'):t('Expansão planejada','Planned expansion')
    }))
  }];
  if (slug === 'tecaverso-labs') {
    return ['fisica', 'matematica'].map((id, k) => ({
      id, sheet: 'labs', title: k ? t('Matemática', 'Mathematics') : t('Física', 'Physics'),
      hint: t('Escolha um laboratório e mova o controle para testar uma ilustração do experimento.', 'Choose a lab and move the slider to try an illustration of the experiment.'),
      items: labs.slice(k*6, k*6+6).map(([pt,en,desc,english,label,labelEn,min,max,value], i) => ({
        name:t(pt,en), body:t(desc,english), sprite:k*6+i, control:{label:t(label,labelEn),min,max,value}
      }))
    }));
  }
  if (slug === 'reciclaverso') {
    const objects = waste.map(([pt,en,bin],i) => {
      const [category,catEn,color,colorEn,tint] = bins[bin];
      return {name:t(pt,en), sprite:i+5, tint, bin, subtitle:t(color,colorEn)+' · '+t(category,catEn)};
    });
    return [
      {id:'lixeiras', title:t('Lixeiras','Bins'), sheet:'waste',
        hint:t('Escolha uma cor para ver quais objetos da esteira rendem pontos nela.', 'Choose a color to see which items from the conveyor belt score points there.'),
        items:bins.map(([pt,en,color,colorEn,tint,body,english],i)=>({
          name:t(pt,en), subtitle:t(color,colorEn), sprite:i, tint, body:t(body,english),
          matches:objects.filter(item=>item.bin===i)
        }))},
      {id:'residuos', title:t('Resíduos','Waste items'), sheet:'waste',
        hint:t('Selecione um resíduo para descobrir a lixeira correspondente no jogo.', 'Pick an object to find its matching bin in the game.'),
        items:objects}
    ];
  }
  if (slug === 'ayara') return [{
    id:'parque',title:t('Parque tecnológico','Technology park'),
    hint:t('Ayara é a sua guia pelos 11 ambientes do parque. A primeira versão jogável apresenta o Centro de Inovação em Saúde.', 'Ayara guides you through the park’s 11 areas. The first playable release features the Health Innovation Center.'),
    items:park.map(([pt,en,title,english,desc,body],i)=>({
      name:t(pt,en), title:t(title,english), body:t(desc,body),
      subtitle:i?t('Ambiente planejado','Planned area'):t('Disponível no MVP','Playable in the MVP')
    }))
  }];
  const [sheet, column, title, ...entries]=tours[slug];
  return [{id:'explorar',sheet,title:t(...title),items:entries.map(([pt,en,body,english],i)=>({
    name:t(pt,en),body:t(body,english),sprite:column+(sheet==='miniverso'?1:5)*i
  }))}];
}
