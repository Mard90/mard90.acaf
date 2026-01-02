// Mock data for ACAF - Associação Cultural Amendoeiras em Flor

export const siteConfig = {
  name: "ACAF",
  fullName: "Associação Cultural Amendoeiras em Flor",
  description: "Fundada em 09 de agosto de 2012, nossa organização tem como missão primordial a divulgação da rica cultura de nossa região.",
  address: "Rua João de Almeida 24, 8950-414 Altura",
  coordinates: { lat: 37.17910116536743, lng: -7.501023778951404 },
  whatsappNumbers: ["965213125", "966569275"],
  email: "geral@acaf.pt",
  socialLinks: {
    facebook: "https://facebook.com/acaf",
    instagram: "https://instagram.com/acaf"
  },
  foundedYear: 2012,
  logo: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/grupo_etnografico.jpg"
};

export const heroImages = {
  main: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/banner_sitev2.jpg",
  sobreNos: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/banner_sobrenosv1.jpg",
  newsletter: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/banner_latestnews.jpg"
};

export const activities = [
  {
    id: "grupo-etnografico",
    name: "Grupo Etnográfico Amendoeiras em Flor",
    slug: "grupo-etnografico",
    shortDescription: "Qualquer povo defende sempre mais os seus costumes do que as leis",
    author: "Barão de Montesquieu",
    image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/grupo_etnografico.jpg",
    description: "O Grupo Etnográfico Amendoeiras em Flor dedica-se à preservação e divulgação das tradições culturais da nossa região, através de danças, cantares e trajes tradicionais.",
    hasEvents: true,
    hasMusic: true,
    hasGallery: true
  },
  {
    id: "escola-cordas",
    name: "Escola de Cordas Paco de Lucia",
    slug: "escola-cordas",
    shortDescription: "No hay que plantearse si vas a llegar o no, si te vas a hacer rico o si te vas a hacer famoso. Hay que tocar la guitarra para disfrutar...",
    author: "Paco de Lucía",
    image: "https://acaf.qwerty-cw.pt/wp/wp-content/themes/education-academy-coach-pro_0.0.2/assets/images/course/course2.png",
    description: "A Escola de Cordas Paco de Lucia oferece formação musical em instrumentos de corda, promovendo o talento local e a apreciação pela música.",
    hasGallery: true
  },
  {
    id: "cancioneiro",
    name: "Cancioneiro Tradicional",
    slug: "cancioneiro",
    shortDescription: "A mais humilde canção popular, quando imbuída de humanidade, é poesia.",
    author: "Benedetto Croce",
    image: "https://acaf.qwerty-cw.pt/wp/wp-content/themes/education-academy-coach-pro_0.0.2/assets/images/course/course3.png",
    description: "O Cancioneiro Tradicional preserva e divulga as canções tradicionais da nossa região, mantendo viva a nossa herança musical.",
    hasRepertoire: true,
    hasPortfolio: true
  },
  {
    id: "aprender-passado",
    name: "Aprender com o Passado",
    slug: "aprender-passado",
    shortDescription: "Quando se gosta da vida, gosta-se do passado, porque ele é o presente tal como sobreviveu na memória humana.",
    author: "Marguerite Yourcenar",
    image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/02/Imagem-WhatsApp-2025-02-20-as-23.58.43_ddd58ad2-rotated.jpg",
    description: "Através de workshops e atividades educativas, ensinamos as gerações mais novas sobre as tradições e ofícios do passado.",
    hasGallery: true
  },
  {
    id: "carnaval",
    name: "Carnaval",
    slug: "carnaval",
    shortDescription: "O Carnaval é efémero, mas as lembranças podem durar sempre.",
    author: "Autor desconhecido",
    image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/carnaval.jpg",
    description: "Participamos ativamente nas festividades carnavalescas, trazendo alegria e tradição às celebrações locais.",
    hasGalleryByYear: true
  },
  {
    id: "marchas",
    name: "Marchas Populares",
    slug: "marchas",
    shortDescription: "As Marchas Populares são uma tradição que une a comunidade em celebração.",
    author: "",
    image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/foto_marchas.png",
    description: "As nossas Marchas Populares celebram os Santos Populares com música, dança e trajes coloridos.",
    hasByYear: true
  },
  {
    id: "biblioteca",
    name: "Biblioteca",
    slug: "biblioteca",
    shortDescription: "O livro é um mudo que fala, um surdo que responde, um cego que guia, um morto que vive.",
    author: "Padre António Vieira",
    image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/foto_biblioteca-scaled.jpg",
    description: "A nossa biblioteca preserva obras literárias e documentos históricos sobre a cultura e história local.",
    hasGallery: true
  },
  {
    id: "nucleo-museologico",
    name: "Núcleo Museológico",
    slug: "nucleo-museologico",
    shortDescription: "Não se preservam apenas objetos, mas a alma de uma cultura.",
    author: "Autor desconhecido",
    image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/foto_museo-scaled.jpg",
    description: "O nosso museu virtual apresenta peças históricas e artefactos que contam a história da nossa região.",
    isVirtualMuseum: true
  }
];

