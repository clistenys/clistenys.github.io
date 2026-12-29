// Each pair contains Portuguese and English copy. The order here is also the browsing order.
export const projects = [
  {
    slug: 'sphirit', title: 'Sphirit', platform: 'PC', studio: 'Mixed Pixels',
    genre: ['RPG tático', 'Tactical RPG'],
    summary: ['Invoque criaturas e combine cartas em duelos por turnos.', 'Summon creatures and combine cards in turn-based duels.'],
    cover: 'sphirit/assets/logo/sphirit-social.jpg'
  },
  {
    slug: 'super-dev', title: 'Super Dev', platform: 'Mobile', studio: 'Ops! Game Studio', year: 2019,
    genre: ['Gestão de estúdio', 'Studio management'], video: 'HGgCrM1rY68',
    summary: ['Cada decisão muda o rumo de um estúdio indie.', 'Every decision changes the course of an indie studio.'],
    intro: ['Desenvolvi o ciclo de decisões em Unity e C#, do protótipo à publicação no Android e no iOS. A inspiração veio de Reigns.', 'Inspired by Reigns, I built the decision loop in Unity and C# from the first prototype through publication on Android and iOS.'],
    topics: [
      ['controle', 'Escolhas', 'Choices', 'O jogador assume a gestão do estúdio. Cada resposta tem consequências que influenciam as próximas decisões.', 'You run the studio. The consequences of each choice shape the decisions that follow.'],
      ['engrenagem', 'Balanceamento', 'Balancing', 'Estruturei os dados das partidas para acompanhar as escolhas dos jogadores e ajustar o peso de cada decisão.', 'I structured session data to track player choices and tune the impact of individual decisions.'],
      ['monitor', 'Desempenho', 'Performance', 'Usei o Profiler do Unity para localizar gargalos no celular e examinei os algoritmos envolvidos.', 'I used the Unity Profiler to locate mobile performance bottlenecks and reviewed the algorithms behind them.']
    ]
  },
  {
    slug: 'circuito-da-inovacao', title: 'Circuito da Inovação', platform: 'VR', studio: 'Prefeitura de São Luís',
    genre: ['Corrida multiplayer', 'Multiplayer racing'], video: 'smaCa5aixP4',
    summary: ['Pilote um kart por uma pista inspirada em São Luís.', 'Race a kart on a track inspired by São Luís.'],
    intro: ['Na 12ª Feira do Empreendedor, o público dividiu a pista com outros pilotos e adversários controlados por IA em uma corrida de realidade virtual.', 'At the 12th Feira do Empreendedor, visitors shared a virtual race track with other players and AI-controlled drivers.'],
    topics: [
      ['bandeira', 'A pista', 'The track', 'O percurso 3D traz referências a São Luís para dentro da corrida, com pontos da cidade vistos do kart.', 'The 3D circuit brings local landmarks into the race, seen from the driver’s seat.'],
      ['pessoas', 'Multiplayer', 'Multiplayer', 'O modo multiplayer coloca os participantes do evento na mesma prova em realidade virtual.', 'Multiplayer puts event visitors in the same VR race.'],
      ['robo', 'Pilotos virtuais', 'AI opponents', 'A simulação em Unity coordena a condução dos karts, o avanço na pista e o comportamento dos pilotos virtuais.', 'Unity coordinates kart handling, race progress and the behavior of AI drivers.']
    ],
    link: ['Cobertura do evento', 'Event coverage', 'https://www.saoluis.ma.gov.br/portal/noticias/0/3/3753/prefeitura-de-sao-luis-destaca-apoio-aos-111-mil-pequenos-negocios-e-avanco-do-empreendedorismo-na-capital/']
  },
  {
    slug: 'checklist-veicular-vr', title: 'Checklist Veicular VR', platform: 'VR', studio: 'Miniverso', year: 2026,
    genre: ['Inspeção veicular', 'Vehicle inspection'], video: 'q4PhLxmgCgg',
    poster: 'assets/checklist-veicular-vr.webp',
    shots: [1,2,3,4,5,6,7,8,9,10],
    captions: [
      ['O Corolla azul-safira na garagem', 'The sapphire blue Corolla in the garage'],
      ['Vista lateral do carro na área de inspeção', 'Side view of the car in the inspection bay'],
      ['Menu para praticar os controles ou iniciar a inspeção', 'Menu for practicing the controls or starting the inspection'],
      ['Prática de pegar e mover uma peça com o controle', 'Practicing picking up and moving an object with the controller'],
      ['Inspeção da lateral do pneu com rotação da peça', 'Rotating the tire to inspect its sidewall'],
      ['Comparação das duas luzes de freio', 'Comparing both brake lights'],
      ['Detalhe da lanterna traseira acesa', 'Close-up of the illuminated rear light'],
      ['Vista do motorista e indicação de onde pegar o cinto', 'Driver’s view with a cue to grab the seat belt'],
      ['Indicação de onde soltar a lingueta do cinto', 'A cue to release the latch plate at the buckle'],
      ['Revisão das respostas e da decisão de pedir manutenção', 'Review of the answers and the decision to request maintenance']
    ],
    summary: ['Liberar o carro ou pedir manutenção? Você decide depois da inspeção.', 'Clear the car or request maintenance? You decide after the inspection.'],
    intro: ['Na garagem virtual, você examina os pneus, compara as luzes de freio e entra na cabine para testar o cinto. O protótipo da Miniverso foi pensado para sessões curtas de Diálogo Diário de Segurança.', 'In the virtual garage you inspect the tires, compare brake lights and enter the cabin to test the seat belt. Miniverso designed the prototype for short workplace safety talks.'],
    topics: [
      ['controle', 'Gestos em VR', 'VR gestures', 'Girar uma peça, apontar para uma lanterna e puxar o cinto são três formas de interagir com o mesmo veículo.', 'Turning a part, pointing to a light and pulling a seat belt are three ways of interacting with the same vehicle.'],
      ['livro', 'Diário de inspeção', 'Inspection log', 'O diário reúne as observações antes da decisão final. A revisão vem depois da escolha e mostra quais indícios passaram despercebidos na simulação.', 'The log gathers observations before the final call. A review follows the decision and shows which clues the player missed in the simulation.'],
      ['engrenagem', 'Meta Quest 3', 'Meta Quest 3', 'O projeto usa Unity, OpenXR e XR Interaction Toolkit para uma sessão com dois controles no próprio headset, sem depender de internet.', 'The project uses Unity, OpenXR and XR Interaction Toolkit for a two-controller session running directly on the headset without an internet connection.']
    ]
  },
  {
    slug: 'sesi-mentis-semear', title: 'SESI Mentis Semear', platform: 'VR', studio: 'Miniverso · SESI Maranhão',
    genre: ['Neuroregulação em VR', 'Neuroregulation in VR'], video: '-dCkCDp4dDQ',
    summary: ['Uma pausa guiada pelo som da água e pela voz de quem narra.', 'A guided break set to the sound of water and a narrator’s voice.'],
    intro: ['A Miniverso desenvolveu a experiência para o Hub de Inovação em Saúde do SESI Maranhão. A sessão convida profissionais da indústria a explorar paisagens naturais em realidade virtual durante as oficinas Raízes do Cuidado.', 'Miniverso built this experience for the SESI Maranhão Health Innovation Hub. The session invites industrial workers to explore natural landscapes in VR as part of the Raízes do Cuidado workshops.'],
    topics: [
      ['monitor', 'Sala de entrada', 'Welcome room', 'Um piso circular e uma árvore em forma de cérebro identificam o espaço de abertura do Mentis Semear.', 'A circular floor and a tree shaped like a brain mark the opening space of Mentis Semear.'],
      ['audio', 'Sessão guiada', 'Guided session', 'O roteiro reúne momentos de respiração, foco e relaxamento ao longo da visita aos ambientes virtuais.', 'The narration brings together breathing, focus and relaxation exercises as participants explore the virtual environments.'],
      ['pessoas', 'Raízes do Cuidado', 'Raízes do Cuidado', 'A sessão individual no headset complementa as atividades das oficinas sobre saúde mental no trabalho.', 'The individual headset session complements workshop activities about mental health at work.']
    ]
  },
  {
    slug: 'itaquiz', title: 'Itaquiz', platform: 'VR', studio: 'Miniverso · EMAP',
    genre: ['Quiz com IA', 'AI quiz'], video: 'dxBlLQV75II',
    summary: ['Converse com Mariá em uma visita virtual ao Porto do Itaqui.', 'Talk to Mariá on a virtual visit to the Port of Itaqui.'],
    intro: ['Mariá é a agente de inteligência artificial que conduz o jogo. Ela pergunta sobre regras e curiosidades do porto, ouve as respostas e explica os detalhes que ficaram para trás.', 'Mariá is the AI guide who runs the game. She asks about port rules and trivia, listens to players’ answers and explains details they may have missed.'],
    topics: [
      ['globo', 'Porto do Itaqui', 'Port of Itaqui', 'A Miniverso criou o quiz para a Empresa Maranhense de Administração Portuária (EMAP). As situações do porto dão contexto às perguntas.', 'Miniverso created the quiz for Maranhão’s port authority, EMAP. Port activities give context to the questions.'],
      ['pessoas', 'Presença em VR', 'Presence in VR', 'A personagem ocupa o mesmo espaço virtual que o participante. É possível olhar da bancada para Mariá enquanto ela fala.', 'The character shares the participant’s virtual space. Players can look up from the console and face Mariá as she speaks.'],
      ['controle', 'Retorno da agente', 'Agent feedback', 'O comentário de Mariá depende da resposta. Assim, a explicação de uma regra aparece enquanto o jogador ainda tem a pergunta em mente.', 'Mariá’s reaction depends on the answer. She can explain a rule while the question is still fresh in the player’s mind.']
    ]
  },
  {
    slug: 'bkverso', title: 'BKVerso', platform: 'VR', studio: 'Burger King do Brasil', year: 2022,
    genre: ['Restaurante virtual', 'Virtual restaurant'], video: 'cqZNKC3rQoc',
    summary: ['Faça o pedido em VR e receba o lanche em casa.', 'Order in VR and get your food delivered at home.'],
    intro: ['Liderei o desenvolvimento para Meta Quest 2 e HTC Vive. Implementei o totem que enviava os pedidos do restaurante virtual ao serviço de delivery do Burger King.', 'I led development for Meta Quest 2 and HTC Vive. I built the kiosk that sent orders from the virtual restaurant to Burger King’s delivery service.'],
    topics: [
      ['controle', 'O pedido', 'Ordering', 'No restaurante em VR, o jogador usava o totem para fazer um pedido real. Também havia cupons válidos fora do jogo.', 'The in-game kiosk let players place real orders. They could also get coupons to use outside the game.'],
      ['globo', 'Serviços', 'Services', 'Desenvolvi microsserviços e APIs REST ligados a bancos de dados relacionais para conectar o aplicativo Unity ao back-end.', 'I built microservices and REST APIs backed by relational databases to connect Unity to the ordering system.'],
      ['engrenagem', 'Publicação', 'Release', 'Organizei revisões de código e testes automatizados para as versões de Android e Windows e participei da publicação na Steam.', 'I organized code reviews and automated testing for Android and Windows and contributed to the Steam release.']
    ],
    link: ['Matéria no Meio & Mensagem', 'Meio & Mensagem coverage', 'https://www.meioemensagem.com.br/marketing/burger-king-abre-restaurante-no-metaverso']
  },
  {
    slug: 'tecaverso-labs', title: 'Tecaverso Labs', platform: 'VR', studio: 'Globaltec Educacional',
    genre: ['Laboratórios virtuais', 'Virtual labs'], video: 'cPAZip0-KNw', secondVideo: 'FOZlpPRPUK8',
    summary: ['Experimente física e matemática em uma sala virtual.', 'Experiment with physics and math in a virtual classroom.'],
    intro: ['Implementei o experimento de lançamento oblíquo e a sincronização das sessões em rede local. O professor conduz o experimento e a turma acompanha o que muda.', 'I implemented the projectile motion experiment and local network synchronization. The teacher leads the experiment while the class follows each change.'],
    topics: [
      ['triangulo', 'Trajetórias', 'Trajectories', 'Os alunos ajustam as condições do lançamento, observam os vetores e comparam a trajetória do projétil em cada tentativa.', 'Students change the initial conditions, inspect vectors and compare the resulting projectile paths.'],
      ['pessoas', 'Aula em rede', 'Shared lessons', 'Programei a entrada de participantes e a sincronização do estado do experimento na rede da sala, sem depender de um lobby na nuvem.', 'I built session joining and experiment state synchronization over the classroom network, without a cloud lobby.'],
      ['livro', 'Matemática', 'Mathematics', 'Seis áreas cobrem sólidos, gráficos de funções, probabilidade e estatística, plano cartesiano, geometria plana e proporções.', 'Six areas cover solids, function graphs, probability and statistics, the coordinate plane, plane geometry and proportions.']
    ]
  },
  {
    slug: 'reciclaverso', title: 'Reciclaverso', platform: 'VR', studio: 'Miniverso',
    genre: ['Educação ambiental', 'Environmental education'], video: 'V9AUb63ClSI',
    summary: ['Separe e arremesse os resíduos antes que o tempo acabe.', 'Sort and toss the waste before time runs out.'],
    intro: ['No Meta Quest, o desafio é pegar cada objeto e acertar a lixeira da categoria correta. A experiência em Unity chegou ao SideQuest em acesso antecipado.', 'On Meta Quest, grab each item and throw it into the right bin. This Unity game launched in early access on SideQuest.'],
    topics: [
      ['controle', 'Arremesso', 'Throwing', 'OpenXR e XR Interaction Toolkit capturam os movimentos dos controles para pegar e soltar cada objeto.', 'OpenXR and the XR Interaction Toolkit track the controllers as the player grabs and releases each object.'],
      ['estrela', 'Contra o relógio', 'Against the clock', 'A partida dura dois minutos e meio. A esteira acelera duas vezes, aos 49 e aos 98 segundos de jogo.', 'Each round lasts two and a half minutes. The conveyor belt speeds up twice, 49 and 98 seconds into the game.'],
      ['globo', 'Em eventos', 'At events', 'O jogo pode salvar os resultados no dispositivo para sincronizá-los depois com o ranking do evento.', 'Results can be saved on the headset and synchronized later with the event leaderboard.']
    ]
  },
  {
    slug: 'showroom-hyundai', title: 'Showroom Hyundai', platform: 'PC', studio: 'Metaverso Automotivo', art: true,
    genre: ['Visualização 3D', '3D visualization'],
    summary: ['Uma apresentação interativa do HB20, HB20S e Creta.', 'An interactive showcase of the HB20, HB20S and Creta.'],
    intro: ['Liderei a implementação do showroom em 3D para eventos da Hyundai. O computador do estande renderizava os três modelos em tempo real.', 'I led the development of an interactive 3D showroom for Hyundai events. The booth PC rendered the three vehicles in real time.'],
    topics: [
      ['monitor', 'Câmeras', 'Cameras', 'Usei o Cinemachine para definir os enquadramentos dos veículos e os movimentos entre os pontos de vista.', 'I used Cinemachine to frame the cars and move between viewpoints.'],
      ['play', 'Sequências', 'Sequences', 'A Timeline coordena os movimentos e cortes para que a apresentação rode sem um operador de câmera.', 'Timeline coordinates movement and cuts so the presentation can run without a camera operator.'],
      ['engrenagem', 'Renderização', 'Rendering', 'Configurei Occlusion Culling para poupar o processamento de geometria oculta e ajustei o pós-processamento ao hardware do evento.', 'I configured Occlusion Culling to skip hidden geometry and tuned post-processing for the event hardware.']
    ],
    link: ['Registro do evento', 'Event post', 'https://www.linkedin.com/posts/leonardolcosta_fenabrave2024-activity-7233956486991814656-NW76']
  },
  {
    slug: 'aliados-do-sucesso', title: 'Aliados do Sucesso', platform: 'VR', studio: 'Miniverso · Sebrae', year: 2024,
    genre: ['Quiz de negócios', 'Business quiz'], video: 'cuZzETb2rHM',
    summary: ['Escolha três fichas para resolver um desafio de negócio.', 'Pick three tokens to tackle a business challenge.'],
    intro: ['Concebi e programei um quiz para apresentar as soluções do Sebraetec em VR. Cada rodada começa com uma situação que um empreendedor pode enfrentar.', 'I designed and programmed a VR quiz about Sebraetec services. Each round starts with a situation a business owner might face.'],
    topics: [
      ['livro', 'Cenário', 'Scenario', 'A pergunta apresenta um problema de gestão. As fichas representam possíveis soluções para o negócio.', 'Each question describes a business problem. The tokens represent possible solutions.'],
      ['controle', 'Três fichas', 'Three tokens', 'O participante escolhe três fichas virtuais e recebe de imediato o resultado daquela combinação.', 'The participant selects three virtual tokens and immediately sees the result of that combination.'],
      ['engrenagem', 'Meta Quest 2', 'Meta Quest 2', 'Trabalhei no desenho das interações e na otimização do quiz para rodar diretamente no headset.', 'I worked on interaction design and performance so the quiz could run directly on the headset.']
    ]
  },
  {
    slug: 'ayara', title: 'Ayara', platform: 'PC', studio: 'Ayara Healthtech', shots: [3,1,2],
    captions: [
      ['Arte oficial de Ayara', 'Official Ayara artwork'],
      ['Missão da árvore de problemas', 'Problem tree mission'],
      ['Ayara no Centro de Inovação', 'Ayara at the Innovation Center']
    ],
    genre: ['Exploração 3D', '3D exploration'],
    summary: ['Explore um parque tecnológico dedicado à saúde digital.', 'Explore a technology park dedicated to digital health.'],
    intro: ['Ayara guia o jogador pelo Centro de Inovação em Saúde. As missões passam por conversas com especialistas e pela exploração dos espaços do parque.', 'Ayara guides players through the Health Innovation Center. Missions involve talking to specialists and exploring the technology park.'],
    topics: [
      ['globo', 'Exploração', 'Exploration', 'Use WASD para andar pelo parque e o mouse para olhar ao redor.', 'Use WASD to walk through the park and the mouse to look around.'],
      ['pessoas', 'Conversas', 'Conversations', 'Aproxime-se de um personagem ou totem e pressione E ou clique para interagir.', 'Approach a character or kiosk and press E or click to interact.'],
      ['pasta', 'Inventário', 'Inventory', 'A tecla I abre o inventário com os itens e ferramentas coletados durante as missões.', 'Press I to see the items and tools you collected during your missions.']
    ],
    link: ['Abrir no itch.io', 'View on itch.io', 'https://ayarahealthtech.itch.io/ayara']
  },
  {
    slug: 'bylab-rooms', title: 'ByLab Rooms', platform: 'VR', studio: 'Globaltec Educacional', art: true,
    genre: ['Diálogos com IA', 'AI conversations'],
    summary: ['Converse com seis personagens históricos em um ambiente 3D.', 'Talk to six historical figures in a 3D classroom.'],
    intro: ['Faço parte da equipe Unity da Globaltec que desenvolve o ByLab Rooms. A proposta é aprender história conversando com personagens de outras épocas.', 'I work on ByLab Rooms as part of Globaltec’s Unity team. Students explore history by talking to people from different eras.'],
    topics: [
      ['pessoas', 'Personagens', 'Characters', 'Seis personagens históricos recebem os estudantes no ambiente 3D desenvolvido em Unity e C#.', 'Six historical figures meet students in a 3D environment built with Unity and C#.'],
      ['livro', 'Diálogo', 'Dialogue', 'As perguntas do estudante guiam a conversa com cada personagem, com apoio de inteligência artificial.', 'Students steer AI-assisted conversations with each character by asking questions.'],
      ['globo', 'ByClass', 'ByClass', 'A integração com a plataforma educacional da Globaltec conecta a atividade em VR ao restante da experiência de ensino.', 'Integration with Globaltec’s learning platform connects the VR activity to the rest of the classroom experience.']
    ]
  },
  {
    slug: 'mestre-de-negocios', title: 'Mestre de Negócios', platform: 'VR', studio: 'Luby · Sebrae Paraná', year: 2023,
    genre: ['Gestão em VR', 'Business in VR'], video: 'IzwTa-pLRKY',
    summary: ['Tome decisões sobre tempo, caixa e concorrência no ritmo do jogo.', 'Make decisions about time, cash flow and competition to the beat.'],
    intro: ['Apresentado na Feira do Empreendedor de 2023, o jogo leva situações de gestão para uma arena rítmica em realidade virtual.', 'Shown at the 2023 Feira do Empreendedor, the game brings business decisions into a VR rhythm arena.'],
    topics: [
      ['controle', 'Ritmo', 'Rhythm', 'As escolhas acontecem em movimento. Sinais visuais e a vibração dos controles indicam o resultado da ação.', 'Players make choices in motion. Visual cues and controller vibrations communicate the result.'],
      ['engrenagem', 'Estados', 'States', 'Uma máquina de estados separa as etapas da partida. Cada etapa reage apenas aos eventos relevantes para ela.', 'A state machine separates the phases of a session. Each phase reacts only to the events it needs.'],
      ['pasta', 'Reutilização', 'Object pooling', 'Os objetos que aparecem repetidamente voltam a um conjunto de instâncias disponíveis para a próxima sequência.', 'Frequently used objects return to a pool so the next sequence can reuse them.']
    ],
    link: ['Ler no Sebrae Paraná', 'Sebrae Paraná article', 'https://pr.agenciasebrae.com.br/cultura-empreendedora/feira-do-empreendedor-tera-conteudo-empresarial-em-experiencia-de-games/']
  },
  {
    slug: 'a-guardia-da-floresta', title: 'A Guardiã da Floresta', platform: 'PC', studio: 'Game Jam Plus', year: 2020, shots: [2,3,1],
    genre: ['Estratégia 2D', '2D strategy'],
    summary: ['Guie Caipora pela mata para libertar animais silvestres.', 'Guide Caipora through the forest to free wild animals.'],
    intro: ['Neste protótipo da Game Jam Plus, Caipora protege os animais da floresta. O relógio corre enquanto você procura as jaulas e afugenta os caçadores.', 'In this Game Jam Plus prototype, Caipora protects the animals of the forest. Race the clock to find cages and scare off hunters.'],
    topics: [
      ['controle', 'Movimento', 'Movement', 'Use as setas para percorrer a mata em busca das jaulas.', 'Move with the arrow keys to find cages in the forest.'],
      ['audio', 'Rugido', 'Roar', 'Aperte E para soltar um rugido de onça e espantar os caçadores.', 'Press E to roar like a jaguar and scare hunters away.'],
      ['estrela', 'Resgate', 'Rescue', 'Pressione Espaço para soltar o animal. O contador registra cada resgate feito antes do fim do tempo.', 'Press Space to free the animal. The counter tracks every rescue before time runs out.']
    ],
    link: ['Abrir no itch.io', 'View on itch.io', 'https://kdclistenys.itch.io/the-guardian-of-the-forest']
  },
  {
    slug: 'manabi', title: 'MANABI', platform: 'VR', studio: 'Vale', year: 2022,
    genre: ['Simulação industrial', 'Industrial simulation'], video: 't8_RQFAzh38',
    summary: ['Uma simulação do descarregamento de vagões para a Vale.', 'A railcar unloading simulation for Vale.'],
    intro: ['O treinamento recria o pátio ferroviário em 3D. Dentro do headset, o participante acompanha a preparação e o descarregamento de um vagão.', 'The simulation recreates an industrial rail yard in 3D. In the headset, participants experience the preparation and unloading of a railcar.'],
    topics: [
      ['monitor', 'Ambiente', 'Environment', 'O cenário dá contexto às tarefas com os equipamentos e vagões do pátio industrial.', 'Equipment and railcars provide the setting for each training task.'],
      ['controle', 'Etapas', 'Steps', 'A atividade divide o procedimento em ações que o participante pratica em sequência.', 'The simulation breaks the procedure into individual actions practiced in sequence.'],
      ['audio', 'Retorno', 'Feedback', 'Imagem, som e vibração nos controles comunicam o resultado de uma interação antes de a próxima começar.', 'Visual, audio and haptic cues communicate the outcome of each interaction before the next begins.']
    ]
  },
  {
    slug: 'treinamento-nr-35', title: 'Treinamento NR 35', platform: 'VR', studio: 'Miniverso',
    genre: ['Simulação em VR', 'VR simulation'], drive: '1XyjwkZOjy-jg2tC7sZqptIIQJJIZDgOW',
    summary: ['Trabalho em altura em um cenário de treinamento virtual.', 'A virtual training environment for working at height.'],
    intro: ['A simulação em Unity organiza a prática em etapas. A cada objetivo, o sistema verifica a interação e registra o progresso do participante.', 'This Unity simulation guides participants through a series of tasks. At each step the system checks the interaction and records progress.'],
    topics: [
      ['monitor', 'Cena 3D', '3D scene', 'O Universal Render Pipeline equilibra a leitura dos objetos na cena com o desempenho em VR.', 'The Universal Render Pipeline balances object visibility with real-time performance in VR.'],
      ['engrenagem', 'Validação', 'Validation', 'Cada estado do treinamento define um objetivo e as condições de avanço. Os componentes de interação notificam a interface por eventos.', 'Each training state defines a goal and its completion criteria. Interaction components update the interface through events.'],
      ['globo', 'Resultados', 'Results', 'Uma API registra os resultados e o progresso em banco de dados para os relatórios de treinamento.', 'An API stores results and progress in a database for training reports.']
    ]
  },
  {
    slug: 'rasgando-os-ceus', title: 'Rasgando os Céus', platform: 'Mobile', studio: 'Luby', year: 2024, art: true,
    genre: ['Quiz bíblico', 'Bible quiz'],
    summary: ['Responda a perguntas bíblicas para desbloquear conquistas.', 'Answer Bible questions to unlock achievements.'],
    intro: ['No quiz mobile da Igreja Rasgando os Céus, cada rodada de perguntas contribui para a progressão do jogador e rende recompensas.', 'In this mobile quiz for Igreja Rasgando os Céus, each round contributes to player progress and unlocks rewards.'],
    topics: [
      ['pessoas', 'Identidade', 'Identity', 'O jogador entra no aplicativo com a conta Google.', 'Players sign in with a Google account.'],
      ['estrela', 'Progresso', 'Progress', 'As respostas alimentam o sistema de conquistas. O aplicativo usa o Firebase para os dados do jogo.', 'Answers contribute to achievements. The app uses Firebase for game data.'],
      ['globo', 'Integrações', 'Integrations', 'O quiz se comunica com uma API hospedada na Azure e com os serviços da igreja.', 'The quiz communicates with an Azure-hosted API and the church’s services.']
    ]
  },
  {
    slug: 'laughtale', title: 'Laughtale', platform: 'PC', studio: 'Global Game Jam', year: 2024, art: true,
    genre: ['Aventura 2D', '2D adventure'],
    summary: ['Ajude Laura a restaurar o Núcleo da Risada.', 'Help Laura restore the Core of Laughter.'],
    intro: ['Criado na Global Game Jam de 2024, Laughtale é uma aventura para Windows feita em Unity. Laura percorre um reino em busca das relíquias que podem devolver a risada ao mundo.', 'Made with Unity for Windows during Global Game Jam 2024, Laughtale follows Laura through a kingdom in search of relics that can bring laughter back to the world.'],
    topics: [
      ['globo', 'O reino', 'The kingdom', 'A câmera acompanha Laura de cima enquanto ela explora os mapas em 2D.', 'A top-down camera follows Laura as she explores the 2D maps.'],
      ['pessoas', 'Encontros', 'Encounters', 'Pelo caminho, Laura conversa com habitantes do reino e encontra guardiões.', 'Along the way, Laura talks to the inhabitants of the kingdom and encounters guardians.'],
      ['losango', 'Relíquias', 'Relics', 'A busca pelas relíquias conduz a jornada até o Núcleo da Risada.', 'The search for relics leads Laura toward the Core of Laughter.']
    ],
    link: ['Global Game Jam 2024', 'Global Game Jam 2024', 'https://globalgamejam.org/games/2024/laughtale-1']
  },
  {
    slug: 'desafio-entre-maes', title: 'Desafio Entre Mães', platform: 'VR', studio: 'Entre Mães', year: 2024,
    genre: ['Jogo de ritmo', 'Rhythm game'], video: 'GoXrIOuXFUQ',
    summary: ['Acerte blocos no ritmo das perguntas sobre empreendedorismo.', 'Hit blocks to answer questions about entrepreneurship.'],
    intro: ['Uma experiência para mães e filhos sobre empreendedorismo feminino. Em vez de marcar uma alternativa na tela, o participante acerta o bloco que representa a sua resposta.', 'A game about women in business for mothers and children. Players answer by striking a moving block with their VR controllers.'],
    topics: [
      ['controle', 'Respostas', 'Answers', 'Os blocos trazem as opções de resposta e chegam ao jogador em uma sequência rítmica.', 'Blocks carrying possible answers approach the player in a rhythmic sequence.'],
      ['estrela', 'Ranking', 'Leaderboard', 'A pontuação de cada participante aparece no ranking para comparação entre partidas.', 'Each participant’s score appears on a leaderboard for comparison across sessions.'],
      ['engrenagem', 'Objetos', 'Objects', 'Uma reserva de objetos reutilizáveis permite que os blocos voltem à pista sem recriar cada instância.', 'A pool of reusable objects lets blocks return to the track without recreating every instance.']
    ]
  },
  {
    slug: 'do-zero-a-um-milhao', title: 'Do Zero a Um Milhão', platform: 'PC', studio: 'Avati', year: 2024,
    genre: ['Jogo de tabuleiro 2D', '2D board game'], video: 'tLfwakYuTvE',
    summary: ['Um caminho ilustrado entre a largada e a chegada.', 'An illustrated trail from start to finish.'],
    intro: ['No jogo da Avati, o tabuleiro lembra um mapa desenhado em papel. Uma trilha pontilhada conecta as casas, e um placar acompanha a partida.', 'In this project for Avati, the board looks like a map drawn on paper. A dotted trail connects the spaces and a score display tracks the game.'],
    topics: [
      ['bandeira', 'Percurso', 'Route', 'A trilha passa por cactos e construções até a casa final, marcada com uma bandeira.', 'The trail winds past cacti and buildings to a finish flag.'],
      ['monitor', 'Interface', 'Interface', 'O placar fica no canto do mapa para deixar o percurso inteiro visível.', 'The score sits in the corner of the map, keeping the route in view.']
    ]
  }
];
