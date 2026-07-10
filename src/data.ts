import { Product, Order } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'trench-coat',
    name: 'The Architectural Trench',
    price: 79000,
    category: 'Agasalhos',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDxTwWiaX-67H8tHGutuNMm8cLAhT_XKivxJG-A_BAL-luUow7GOCn7IkR6COBExGpRpf2xpaNnDEVuXHnGdxGNksb3h_CW9b6gZEBvTQReg-izOx64DvWg82RjYcBvU_15AoMYKup9X-aUIkzVHi6M7K6hm-0kYTET_SUugz_ru3FB6yNy5AwNFNKG-UhkhdhjG7iMnVU3GnWYn1nWl5aX7fL_M-RptZ7dgv26zqb09QrtHcpZEZ1_nJUaVr8V-KTb7vMZrruJTM_e',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDTeumzxW5ncx6ufo5TGJM3KWzIfnALJ4IbSPBWmND0A0TUvi7qSZ_VnDV386djnQkCVAPvE5a14ROaQzt3aKydoMdmYWJg4LrMOJwpxz5SOECI9ZO2viKgA1A2YbK2OmJq1HNYvlTATFWdaHIg8aK153xbMyGCQZUcV5rG34OTk5aCq_fnG3Va1MCSs5eqC2KRUQMVsa6VSYxVXflMgTUQJjh7xj1E36znb2DSkJF-x8nFcJ_L2GfSSf15_II8m_NWSKwZ_9t-2mPo',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAkQoGCwSgsobqVenkjS3L_GqzSS7Lfh_WBnmSEX9kwQ4QGmAuUDmLaYhMxakLFhzuohVSNivNPUbUx58T4WcghNi7Ua6YbK3jeNR3Je-lDHAczFJu57f3_GWxW5Qi4Xxbs-I0Sg2cHKPhN0AcRq3cZzFtz2GNORtfGE-yXeIZAzc6ETtTmjzJK1gUv5xc3pqi7vfu0R9QHzikMsb5Cr_RTxwBt2OPmgup-ERsRgCggWGuulx3oRzUtZTWe-LYyhh9ZZngHggedyXFa',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCIj1BkC4lz1dztsccExLU-AXxGsw8wM2luoutdHHy5gg0CPkG8VbthkGHEfoUPLOeWfnHw_SwgnUI9EkDRlP4ZDNp7NHasjR1LTaJFvc-jz0zipQBjPozTmMEvdzJcNMLwOqFD5FAsZ-q0i8ae4fPeYPHX40HkAdf9K3nDGdwJO9ssJBGAf0rKgciL3vJ5DXpKDvUTpS7fxQQrB6kbaJPVptQZcu_Px8O-aq13fYswOPsH7Ddr_u4Ea79Q4zmvqm1iPpcoO9ijrrWo'
    ],
    colors: [
      { name: 'Preto Obsidiana', code: '#121212' },
      { name: 'Branco Osso', code: '#E3E2E2' },
      { name: 'Verde Oliva', code: '#3B3A36' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Um estudo de volume e restrição. Fabricado num algodão colado estruturado e repelente de água, este trench coat oferece uma silhueta afiada e arquitetónica. Os detalhes minimalistas garantem que o foco permanece na forma e função.',
    details: [
      '100% Algodão Colado estruturado e de alta durabilidade.',
      'Forro acetinado premium tonal.',
      'Corte reto contemporâneo com cinto ajustável.',
      'Acabamento repelente de água e costuras seladas.',
      'Feito à mão no atelier com técnicas tradicionais.'
    ],
    inStock: true
  },
  {
    id: 'popelina-volumosa',
    name: 'Popelina Volumosa',
    price: 28800,
    category: 'Camisas',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCw-e5TzBvihSwndSIxHE3T1I39-lsK_k77IC_Z3OjJyHCzrlH2jxsEm-qL7nZs9xXk95g4Uy3bpCl8vk9EoXl3hzz-HR_iPXwuL2uowuVkta3QW41PzfUKFRyhR2IBJp41lVMvS1lapobmg64Khz7Ke81mm7ouDxN-kK8A6gn6QZq4yNHsjvJ8ci9sEkL2R0OZf7eQNwCWFCXkG0rA9MAXio6o7JXk52HdCzvqXAS8LojNFK5a2sLhttwJCpQjTTL10Wy6XF1V9y9N'
    ],
    colors: [
      { name: 'Branco Crisp', code: '#FFFFFF' },
      { name: 'Preto Puro', code: '#121212' }
    ],
    sizes: ['S', 'M', 'L'],
    description: 'Uma reinterpretação da camisa clássica em popelina de algodão egípcio de alta densidade. O corte amplo e as pregas estruturadas criam um volume dramático e arejado.',
    details: [
      '100% Algodão Egípcio de fibra longa.',
      'Gola afiada clássica e carcela de botões oculta.',
      'Punhos largos adaptáveis com abotoamento duplo.',
      'Toque macio, estruturado e com brilho sutil.',
      'Instruções: Lavagem delicada a 30°C ou limpeza profissional.'
    ],
    inStock: true
  },
  {
    id: 'calca-arquitetonica',
    name: 'Calça Arquitetônica',
    price: 43520,
    category: 'Calças',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBp1JZwHdEyEoWXyRftuTPi1rQDJ280R5pBxv5nAmrcZxPdQTkNijsV9F_XpS9uOXVqaVHsmP6qBqzPbaW43mW_BAkjlQoPhwHMYNCkEht7z16E2zXShbL_BaLp-3eBJA4gYGIrWk33Q9vF7daEFYOtEY6PbF7XKl1GI9CWz1RqnVC_2_zt-3zRapfG0Gilk1tTIQBB0PuVExiPMEOvKOhu4o4LWy8s3fcpuNPeshWjA_bYtvnz8K5FoMfdKOCWRuW1kfG1xRPCDjTu'
    ],
    colors: [
      { name: 'Cinza Antracite', code: '#444748' },
      { name: 'Preto Profundo', code: '#121212' }
    ],
    sizes: ['28', '30', '32', '34'],
    description: 'Calça de perna larga estruturada com lã fria premium. A silhueta é definida por vincos nítidos que estendem o comprimento visual, evocando rigor arquitetónico.',
    details: [
      '95% Lã Virgem, 5% Elastano para conforto ideal.',
      'Cós estruturado com fecho oculto.',
      'Bolsos laterais em costura e bolso traseiro embutido.',
      'Caimento fluído com vinco permanente na frente.',
      'Produzido em pequenos lotes numerados.'
    ],
    inStock: true
  },
  {
    id: 'blusa-organza',
    name: 'Blusa de Organza',
    price: 33280,
    category: 'Camisas',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAkJSv0y6l-CjqMmaAvtzDiMKf6dHCW96zzydIsQ5zCpizkNPMCcVP2mid_rNtzxfLq80EH-FjS1Rh6mWxm9KfrjdiXnzuzt9-CwCEjmbbHIQ1mC5UeLptzPEvEossQMjjTctIuJOPdZPw4Em2o6tMdSSO3ZrHQKU1rUW_qzyEKSOA0mtovnQKnOLZdqpKxx2rukNdXTMLZMpSwasZCb6RoUoUSEqmWa6WfSSunGO70h5DYy_l5GFcOI2UPX64YjhbW_r-3JDWBXCnh'
    ],
    colors: [
      { name: 'Marfim Translúcido', code: '#F5F3F3' },
      { name: 'Preto Névoa', code: '#1B1C1C' }
    ],
    sizes: ['S', 'M', 'L'],
    description: 'Blusa etérea confeccionada em organza de seda pura com gola alta drapeada e punhos alongados. Uma fusão perfeita de fragilidade e estrutura marcante.',
    details: [
      '100% Seda Organza Pura de alta transparência.',
      'Gola alta com fecho traseiro por pequenos botões encapados.',
      'Punhos longos com botões de pérola cultivada.',
      'Costuras francesas invisíveis na parte interna.',
      'Cuidados: Apenas lavagem a seco profissional em baixa temperatura.'
    ],
    inStock: true
  },
  {
    id: 'archive-tote',
    name: 'The Archive Tote',
    price: 54300,
    category: 'Acessórios',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDuZi1scsgO5GwlTF1UNCcGk61CIrOMLimVHt8zmhwQ2V2GjmN8Qj2bICdlYLaOM1gul4vKR6ieM50DGXss5IIjSK2WrvLFhUPpf17iNAH7ADHI0mE7utdXcS0WuinCw6PgNaoofpvpRLlDkSSWMOSpwV4FB7dko3gUsqto-9TnI85HECVguZMHziRptHxW3VWithRGteiGMo3a2UZlyOAX5XWmYdVbilZ3rj6R4Wxv4Qom2M7YOP_yets9TzRpCOvQ0oDOlE8zLTtG',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDQT0VgHlxNn5PpWIwre5vijKgKbTsMKIT-8xxfL3zlE7WvH88PNfYTWB8SW5xgGpKxrhvwi_tqwUZPZUaz1nGerFMu9hXsx10fHA05uSF7XwneAv5xmhYYmcCj0tWBKvmHFs9DDZZ1fdbkpwxBog58zeG0aPKaivb-jDJ_JD1HcSlRU3xztdBlc9QlKq1kC0YRMo5R2f9xy9sIPR2Qp4e9IX9steZr6fPtJVz6KZwb0Ds4eWL1TnBm5xgMx2uWLh15ECTH9ToYtNFf'
    ],
    colors: [
      { name: 'Couro Noir', code: '#121212' },
      { name: 'Taupe Mineral', code: '#757575' }
    ],
    sizes: ['Único'],
    description: 'Bolsa estruturada de assinatura confeccionada em couro de flor integral granulado. Linhas arquitetónicas e fechamento geométrico sutil definem esta obra de arte utilitária.',
    details: [
      '100% Couro Bovino de flor integral selecionado na Itália.',
      'Ferragens em metal com acabamento champagne gold sutil.',
      'Interior espaçoso forrado em pele de camurça macia.',
      'Alça de mão estruturada e alça de ombro ajustável removível.',
      'Estampagem dourada delicada da marca na base.'
    ],
    inStock: true
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: '#ORD-9021',
    clientName: 'Elena',
    clientLastName: 'Rostova',
    email: 'elena.rostova@gmail.com',
    address: 'Av. Julius Nyerere, 1200',
    complement: 'Torre Vista, Apt 4B',
    postalCode: '1100',
    city: 'Maputo',
    date: '2026-07-06T14:24:00.000Z',
    total: 125000,
    status: 'Aprovado',
    items: [
      {
        productName: 'The Architectural Trench',
        price: 79000,
        quantity: 1,
        size: 'M',
        colorName: 'Preto Obsidiana'
      },
      {
        productName: 'Calça Arquitetônica',
        price: 43520,
        quantity: 1,
        size: '30',
        colorName: 'Cinza Antracite'
      }
    ]
  },
  {
    id: '#ORD-9020',
    clientName: 'Marcus',
    clientLastName: 'Sterling',
    email: 'm.sterling@outlook.com',
    address: 'Rua do Sol, 450',
    postalCode: '1210',
    city: 'Maputo',
    date: '2026-07-06T09:12:00.000Z',
    total: 42000,
    status: 'Pendente',
    items: [
      {
        productName: 'Popelina Volumosa',
        price: 28800,
        quantity: 1,
        size: 'S',
        colorName: 'Branco Crisp'
      }
    ]
  },
  {
    id: '#ORD-9019',
    clientName: 'Sophia',
    clientLastName: 'Lin',
    email: 'sophia_lin@design.co',
    address: 'Av. Vladimir Lenine, 88',
    complement: 'Estúdio 2',
    postalCode: '1105',
    city: 'Maputo',
    date: '2026-07-05T18:30:00.000Z',
    total: 310000,
    status: 'Aprovado',
    items: [
      {
        productName: 'The Archive Tote',
        price: 54300,
        quantity: 4,
        size: 'Único',
        colorName: 'Couro Noir'
      },
      {
        productName: 'Blusa de Organza',
        price: 33280,
        quantity: 3,
        size: 'S',
        colorName: 'Marfim Translúcido'
      }
    ]
  },
  {
    id: '#ORD-9018',
    clientName: 'David',
    clientLastName: 'Chen',
    email: 'd.chen@architect.io',
    address: 'Av. da Marginal, 2040',
    postalCode: '1300',
    city: 'Maputo',
    date: '2026-07-05T11:45:00.000Z',
    total: 85000,
    status: 'Recusado',
    items: [
      {
        productName: 'The Architectural Trench',
        price: 79000,
        quantity: 1,
        size: 'L',
        colorName: 'Verde Oliva'
      }
    ]
  },
  {
    id: '#ORD-9017',
    clientName: 'Aria',
    clientLastName: 'Vance',
    email: 'ariav@vancefashion.com',
    address: 'Av. Kenneth Kaunda, 412',
    postalCode: '1112',
    city: 'Maputo',
    date: '2026-07-04T16:05:00.000Z',
    total: 940000,
    status: 'Aprovado',
    items: [
      {
        productName: 'The Archive Tote',
        price: 54300,
        quantity: 10,
        size: 'Único',
        colorName: 'Couro Noir'
      }
    ]
  }
];
