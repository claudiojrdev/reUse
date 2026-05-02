// src/mocks/ProjectsMock.ts
import { type ProjectsMock } from '../types';
import usersMock from './UsersMock';
export const projectsMock: ProjectsMock = [
  {
    id: 1,
    author: usersMock[0],
    title: 'Horta Vertical Sustentável com Garrafas PET',
    cover:
      '/projetos/horta/capa-1.jpg',
    photosUrls: [
      '/projetos/horta/capa-2.png',
    ],
    content:
      'Transforme sua varanda ou parede vazia em um supermercado orgânico particular! Este projeto ensina, em detalhes minuciosos, como reaproveitar garrafas PET que levariam 400 anos para se decompor, criando um sistema de horta vertical autoirrigável e esteticamente agradável. É a solução perfeita para ambientes urbanos compactos, permitindo o cultivo de manjericão, hortelã, cebolinha, salsinha e até tomates-cereja. Além da economia no mercado, você ganha em saúde mental (terapia ocupacional) e qualidade alimentar, livre de agrotóxicos.',
    createdAt: '2025-11-01T10:30:00Z',
    tags: ['Reciclagem', 'Horta Urbana', 'Apartamento', 'PET'],
    socialStats: {
      likes: 452,
      comments: [
        {
          id: 1001,
          author: usersMock[2],
          content:
            'Fiz o meu e ficou incrível! Já estou colhendo cebolinha. Uma dúvida: quanto tempo dura a garrafa exposta ao sol direto?',
          createdAt: '2025-11-03T15:00:00Z',
        },
        {
          id: 1004,
          author: usersMock[4],
          content: 'Posso usar garrafa de amaciante em vez de PET?',
          createdAt: '2025-11-04T09:00:00Z',
        },
      ],
    },
    projectSteps: [
      {
        id: 10,
        title: 'Seleção, Separação e Higienização Profunda',
        cover: '/projetos/horta/passo1-1.png',
        photosUrls: [],
        content:
          'Não subestime esta etapa! Reúna 5 garrafas PET de 2 litros, de preferência idênticas (mesma marca) para que se encaixem perfeitamente. Lave o interior com água e detergente neutro. Para remover o rótulo e aquela cola difícil: mergulhe em água morna por 15 minutos. Se sobrar cola, use um algodão com óleo de cozinha ou removedor de esmaltes. O plástico deve estar cristalino para garantir a estética da sua horta.',
        socialStats: {
          likes: 45,
          comments: [
            {
              id: 1006,
              author: usersMock[1],
              content:
                'Dica de ouro: Água quente com bicarbonato tira a cola sem esforço nenhum!',
              createdAt: '2025-11-01T11:00:00Z',
            },
          ],
        },
      },
      {
        id: 11,
        title: 'Marcação e Corte da Janela de Plantio',
        cover: '/projetos/horta/passo2-1.png',
        photosUrls: ['/projetos/horta/passo2-2.png'],
        content:
          'Com uma caneta permanente, desenhe um retângulo na lateral da garrafa. A medida ideal é deixar 10cm a partir do fundo e 10cm a partir do gargalo sem cortar, criando a "janela" no meio. Inicie o corte com um estilete bem afiado (cuidado com os dedos!) e finalize com uma tesoura para ter precisão. Dica Pro: Passe uma lixa fina ou fita isolante nas bordas cortadas para evitar machucar as mãos quando for mexer na terra.',
        socialStats: { likes: 30, comments: [] },
      },
      {
        id: 12,
        title: 'Perfuração Estratégica para Drenagem',
        cover: '/projetos/horta/passo3-1.png',
        photosUrls: ['/projetos/horta/passo3-2.png'],
        content:
          'A drenagem é vital para evitar o apodrecimento das raízes. Faça 4 furos de 5mm na parte de baixo da garrafa (oposta à janela). Além disso, faça 2 furos laterais próximos ao gargalo e 2 próximos ao fundo (alinhados horizontalmente) para passar a corda de sustentação. Se não tiver furadeira, aqueça um prego grande no fogão (segurando com alicate) e derreta o plástico cuidadosamente.',
        socialStats: {
          likes: 52,
          comments: [
            {
              id: 1007,
              author: usersMock[3],
              content:
                'Usei o prego quente, mas deixei esquentar demais e o furo ficou gigante. Cuidado gente, o plástico derrete rápido!',
              createdAt: '2025-11-01T12:30:00Z',
            },
          ],
        },
      },
      {
        id: 13,
        title: 'Montagem do Sistema Suspenso',
        cover: '/projetos/horta/passo4-1.png',
        photosUrls: [],
        content:
          'Corte dois pedaços longos de corda de nylon (varal) ou arame galvanizado. Passe pelos furos laterais conectando as garrafas uma embaixo da outra, como uma escada. O segredo: Abaixo de cada furo de cada garrafa, faça um nó firme na corda ou use uma arruela metálica amarrada. Isso impede que a garrafa escorregue para baixo com o peso da terra molhada. Deixe 15cm de distância entre cada garrafa para a planta crescer.',
        socialStats: { likes: 60, comments: [] },
      },
    ],
  },
  {
    id: 2,
    author: usersMock[1],
    title: 'Luminária Industrial com Latas de Alumínio',
    cover:
      '/projetos/luminaria/capa-1.png',
    photosUrls: [],
    content:
      'Este projeto transforma simples latas de leite em pó ou conservas em peças de design sofisticado. A técnica consiste em perfurar o metal criando desenhos que, quando iluminados por dentro, projetam sombras mágicas nas paredes. Ideal para quartos infantis (como luz noturna) ou para criar um clima romântico na sala de jantar. O custo é quase zero e o resultado parece comprado em loja de decoração.',
    createdAt: '2025-10-28T14:00:00Z',
    tags: ['Reciclagem', 'Decoração', 'Iluminação', 'DIY'],
    socialStats: {
      likes: 810,
      comments: [
        {
          id: 2001,
          author: usersMock[3],
          content: 'A lata não esquenta muito a ponto de queimar a mão?',
          createdAt: '2025-10-29T10:00:00Z',
        },
      ],
    },
    projectSteps: [
      {
        id: 20,
        title: 'Limpeza e Congelamento Estrutural',
        cover: '/projetos/luminaria/passo1-1.png',
        photosUrls: ['/projetos/luminaria/passo1-2.png'],
        content:
          'Remova o rótulo e lave bem. Aqui está o segredo que ninguém conta: encha a lata com água até a borda e coloque no congelador até virar uma pedra de gelo sólida. Por que? Porque quando você for martelar para fazer os furos, o gelo vai impedir que a lata amasse ou deforme, garantindo um formato cilíndrico perfeito no final.',
        socialStats: { likes: 22, comments: [] },
      },
      {
        id: 21,
        title: 'Design e Perfuração',
        cover: '/projetos/luminaria/passo2-1.png',
        photosUrls: [],
        content:
          'Tire a lata do congelador e apoie-a sobre uma toalha dobrada (para não rolar). Cole com fita adesiva um papel com o desenho que você quer (estrelas, espirais, nomes). Usando um prego fino e martelo, bata nos pontos do desenho. Como tem gelo dentro, o furo fica limpo e a lata não amassa. Seja rápido antes que o gelo derreta muito! Depois, deixe o gelo derreter e seque bem.',
        socialStats: {
          likes: 75,
          comments: [
            {
              id: 2003,
              author: usersMock[0],
              content:
                'Genial a técnica do gelo! Tentei fazer sem isso uma vez e amassei a lata toda. Vivendo e aprendendo.',
              createdAt: '2025-10-30T14:00:00Z',
            },
          ],
        },
      },
      {
        id: 22,
        title: 'Pintura e Acabamento Estético',
        cover: '/projetos/luminaria/passo3-1.png',
        photosUrls: ['/projetos/luminaria/passo3-2.png'],
        content:
          'Com a lata seca e na temperatura ambiente, aplique um primer para metais se possível. Depois, use tinta spray (preto fosco, cobre ou dourado ficam lindos). Dê batidinhas leves com o spray a 30cm de distância. Aplique 2 a 3 demãos finas em vez de uma grossa para não escorrer. Pinte também o interior se quiser refletir uma cor diferente.',
        socialStats: { likes: 41, comments: [] },
      },
      {
        id: 23,
        title: 'Eletrônica e Montagem',
        cover: '/projetos/luminaria/passo4-1.png',
        photosUrls: [],
        content:
          'Faça um furo maior no centro do fundo da lata usando uma furadeira com broca de metal larga ou alargando com um prego grosso. Passe o fio elétrico, conecte a um soquete E27 de porcelana ou plástico por dentro da lata. Fixe bem para o fio não soltar. Instale a lâmpada LED e teste. Use uma base de madeira se quiser transformar em abajur de mesa.',
        socialStats: { likes: 62, comments: [] },
      },
    ],
  },
  {
    id: 3,
    author: usersMock[2],
    title: 'Composteira Doméstica em Baldes (Vermicompostagem)',
    cover:
      '/projetos/composteira/capa-1.jpg',
    photosUrls: [],
    content:
      'A compostagem é a reciclagem da natureza. Este sistema de 3 andares permite que você processe restos de frutas, legumes e verduras dentro do seu apartamento, sem cheiro ruim e sem atrair insetos. O resultado é um "ouro negro" (húmus) para suas plantas e um fertilizante líquido super potente. O segredo está no equilíbrio químico e na aeração, que vamos explicar passo a passo.',
    createdAt: '2025-11-05T09:15:00Z',
    tags: ['Sustentabilidade', 'Lixo Zero', 'Compostagem', 'Apartamento'],
    socialStats: {
      likes: 1204,
      comments: [
        {
          id: 3001,
          author: usersMock[0],
          content:
            'Eu tinha pavor de ter cheiro de lixo na cozinha, mas seguindo a regra da serragem realmente fica com cheiro de terra molhada. Incrível!',
          createdAt: '2025-11-06T08:00:00Z',
        },
        {
          id: 3002,
          author: usersMock[4],
          content: 'Onde consigo essas minhocas específicas?',
          createdAt: '2025-11-06T09:00:00Z',
        },
      ],
    },
    projectSteps: [
      {
        id: 30,
        title: 'Preparação e Perfuração dos Baldes',
        cover: '/projetos/composteira/passo1-1.png',
        photosUrls: [],
        content:
          'Use 3 baldes iguais (de margarina 15kg são ótimos). Lave bem. Nos baldes SUPERIOR e DO MEIO (digestores), faça muitos furos no fundo com broca de 4mm ou 5mm. Esses furos permitem que o líquido escorra e que as minhocas subam e desçam. Nas laterais superiores desses dois baldes, faça furos bem fininhos (1mm ou 2mm) para entrada de oxigênio (as minhocas respiram!). O balde da BASE (coletor) NÃO deve ter furos no fundo, pois guardará o líquido.',
        socialStats: { likes: 112, comments: [] },
      },
      {
        id: 31,
        title: 'Montagem da Torre e Torneira',
        cover: '/projetos/composteira/passo2-1.png',
        photosUrls: [],
        content:
          'Empilhe na ordem: Balde Base (sem furos) embaixo -> Balde do Meio -> Balde Superior -> Tampa. Opcional, mas recomendado: Instale uma torneira de filtro simples na parte inferior do Balde Base. Isso facilita muito retirar o chorume (biofertilizante) semanalmente sem precisar desmontar a torre toda.',
        socialStats: { likes: 90, comments: [] },
      },
      {
        id: 32,
        title: 'Iniciação e Alimentação (Cama das Minhocas)',
        cover: '/projetos/composteira/passo3-1.png',
        photosUrls: [],
        content:
          'No balde de cima, faça uma "cama" de 5cm de serragem grossa ou folhas secas úmidas e coloque as minhocas. Comece a colocar os restos de comida em um canto. REGRA DE OURO: Para cada volume de comida (nitrogênio), cubra com o dobro de serragem/folhas secas (carbono). Isso impede o mau cheiro e moscas. NUNCA coloque: carnes, laticínios, óleos, fezes de pet ou frutas cítricas em excesso.',
        socialStats: {
          likes: 150,
          comments: [
            {
              id: 3004,
              author: usersMock[1],
              content:
                'Coloquei casca de limão e minhas minhocas tentaram fugir. É verdade, evitem cítricos!',
              createdAt: '2025-11-05T14:00:00Z',
            },
          ],
        },
      },
      {
        id: 33,
        title: 'Rodízio dos Baldes e Colheita',
        cover: '/projetos/composteira/passo4-1.png',
        photosUrls: [],
        content:
          'Quando o balde de cima encher (leva cerca de 1 mês), troque-o de lugar com o balde do meio (que deve estar vazio). O balde cheio vai para o meio "descansar" e as minhocas terminarão de comer tudo. Após mais 30 ou 40 dias, o conteúdo do balde do meio será terra preta e cheirosa (húmus). Peneire para separar as minhocas (devolva-as à composteira) e use o adubo nas plantas.',
        socialStats: { likes: 130, comments: [] },
      },
    ],
  },
  {
    id: 4,
    author: usersMock[3],
    title: 'Organizador de Mesa Escultural com Rolos',
    cover:
      '/projetos/organizador/capa-1.png',
    photosUrls: [],
    content:
      'Um projeto de "Upcycling" (reutilização criativa) perfeito para iniciantes e para fazer com crianças. Usando apenas rolos de papel higiênico e papel toalha, que iriam para o lixo, você cria um organizador de mesa funcional e moderno. A ideia é brincar com alturas diferentes para acomodar desde clipes e borrachas até tesouras e réguas grandes, mantendo seu Home Office ou a mesa de estudos impecável.',
    createdAt: '2025-10-15T12:00:00Z',
    tags: ['Organização', 'DIY', 'Papelão', 'Escritório'],
    socialStats: { likes: 315, comments: [] },
    projectSteps: [
      {
        id: 40,
        title: 'Planejamento do Layout e Cortes',
        cover: '/projetos/organizador/passo1-1.png',
        photosUrls: ['/projetos/organizador/passo1-2.png'],
        content:
          'Reúna cerca de 7 a 10 rolos. Misture rolos de papel toalha (mais longos) e higiênico. Corte alguns rolos de higiênico pela metade ou na diagonal para criar nichos para objetos pequenos (borrachas, apontadores). Antes de colar, monte o "quebra-cabeça" na mesa testando posições até achar um formato bonito e funcional.',
        socialStats: { likes: 15, comments: [] },
      },
      {
        id: 41,
        title: 'Revestimento e Personalização',
        cover: '/projetos/organizador/passo2-1.png',
        photosUrls: [],
        content:
          'Esta etapa define a durabilidade. Você pode pintar com tinta PVA (duas demãos) ou encapar. Para encapar: corte o papel de presente, tecido ou contact sobrando 2cm em cima e embaixo. Passe cola branca com rolinho para não enrugar. Dobre as sobras para dentro do rolo para fazer um acabamento perfeito na borda, evitando que o papelão desfie com o uso.',
        socialStats: { likes: 30, comments: [] },
      },
      {
        id: 42,
        title: 'Base e Unificação',
        cover: '/projetos/organizador/passo3-1.png',
        photosUrls: [],
        content:
          'Corte um pedaço de papelão paraná ou de uma caixa de sapatos no formato do seu conjunto de rolos (desenhe o contorno com lápis). Cole os rolos na base usando cola quente para fixação rápida ou cola branca extra forte (deixe secar com pesos em cima). Importante: Cole também as laterais dos rolos uns nos outros, criando um bloco sólido e estável.',
        socialStats: {
          likes: 42,
          comments: [
            {
              id: 4001,
              author: usersMock[0],
              content:
                'Tentei com cola branca escolar lavável e soltou tudo depois de uma semana. Tem que ser cola extra forte ou quente mesmo!',
              createdAt: '2025-10-16T09:00:00Z',
            },
          ],
        },
      },
    ],
  },
  {
    id: 5,
    author: usersMock[4],
    title: 'Ecobag T-Shirt: Transforme sua Camiseta Velha',
    cover:
      '/projetos/ecobag/capa-1.png',
    photosUrls: [],
    content:
      'Sabe aquela camiseta com estampa legal mas que furou embaixo do braço ou manchou? Não jogue fora! Em 15 minutos você a transforma em uma sacola retornável (Ecobag) super estilosa e lavável. O melhor deste projeto é a técnica "No-Sew" (sem costura), baseada em nós, que aguenta muito peso (5kg a 8kg dependendo do tecido). Perfeita para ir à feira, praia ou carregar livros.',
    createdAt: '2025-11-03T17:45:00Z',
    tags: ['Sem Costura', 'Upcycling', 'Moda', 'DIY'],
    socialStats: {
      likes: 950,
      comments: [
        {
          id: 5001,
          author: usersMock[1],
          content:
            'Genial! Fiz com uma camiseta da banda favorita que não servia mais, agora uso todo dia.',
          createdAt: '2025-11-04T10:00:00Z',
        },
      ],
    },
    projectSteps: [
      {
        id: 50,
        title: 'Corte Estrutural das Alças',
        cover: '/projetos/ecobag/passo1-1.png',
        photosUrls: [],
        content:
          'Estenda a camiseta bem lisa numa mesa. Com tesoura de tecido (bem afiada), corte fora as mangas seguindo a linha da costura (mas deixe a costura na parte que sai, para reforçar a alça). Corte a gola fora também, cavando um pouco mais fundo se quiser uma abertura maior para a sacola. O que sobrou nos ombros serão suas alças. Estique o tecido para ele enrolar as bordas.',
        socialStats: { likes: 77, comments: [] },
      },
      {
        id: 51,
        title: 'Preparação das Franjas',
        cover: '/projetos/ecobag/passo2-1.png',
        photosUrls: ['/projetos/ecobag/passo2-2.png'],
        content:
          'Na parte inferior (bainha), determine a profundidade da sacola. Faça cortes verticais de 7cm a 10cm de altura, com distância de 2cm entre eles, criando franjas ao longo de toda a largura da camiseta. Corte a frente e as costas juntas. Importante: Corte também as laterais dobradas para que a primeira e a última franja fiquem separadas.',
        socialStats: { likes: 90, comments: [] },
      },
      {
        id: 52,
        title: 'Técnica de Amarração de Segurança',
        cover: '/projetos/ecobag/passo3-1.png',
        photosUrls: [],
        content:
          'Agora vamos fechar o fundo. Pegue a franja da frente e a de trás correspondente e dê um nó duplo BEM apertado. Faça isso em todas. Passo Extra de Segurança: Pegue uma franja de um par já amarrado e dê um nó com a franja do par vizinho. Isso fecha os buraquinhos entre os nós. Se não quiser as franjas aparecendo, vire a camiseta do avesso antes de começar a amarrar.',
        socialStats: {
          likes: 120,
          comments: [
            {
              id: 5002,
              author: usersMock[2],
              content:
                'Meus nós soltaram quando coloquei peso. O que eu fiz de errado?',
              createdAt: '2025-11-05T12:00:00Z',
            },
          ],
        },
      },
    ],
  },
  {
    id: 6,
    author: usersMock[4],
    title: 'Sofá de Jardim Lounge com Paletes',
    cover:
      '/projetos/sofa/capa-1.png',
    photosUrls: ['/projetos/sofa/capa-2.png'],
    content:
      'Ter móveis confortáveis na área externa costuma ser caro, mas este projeto muda isso. Usando paletes industriais (PBR são os mais fortes), vamos construir um sofá modular estilo "lounge". O segredo de um móvel de palete que não parece "lixo" está inteiramente no acabamento: lixamento exaustivo e impermeabilização correta. Com futons coloridos, vira a peça central da sua varanda.',
    createdAt: '2025-09-30T08:00:00Z',
    tags: ['Móveis', 'Palete', 'Jardim', 'Decoração'],
    socialStats: {
      likes: 1530,
      comments: [
        {
          id: 6001,
          author: usersMock[3],
          content: 'Onde vocês conseguem paletes de graça ou baratos?',
          createdAt: '2025-10-01T09:00:00Z',
        },
      ],
    },
    projectSteps: [
      {
        id: 60,
        title: 'Inspeção e Lixamento Pesado',
        cover: '/projetos/sofa/passo1-1.png',
        photosUrls: ['/projetos/sofa/passo1-2.png'],
        content:
          'Escolha paletes secos e sem manchas de óleo. A madeira de palete é bruta e cheia de farpas perigosas. Use uma lixadeira (orbital ou de cinta) começando com lixa grão 40 ou 60 (para desbaste grosso) e finalize com lixa 100 ou 120 para deixar liso ao toque. Lixe bem os cantos e quinas. Use óculos e máscara PFF2, pois solta muita poeira.',
        socialStats: { likes: 88, comments: [] },
      },
      {
        id: 61,
        title: 'Tratamento Químico e Impermeabilização',
        cover: '/projetos/sofa/passo2-1.png',
        photosUrls: [],
        content:
          'Antes de pintar, aplique um cupinicida preventivo, pois paletes velhos podem ter ovos de pragas. Depois de seco, aplique o acabamento. Se for ficar na chuva, use "Stain Impregnante" (que penetra na madeira e não descasca) ou Verniz Marítimo (que cria uma película). Aplique 3 demãos, lixando levemente entre elas.',
        socialStats: {
          likes: 110,
          comments: [
            {
              id: 6003,
              author: usersMock[2],
              content:
                'Recomendo muito o Stain. O verniz com o tempo racha no sol e tem que lixar tudo de novo pra reaplicar. O Stain é só passar por cima.',
              createdAt: '2025-10-02T11:00:00Z',
            },
          ],
        },
      },
      {
        id: 62,
        title: 'Montagem e Travamento',
        cover: '/projetos/sofa/passo3-1.png',
        photosUrls: ['/projetos/sofa/passo3-2.png'],
        content:
          'Para uma altura confortável de assento (40-45cm), empilhe dois paletes. Parafuse um no outro usando parafusos longos ou chapas metálicas de junção nas laterais, para que não deslizem. Para o encosto, você pode fixar um palete na vertical na parte de trás usando mãos-francesas reforçadas ou parafusos em L grandes. Se quiser mobilidade, instale rodízios de silicone com trava na base.',
        socialStats: { likes: 140, comments: [] },
      },
      {
        id: 63,
        title: 'Estofamento e Decoração',
        cover: '/projetos/sofa/passo4-1.png',
        photosUrls: [],
        content:
          'Não adianta ter um sofá bonito e duro. Invista em espuma de densidade D33 (mais firme) ou D28 (mais macia) cortada no tamanho do palete (geralmente 1,20m x 0,80m). Encape com tecido Acquablock ou lona de caminhão se for área aberta. Encha de almofadas coloridas para esconder o encosto duro de madeira.',
        socialStats: { likes: 200, comments: [] },
      },
    ],
  },
  {
    id: 7,
    author: usersMock[4],
    title: 'Conjunto de Vasos Rústicos com Vidros',
    cover:
      '/projetos/vasos/capa-1.png',
    photosUrls: [],
    content:
      'Sabe aqueles vidros de conserva, palmito, azeitona ou geleia que sempre sobram? Eles são materiais de altíssima qualidade. Neste projeto, vamos usar técnicas de texturização e adereços naturais (sisal e juta) para criar um conjunto de vasos estilo "Farmhouse" ou Boho. Servem para flores, como porta-escovas de dente, porta-velas ou organizadores de talheres em festas.',
    createdAt: '2025-11-06T13:20:00Z',
    tags: ['Reciclagem', 'Decoração', 'Vidro', 'Organização'],
    socialStats: { likes: 622, comments: [] },
    projectSteps: [
      {
        id: 70,
        title: 'Remoção Química de Rótulos',
        cover: '/projetos/vasos/passo1-1.png',
        photosUrls: ['/projetos/vasos/passo1-2.png'],
        content:
          'O segredo para um vidro brilhante: Deixe de molho em água fervendo com detergente. O rótulo sai quase inteiro. Para a cola grudenta que sobra, faça uma pastinha de Bicarbonato de Sódio + Óleo de Cozinha. Esfregue na cola e deixe agir por 10 minutos. Sai tudo sem riscar o vidro! Finalize limpando com álcool para tirar a gordura.',
        socialStats: { likes: 40, comments: [] },
      },
      {
        id: 71,
        title: 'Técnicas de Pintura (Fosca ou Brilhante)',
        cover: '/projetos/vasos/passo2-1.png',
        photosUrls: [],
        content:
          'Opção A (Vitrificado): Misture cola branca com corante alimentício e pinte POR DENTRO, girando o vidro até cobrir tudo. Deixe secar de boca pra baixo (cria um efeito translúcido lindo). Opção B (Rústico): Pinte POR FORA com tinta Chalk Paint ou tinta spray fosca. Para dar textura, passe cola em alguns pontos e jogue areia fina antes de pintar.',
        socialStats: { likes: 65, comments: [] },
      },
      {
        id: 72,
        title: 'Adornos com Fibras Naturais',
        cover: '/projetos/vasos/passo3-1.png',
        photosUrls: [],
        content:
          'Para o toque final, use corda de sisal, barbante cru ou juta. Passe um pingo de cola quente no vidro e comece a enrolar a corda bem apertada. Você pode cobrir só a rosca da tampa, só a base, ou o vidro até a metade. Finalize com um laço de renda ou cole uma flor seca de "sempre-viva" no nó. Combinações de 3 potes com alturas diferentes ficam ótimas na decoração.',
        socialStats: { likes: 80, comments: [] },
      },
    ],
  },
  {
    id: 8,
    author: usersMock[3],
    title: 'Fogãozinho Gourmet de Papelão',
    cover:
      '/projetos/fogao/capa-1.png',
    photosUrls: [],
    content:
      'Esqueça os brinquedos de plástico caros. Com uma caixa de papelão grande e muita criatividade, você constrói uma cozinha de brinquedo que vai entreter as crianças por horas. Este projeto estimula o jogo simbólico (faz-de-conta), essencial para o desenvolvimento infantil. Vamos criar forno que abre, botões que giram e bocas de fogão realistas usando sucata.',
    createdAt: '2025-10-10T11:00:00Z',
    tags: ['Crianças', 'Brinquedo', 'Papelão', 'Reciclagem'],
    socialStats: {
      likes: 730,
      comments: [
        {
          id: 8001,
          author: usersMock[1],
          content:
            'Minha filha amou! Passamos a tarde toda brincando. Dica: usei uma caixa de fraldas, tem o tamanho perfeito.',
          createdAt: '2025-10-11T14:00:00Z',
        },
      ],
    },
    projectSteps: [
      {
        id: 80,
        title: 'Estrutura e Corte do Forno',
        cover: '/projetos/fogao/passo1-1.png',
        photosUrls: ['/projetos/fogao/passo1-2.png'],
        content:
          'Pegue uma caixa retangular resistente e feche bem todas as abas com fita larga. Na face frontal, desenhe a porta do forno. Corte com estilete apenas a parte de cima e as laterais, dobrando a parte de baixo para a porta abrir como um forno real (para baixo). Na porta, recorte um quadrado no meio e cole um pedaço de folha de acetato ou plástico grosso transparente por dentro para fazer o "vidro".',
        socialStats: { likes: 35, comments: [] },
      },
      {
        id: 81,
        title: 'Bocas do Fogão e Grelhas',
        cover: '/projetos/fogao/passo2-1.png',
        photosUrls: [],
        content:
          'Para as bocas, use 4 CDs velhos (lado brilhante pra cima) colados no topo da caixa. Se não tiver, corte círculos de EVA preto. Para fazer as grelhas, cole palitos de picolé pintados de preto formando uma cruz ("+") ou asterisco sobre cada CD. Isso dá uma tridimensionalidade incrível ao brinquedo.',
        socialStats: { likes: 50, comments: [] },
      },
      {
        id: 82,
        title: 'Mecanismo de Botões Giratórios',
        cover: '/projetos/fogao/passo3-1.png',
        photosUrls: [],
        content:
          'Este é o charme: Use tampinhas de garrafa PET ou de suco (maiores). Faça um furo no centro da tampa e um na caixa. Passe o gargalo cortado de uma garrafa PET pelo buraco da caixa e rosqueie a tampa por fora? Não! Método mais fácil: Passe um parafuso com porca, deixando um pouco frouxo para a criança conseguir girar. Cole um adesivo de seta na tampa para indicar a temperatura.',
        socialStats: { likes: 61, comments: [] },
      },
      {
        id: 83,
        title: 'Pintura e Acessórios',
        cover: '/projetos/fogao/passo4-1.png',
        photosUrls: ['/projetos/fogao/passo4-2.png'],
        content:
          'Pinte o fogão! Prata ou Inox (tinta spray) fica moderno, cores pastel ficam vintage. Cole ganchinhos adesivos na lateral para pendurar pano de prato e colheres. Se sobrar papelão, faça um painel traseiro (splashback) para colar fotos de "azulejos" ou desenhar um relógio timer.',
        socialStats: { likes: 70, comments: [] },
      },
    ],
  },
  {
    id: 9,
    author: usersMock[2],
    title: 'Sabão Caseiro Potente (Reciclagem de Óleo)',
    cover: '/projetos/sabao-caseiro/capa-1.png',
    photosUrls: [],
    content:
      '⚠️ATENÇÃO MÁXIMA: PROJETO QUÍMICO. Requer luvas de borracha, óculos de proteção e local ventilado. Um litro de óleo contamina 25 mil litros de água. Fazer sabão é a forma mais nobre de reciclar esse resíduo. O resultado é um sabão de pedra super potente, excelente para lavar louça, roupas pesadas e tirar manchas, além de ser biodegradável.',
    createdAt: '2025-11-07T11:00:00Z',
    tags: ['Reciclagem', 'Limpeza', 'Química', 'Avançado'],
    socialStats: {
      likes: 1890,
      comments: [
        {
          id: 9001,
          author: usersMock[0],
          content:
            'Esse sabão limpa alumínio que é uma beleza. Faço sempre pra vender e ajuda na renda extra.',
          createdAt: '2025-11-08T10:00:00Z',
        },
      ],
    },
    projectSteps: [
      {
        id: 90,
        title: 'Preparo da Lixívia (Atenção aos Vapores)',
        cover: '/projetos/sabao-caseiro/passo1-1.png',
        photosUrls: [],
        content:
          'Use um balde de plástico grosso (PP). NUNCA use alumínio, pois a soda corrói o metal. Coloque 1,5 litros de água em temperatura ambiente. Adicione 1kg de Soda Cáustica em escamas (96-99% de pureza) devagar sobre a água. Afaste o rosto, pois vai soltar um vapor forte e a água vai esquentar sozinha a 80°C. Mexa com colher de pau (cabo longo) até dissolver e saia de perto. Deixe esfriar por 20 min.',
        socialStats: {
          likes: 110,
          comments: [
            {
              id: 9002,
              author: usersMock[1],
              content:
                'Gente, reforçando: É SODA NA ÁGUA. Se jogar água na soda pode explodir (espirrar para todo lado). Cuidado!',
              createdAt: '2025-11-07T12:00:00Z',
            },
          ],
        },
      },
      {
        id: 91,
        title: 'Filtragem e Mistura do Óleo',
        cover: '/projetos/sabao-caseiro/passo2-1.png',
        photosUrls: ['/projetos/sabao-caseiro/passo2-2.png'],
        content:
          'Peneire 5 litros de óleo de fritura usado. Use um pano fino ou Bombril na peneira para reter pedacinhos de comida (se passar comida, o sabão apodrece). Aqueça o óleo levemente até ficar morno (suportável ao toque, aprox. 40°C). Despeje o óleo devagar no balde da soda (já dissolvida) mexendo sempre.',
        socialStats: { likes: 95, comments: [] },
      },
      {
        id: 92,
        title: 'Saponificação (Ponto de Traço)',
        cover: '/projetos/sabao-caseiro/passo3-1.png',
        photosUrls: [],
        content:
          'Agora é braço! Mexa sem parar por 30 a 45 minutos. A mistura vai mudar de cor (ficar cremosa/doce de leite) e engrossar. O ponto certo é quando você levanta a colher e o sabão que cai deixa um "traço" ou marca na superfície. Opcional: Adicione 50ml de essência de citronela (espanta insetos) ou 1 copo de sabão em pó para aumentar a espuma.',
        socialStats: {
          likes: 130,
          comments: [
            {
              id: 9003,
              author: usersMock[3],
              content:
                'Bati na mão por 1 hora e não deu ponto. Posso usar mixer elétrico?',
              createdAt: '2025-11-08T14:00:00Z',
            },
          ],
        },
      },
      {
        id: 93,
        title: 'Enformar, Cortar e Curar',
        cover: '/projetos/sabao-caseiro/passo4-1.png',
        photosUrls: [],
        content:
          'Despeje em uma caixa de madeira forrada com saco de lixo plástico ou em formas de silicone. Deixe endurecer em local seco por 24h a 48h. Quando estiver firme, corte os tabletes. NÃO USE AINDA! O sabão precisa "curar" por 20 a 30 dias. Nesse tempo, a reação química termina e o pH baixa, tornando-o seguro para a pele.',
        socialStats: { likes: 180, comments: [] },
      },
    ],
  },
  {
    id: 10,
    author: usersMock[1],
    title: 'Puff Rústico de Pneu com Sisal',
    cover:
      '/projetos/puff/capa-1.png',
    photosUrls: [],
    content:
      'Transforme um pneu velho, que seria foco de dengue ou queimado poluindo o ar, em um móvel de design incrível. Revestido com corda de sisal, ele ganha um aspecto náutico/rústico que combina com salas de estar ou varandas. É um projeto de nível intermediário que exige paciência na colagem, mas o resultado é extremamente durável e suporta muito peso.',
    createdAt: '2025-10-25T16:10:00Z',
    tags: ['Pneu', 'Móveis', 'Decoração', 'Reciclagem'],
    socialStats: { likes: 980, comments: [] },
    projectSteps: [
      {
        id: 100,
        title: 'Higienização e Corte dos Tampos',
        cover: '/projetos/puff/passo1-1.png',
        photosUrls: ['/projetos/puff/passo1-2.png'],
        content:
          'Lave o pneu com escova dura e detergente. Deixe secar totalmente (umidade interna causa mofo depois). Meça o diâmetro do pneu. Vá a uma madeireira e peça para cortar dois círculos de MDF cru ou Compensado de 10mm ou 15mm nesse diâmetro exato. Esses serão o assento e o fundo do seu puff.',
        socialStats: { likes: 40, comments: [] },
      },
      {
        id: 101,
        title: 'Fixação da Estrutura e Pés',
        cover: '/projetos/puff/passo2-1.png',
        photosUrls: [],
        content:
          'Parafuse os discos de madeira no pneu. Use uma furadeira para fazer furos guia na madeira e depois parafusos auto-brocantes que entrem na borracha. Coloque pelo menos 6 parafusos em cada lado. No disco de baixo, aproveite para instalar 3 ou 4 pés palito (de madeira) ou rodízios, valorizando muito o acabamento final.',
        socialStats: { likes: 60, comments: [] },
      },
      {
        id: 102,
        title: 'Colagem do Sisal (O Caracol)',
        cover: '/projetos/puff/passo3-1.png',
        photosUrls: [],
        content:
          'Esta é a parte artística. Comece pelo CENTRO do tampo superior. Aplique cola quente e enrole a ponta do sisal fazendo um caracol bem apertado. Vá girando e colando, sem deixar espaços. Quando chegar na borda e começar a descer pela lateral do pneu, use cola de contato (cola de sapateiro) ou continue com MUITA cola quente. Aperte bem cada fileira contra a anterior.',
        socialStats: { likes: 55, comments: [] },
      },
      {
        id: 103,
        title: 'Finalização e Verniz',
        cover: '/projetos/puff/passo4-1.png',
        photosUrls: [],
        content:
          'Continue enrolando até cobrir a borracha totalmente, chegando na base inferior. Corte a corda e esconda a ponta embaixo do pneu. O sisal é áspero e pode soltar fiapos. Para resolver isso e proteger contra sujeira, aplique duas demãos de verniz spray incolor fosco sobre toda a corda. O puff fica com toque mais suave e fácil de limpar.',
        socialStats: { likes: 115, comments: [] },
      },
    ],
  },
  {
    id: 11,
    author: usersMock[4],
    title: 'Painel Organizador de Ferramentas com Pallet',
    cover:
      '/projetos/painel-ferramentas/capa-1.png',
    photosUrls: [],
    content:
      'Cansado de perder chaves de fenda e alicates? Um pallet é a estrutura pré-montada perfeita para organizar sua oficina, garagem ou cantinho de jardinagem. A madeira rústica aguenta peso e permite pregar ganchos onde você quiser. Além de funcional, dá um visual de "oficina profissional" para o seu espaço.',
    createdAt: '2025-11-09T14:30:00Z',
    tags: ['Organização', 'Madeira', 'Pallet', 'Oficina'],
    socialStats: { likes: 310, comments: [] },
    projectSteps: [
      {
        id: 110,
        title: 'Preparo e Reforço Estrutural',
        cover: '/projetos/painel-ferramentas/passo1-1.png',
        photosUrls: ['/projetos/painel-ferramentas/passo1-2.png'],
        content:
          'Escolha um pallet limpo. Lixe bem a frente para tirar farpas. Verifique se as ripas estão firmes; se alguma estiver bamba, reforce com pregos novos ou parafusos. Como vamos pendurar peso, a estrutura precisa estar sólida. Se o pallet for muito grande, serre ao meio ou no tamanho que cabe na sua parede.',
        socialStats: { likes: 50, comments: [] },
      },
      {
        id: 111,
        title: 'Customização e Pintura',
        cover: '/projetos/painel-ferramentas/passo2-1.png',
        photosUrls: [],
        content:
          'Você pode envernizar para manter a cor madeira ou pintar de uma cor forte (amarelo trator, azul marinho) para destacar as ferramentas. Uma ideia ótima é usar tinta lousa preta em algumas ripas para poder escrever com giz o nome das ferramentas ou medidas.',
        socialStats: { likes: 35, comments: [] },
      },
      {
        id: 112,
        title: 'Layout e Instalação de Suportes',
        cover: '/projetos/painel-ferramentas/passo3-1.png',
        photosUrls: [],
        content:
          'Deite o pallet no chão e distribua suas ferramentas sobre ele para planejar onde cada uma vai ficar. Marque com lápis. Use pregos em L (escápulas) para pendurar chaves, furadeira e serras. Parafusar potes de vidro (pela tampa) embaixo das ripas é excelente para guardar parafusos e pregos. Fixe o painel na parede usando buchas 8mm ou 10mm, pois ficará pesado.',
        socialStats: { likes: 65, comments: [] },
      },
    ],
  },
];

export default projectsMock;