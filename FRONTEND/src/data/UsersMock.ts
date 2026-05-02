// src/mocks/UsersMock.ts
// import { projectsMock } from './ProjectsMock';
import { type UsersMock } from '../types'; // Ajuste o caminho conforme sua estrutura de pastas

/**
 * Lista de usuários mockados para uso em projetos e comentários.
 */
export const usersMock: UsersMock = [

    // Projetos 1 e 6
    { 
        id: 1,
        name: "Ana Verde",
        username: "@anaverde",
        bio: "🌿 Apaixonada por reaproveitamento e jardinagem. Transformando lixo em luxo e canteiros! Dicas de compostagem e DIY.",
        followers: 350,
        email: "ana@gmail.com",
        password: "ana123",
        avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",

        // projects: projectsMock.filter(project => project.author.id === 1)
    },
    // Projetos 2 e 7
    { 
        id: 2, 
        name: "Bruno Arte",
        email: "bruno@gmail.com",
        username: "@brunoarte",
        bio: "🎨 Criando arte e decoração com materiais descartados. De garrafas a telas, o lixo é minha matéria-prima. #UpcyclingCriativo",
        followers: 1350,
        password: "bruno123",
        avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=880",
        // projects: projectsMock.filter(project => project.author.id === 2)
    },
    // Projetos 3 e 9
    {
        id: 3,
        name: "Carla Sustenta",
        username: "@carlasustenta",
        bio: "🌍 Liderando o movimento #LixoZero. Ensinando como reduzir, reutilizar e reciclar em casa e na comunidade. Sustentabilidade é o caminho!", // Nova Bio
        followers: 531,
        email: "carla@gmail.com",
        password: "carla123",
        avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=761",
        // projects: projectsMock.filter(project => project.author.id === 3)
    },
    // Projetos 4 e 8
    {
        id: 4,
        name: "Diego",
        username: "@diego",
        bio: "🔧 Reciclagem eletrônica e reformas de móveis. Dando uma segunda vida a tudo que seria descartado. Menos descarte, mais conserto.", // Nova Bio
        followers: 634,
        email: "diego@gmail.com",
        password: "diego123",
        avatarUrl: "https://images.unsplash.com/photo-1654110455429-cf322b40a906?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=880",
        // projects: projectsMock.filter(project => project.author.id === 4)
    },
    // Projetos 5 e 10
    {
        id: 5,
        name: "Elisa Fios",
        username: "@elisafios",
        bio: "🧵 Mestra em transformar roupas velhas e retalhos em novas peças de moda. #CosturaSustentável e zero desperdício têxtil.", // Nova Bio
        followers: 150,
        email: "elisa@gmail.com",
        password: "elisa123",
        avatarUrl: "https://images.unsplash.com/photo-1581403341630-a6e0b9d2d257?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
        // projects: projectsMock.filter(project => project.author.id === 5)
    },
];

export default usersMock;