export const events = [
  {
    id: "evt1",
    title: "Festival de Folclore 2025",
    date: "2025-09-15",
    time: "15:00",
    location: "Altura",
    description: "Grande festival anual de folclore com grupos convidados de todo o país.",
    image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/22012025.jpg",
    activityId: "grupo-etnografico"
  },
  {
    id: "evt2",
    title: "Concerto de Guitarra",
    date: "2025-10-20",
    time: "21:00",
    location: "Auditório Municipal",
    description: "Concerto dos alunos da Escola de Cordas Paco de Lucia.",
    image: "https://acaf.qwerty-cw.pt/wp/wp-content/themes/education-academy-coach-pro_0.0.2/assets/images/event/event2.png",
    activityId: "escola-cordas"
  },
  {
    id: "evt3",
    title: "Noite de Fados",
    date: "2025-11-08",
    time: "20:30",
    location: "Sede ACAF",
    description: "Uma noite dedicada ao fado e às canções tradicionais portuguesas.",
    image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/grupo_etnografico.jpg",
    activityId: "cancioneiro"
  }
];

export const blogPosts = [
  {
    id: "blog1",
    title: "Festival de Verão 2025 foi um Sucesso",
    excerpt: "O nosso festival anual superou todas as expectativas com a participação de centenas de visitantes.",
    content: "O Festival de Verão 2025 da ACAF foi um verdadeiro sucesso. Durante três dias, a nossa associação recebeu centenas de visitantes que puderam apreciar as nossas tradições culturais...",
    author: "Direção ACAF",
    date: "2025-07-28",
    image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/grupo_etnografico.jpg",
    category: "Eventos"
  },
  {
    id: "blog2",
    title: "Novos Instrumentos para a Escola de Cordas",
    excerpt: "A escola recebeu novos instrumentos que irão beneficiar os nossos alunos.",
    content: "Graças ao apoio dos nossos sócios e parceiros, a Escola de Cordas Paco de Lucia recebeu um conjunto de novos instrumentos...",
    author: "Coordenação Musical",
    date: "2025-06-15",
    image: "https://acaf.qwerty-cw.pt/wp/wp-content/themes/education-academy-coach-pro_0.0.2/assets/images/course/course2.png",
    category: "Notícias"
  },
  {
    id: "blog3",
    title: "Workshops de Artesanato Tradicional",
    excerpt: "Aprenda técnicas ancestrais com os nossos mestres artesãos.",
    content: "A ACAF irá realizar uma série de workshops dedicados às artes tradicionais da nossa região...",
    author: "Equipa Cultural",
    date: "2025-05-20",
    image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/02/Imagem-WhatsApp-2025-02-20-as-23.58.43_ddd58ad2-rotated.jpg",
    category: "Atividades"
  }
];

