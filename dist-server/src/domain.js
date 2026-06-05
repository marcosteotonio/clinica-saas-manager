export const product = {
    "slug": "clinica-saas-manager",
    "title": "Clínica SaaS Manager",
    "domain": "clínicas de estética",
    "accent": "oklch(58% 0.15 165)",
    "entities": [
        "Agendamentos",
        "Pacientes",
        "Profissionais",
        "Procedimentos"
    ],
    "features": [
        "Multi-tenant por organização",
        "Agenda operacional",
        "Controle de permissões",
        "Dashboard de ocupação"
    ],
    "api": "agendamentos"
};
export const records = product.entities.map((name, index) => ({ id: index + 1, name, status: index % 2 === 0 ? 'Operacional' : 'Em revisão', owner: ['Operações', 'Produto', 'Suporte', 'Financeiro'][index % 4] }));