export const boardMembers = {
  assembleia: {
    title: "Assembleia Geral",
    members: [
      { 
        id: "ag1",
        role: "Presidente", 
        name: "Maria Idalina Gonçalves Rodrigues dos Santos Pereira", 
        image: "https://img.freepik.com/fotos-gratis/retrato-de-homem-branco-isolado_53876-40306.jpg",
        bio: "Presidente da Assembleia Geral desde 2025. Dedicada à preservação das tradições culturais da nossa região, tem sido uma figura central na organização e coordenação das assembleias da associação."
      },
      { 
        id: "ag2",
        role: "Secretário", 
        name: "Corália Maria Nunes Ribeiro Serafim", 
        image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/04/487221205_10224409091889617_2647309667309049096_n.jpg",
        bio: "Secretária da Assembleia Geral, responsável pela documentação e atas das reuniões. Membro ativo da associação desde a sua fundação."
      },
      { 
        id: "ag3",
        role: "Vogal", 
        name: "Joaquim Emanuel Cerejo Seabra", 
        image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/04/Imagem-WhatsApp-2025-04-12-as-19.44.38_b06ec94f.jpg",
        bio: "Vogal da Assembleia Geral, contribui ativamente para as decisões e orientações estratégicas da associação."
      }
    ]
  },
  fiscal: {
    title: "Conselho Fiscal",
    members: [
      { 
        id: "cf1",
        role: "Presidente", 
        name: "Maria de Fátima da Conceição Lourenço Cristina", 
        image: "https://img.freepik.com/fotos-gratis/retrato-de-homem-branco-isolado_53876-40306.jpg",
        bio: "Presidente do Conselho Fiscal, responsável pela supervisão financeira e transparência das contas da associação."
      },
      { 
        id: "cf2",
        role: "Secretário", 
        name: "Rita Maria Fernandes Germano de Jesus", 
        image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/04/489928103_10224409085089447_1353831305886073719_n.jpg",
        bio: "Secretária do Conselho Fiscal, auxilia na verificação e documentação das atividades financeiras."
      },
      { 
        id: "cf3",
        role: "Relator", 
        name: "Maria Raquel de Sousa Noias da Conceição", 
        image: null,
        bio: "Relatora do Conselho Fiscal, elabora os pareceres sobre as contas e relatórios de atividades."
      }
    ]
  },
  direcao: {
    title: "Direção",
    members: [
      { 
        id: "dir1",
        role: "Presidente", 
        name: "Humberto", 
        image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/04/490299212_10224409088609535_3395465171619355036_n.jpg",
        bio: "Presidente da Direção da ACAF, lidera a equipa executiva e representa a associação em eventos e parcerias institucionais. Empenhado na promoção da cultura tradicional."
      },
      { 
        id: "dir2",
        role: "Vice-Presidente", 
        name: "Zelinda", 
        image: "https://acaf.qwerty-cw.pt/wp/wp-content/themes/education-academy-coach-pro_0.0.2/assets/images/teacher/teacher2.png",
        bio: "Vice-Presidente da Direção, colabora diretamente com o Presidente na gestão das atividades e substituindo-o quando necessário."
      },
      { 
        id: "dir3",
        role: "Tesoureiro", 
        name: "Nuno", 
        image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/04/Imagem-WhatsApp-2025-04-12-as-19.24.55_08820420.jpg",
        bio: "Tesoureiro da ACAF, responsável pela gestão financeira, orçamentos e pagamentos da associação."
      },
      { 
        id: "dir4",
        role: "Secretário", 
        name: "Madalena", 
        image: "https://acaf.qwerty-cw.pt/wp/wp-content/themes/education-academy-coach-pro_0.0.2/assets/images/teacher/teacher4.png",
        bio: "Secretária da Direção, gere a correspondência, documentação e comunicação interna e externa."
      },
      { 
        id: "dir5",
        role: "Vogal", 
        name: "Cristina", 
        image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/04/488755974_10224409091489607_5131844936265849787_n.jpg",
        bio: "Vogal da Direção, participa nas reuniões e contribui para a tomada de decisões estratégicas da associação."
      }
    ]
  }
};

// Histórico de todos os mandatos
export const mandatesHistory = [
  {
    period: "2025 - 2029",
    current: true,
    direcao: {
      title: "Direção",
      members: [
        { role: "Presidente", name: "Humberto", image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/04/490299212_10224409088609535_3395465171619355036_n.jpg" },
        { role: "Vice-Presidente", name: "Zelinda", image: "https://acaf.qwerty-cw.pt/wp/wp-content/themes/education-academy-coach-pro_0.0.2/assets/images/teacher/teacher2.png" },
        { role: "Tesoureiro", name: "Nuno", image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/04/Imagem-WhatsApp-2025-04-12-as-19.24.55_08820420.jpg" },
        { role: "Secretário", name: "Madalena", image: "https://acaf.qwerty-cw.pt/wp/wp-content/themes/education-academy-coach-pro_0.0.2/assets/images/teacher/teacher4.png" },
        { role: "Vogal", name: "Cristina", image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/04/488755974_10224409091489607_5131844936265849787_n.jpg" }
      ]
    },
    fiscal: {
      title: "Conselho Fiscal",
      members: [
        { role: "Presidente", name: "Maria de Fátima da Conceição Lourenço Cristina", image: "https://img.freepik.com/fotos-gratis/retrato-de-homem-branco-isolado_53876-40306.jpg" },
        { role: "Secretário", name: "Rita Maria Fernandes Germano de Jesus", image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/04/489928103_10224409085089447_1353831305886073719_n.jpg" },
        { role: "Relator", name: "Maria Raquel de Sousa Noias da Conceição", image: null }
      ]
    },
    assembleia: {
      title: "Assembleia Geral",
      members: [
        { role: "Presidente", name: "Maria Idalina Gonçalves Rodrigues dos Santos Pereira", image: "https://img.freepik.com/fotos-gratis/retrato-de-homem-branco-isolado_53876-40306.jpg" },
        { role: "Secretário", name: "Corália Maria Nunes Ribeiro Serafim", image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/04/487221205_10224409091889617_2647309667309049096_n.jpg" },
        { role: "Vogal", name: "Joaquim Emanuel Cerejo Seabra", image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/04/Imagem-WhatsApp-2025-04-12-as-19.44.38_b06ec94f.jpg" }
      ]
    }
  },
  {
    period: "2021 - 2025",
    current: false,
    direcao: {
      title: "Direção",
      members: [
        { role: "Presidente", name: "António Manuel Silva", image: null },
        { role: "Vice-Presidente", name: "Maria João Fernandes", image: null },
        { role: "Tesoureiro", name: "José Carlos Santos", image: null },
        { role: "Secretário", name: "Ana Paula Rodrigues", image: null },
        { role: "Vogal", name: "Manuel Joaquim Pereira", image: null }
      ]
    },
    fiscal: {
      title: "Conselho Fiscal",
      members: [
        { role: "Presidente", name: "Francisca Maria Lopes", image: null },
        { role: "Secretário", name: "Carlos Alberto Gomes", image: null },
        { role: "Relator", name: "Maria Teresa Alves", image: null }
      ]
    },
    assembleia: {
      title: "Assembleia Geral",
      members: [
        { role: "Presidente", name: "João Pedro Costa", image: null },
        { role: "Secretário", name: "Helena Isabel Martins", image: null },
        { role: "Vogal", name: "Rui Miguel Ferreira", image: null }
      ]
    }
  },
  {
    period: "2017 - 2021",
    current: false,
    direcao: {
      title: "Direção",
      members: [
        { role: "Presidente", name: "Manuel António Sousa", image: null },
        { role: "Vice-Presidente", name: "Ana Cristina Ribeiro", image: null },
        { role: "Tesoureiro", name: "Pedro Filipe Carvalho", image: null },
        { role: "Secretário", name: "Sofia Alexandra Mendes", image: null },
        { role: "Vogal", name: "Luís Fernando Teixeira", image: null }
      ]
    },
    fiscal: {
      title: "Conselho Fiscal",
      members: [
        { role: "Presidente", name: "Rosa Maria Nunes", image: null },
        { role: "Secretário", name: "António José Oliveira", image: null },
        { role: "Relator", name: "Marta Filomena Santos", image: null }
      ]
    },
    assembleia: {
      title: "Assembleia Geral",
      members: [
        { role: "Presidente", name: "Joaquim Manuel Dias", image: null },
        { role: "Secretário", name: "Carla Susana Moreira", image: null },
        { role: "Vogal", name: "Paulo Ricardo Ferreira", image: null }
      ]
    }
  },
  {
    period: "2012 - 2017",
    current: false,
    direcao: {
      title: "Direção (Fundadores)",
      members: [
        { role: "Presidente", name: "José Manuel Pereira", image: null },
        { role: "Vice-Presidente", name: "Maria Fernanda Costa", image: null },
        { role: "Tesoureiro", name: "Carlos Eduardo Silva", image: null },
        { role: "Secretário", name: "Ana Maria Lopes", image: null },
        { role: "Vogal", name: "António Francisco Rodrigues", image: null }
      ]
    },
    fiscal: {
      title: "Conselho Fiscal",
      members: [
        { role: "Presidente", name: "Fernanda Isabel Santos", image: null },
        { role: "Secretário", name: "Miguel Ângelo Ferreira", image: null },
        { role: "Relator", name: "Teresa Margarida Almeida", image: null }
      ]
    },
    assembleia: {
      title: "Assembleia Geral",
      members: [
        { role: "Presidente", name: "Alberto Manuel Gomes", image: null },
        { role: "Secretário", name: "Elvira Conceição Martins", image: null },
        { role: "Vogal", name: "Francisco José Neves", image: null }
      ]
    }
  }
];

export const marchasData = [
  {
    year: 2024,
    theme: "Amor à Terra",
    music: "Compositor Local",
    lyrics: "Ó terra minha querida,\nDe sol e mar a brilhar,\nNas marchas vamos cantando,\nA nossa história a contar...",
    audioUrl: null,
    gallery: [
      "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/foto_marchas.png"
    ]
  },
  {
    year: 2023,
    theme: "Tradições Algarvias",
    music: "Maestro Regional",
    lyrics: "Algarve de sol dourado,\nDe gente hospitaleira,\nCantamos com alegria,\nA nossa terra inteira...",
    audioUrl: null,
    gallery: [
      "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/foto_marchas.png"
    ]
  }
];

export const museumItems = [
  {
    id: "mus1",
    title: "Traje Tradicional Feminino",
    year: 1920,
    description: "Traje tradicional feminino usado nas festas populares do início do século XX. Confeccionado em linho e algodão, com bordados feitos à mão representando motivos florais típicos da região.",
    image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/grupo_etnografico.jpg"
  },
  {
    id: "mus2",
    title: "Viola Campaniça",
    year: 1890,
    description: "Instrumento musical tradicional do Alentejo e Algarve. Esta viola pertenceu a um músico local e foi utilizada em serenatas e festas populares.",
    image: "https://acaf.qwerty-cw.pt/wp/wp-content/themes/education-academy-coach-pro_0.0.2/assets/images/course/course2.png"
  },
  {
    id: "mus3",
    title: "Tear Manual",
    year: 1850,
    description: "Tear manual em madeira utilizado para tecer mantas e tapetes. Peça rara que demonstra a habilidade dos artesãos locais.",
    image: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/02/Imagem-WhatsApp-2025-02-20-as-23.58.43_ddd58ad2-rotated.jpg"
  }
];

export const galleryImages = {
  "grupo-etnografico": [
    { id: "g1", url: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/grupo_etnografico.jpg", title: "Festival 2024", event: "Festival de Folclore" },
    { id: "g2", url: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/22012025.jpg", title: "Atuação Especial", event: "Dia do Município" }
  ],
  "escola-cordas": [
    { id: "g3", url: "https://acaf.qwerty-cw.pt/wp/wp-content/themes/education-academy-coach-pro_0.0.2/assets/images/course/course2.png", title: "Aula de Guitarra", event: "Formação" }
  ],
  "biblioteca": [
    { id: "g4", url: "https://acaf.qwerty-cw.pt/wp/wp-content/uploads/2025/01/foto_biblioteca-scaled.jpg", title: "Acervo", event: "Coleção" }
  ]
};

export const repertoire = [
  { id: "r1", title: "Bailinho da Madeira", category: "Tradicional", region: "Madeira" },
  { id: "r2", title: "Corridinho Algarvio", category: "Tradicional", region: "Algarve" },
  { id: "r3", title: "Vira do Minho", category: "Tradicional", region: "Minho" },
  { id: "r4", title: "Fandango Ribatejano", category: "Tradicional", region: "Ribatejo" }
];
