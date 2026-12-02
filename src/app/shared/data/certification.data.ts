import { Certification } from "../interfaces";

export const CERTIFICATIONS_DATA: Certification[] = [
    {
        id: '19',
        name: 'Claude 101',
        image: 'certifications/certif-claude-101.png',
        image_minimize: 'certifications/certif-claude-101-640-452.png',
        obtained_date: '2026',
        description: $localize`:@@certif_19_desc:Maîtriser les fondamentaux de Claude et le prompting efficace (framework AI Fluency 4D)
Naviguer dans l'écosystème Claude selon le type de tâche : Chat, Cowork et Code
Structurer son travail et le contexte réutilisable avec les Projects, Skills et Artifacts
Étendre les capacités de Claude via les Connectors, la recherche web et le mode Research`,
        site: 'Claude Academy',
        link: 'https://academy.claude.com/badges/fe81aeb1-6169-4080-8e5e-6f546c7f8604',
        pdf: 'certifications/claude-academy-badge-claude-101.pdf',
        kind: 'formation',
        status: 'obtained'
    },
    {
        id: '23',
        name: 'Claude Code 101',
        image: 'certifications/certif-claude-code-101.png',
        image_minimize: 'certifications/certif-claude-code-101-640-452.png',
        obtained_date: '2026',
        description: $localize`:@@certif_23_desc:Installer et configurer Claude Code dans le terminal, l'IDE (VS Code, JetBrains) et sur le web
Maîtriser la boucle agentique, les modes d'exécution et la gestion du contexte (/compact, /clear, /context)
Structurer la mémoire projet persistante avec CLAUDE.md et appliquer le workflow Explore → Plan → Code → Commit
Étendre Claude Code avec des sous-agents personnalisés, des serveurs MCP et des hooks`,
        site: 'Claude Academy',
        link: 'https://academy.claude.com/verify/df1c5ed3d069fa07293579d192d1c520',
        pdf: 'certifications/claude-academy-badge-claude-code-101.pdf',
        kind: 'formation',
        status: 'obtained'
    },
    {
        id: '20',
        name: 'Claude Code in action',
        image: 'certifications/certif-claude-code-in-action.png',
        image_minimize: 'certifications/certif-claude-code-in-action-640-452.png',
        obtained_date: '2026',
        description: $localize`:@@certif_20_desc:Maîtriser les workflows de développement quotidiens et le mode planification avant de coder
Automatiser l'écriture et l'exécution des tests ainsi que les bonnes pratiques de revue de code
Configurer les permissions, hooks, skills réutilisables et exécutions autonomes
Intégrer Claude Code dans les pipelines CI/CD et workflows GitHub Actions`,
        site: 'Claude Academy',
        link: 'https://academy.claude.com/verify/3b1d1a368dd3906d61c6b6d5d9a5b9f2',
        pdf: 'certifications/claude-academy-badge-claude-code-in-action.pdf',
        kind: 'formation',
        status: 'obtained'
    },
    {
        id: '21',
        name: 'Introduction to Model Context Protocol (MCP)',
        image: 'certifications/certif-intro-mcp.png',
        image_minimize: 'certifications/certif-intro-mcp-640-452.png',
        obtained_date: '2026',
        description: $localize`:@@certif_21_desc:Comprendre l'architecture client-serveur et le standard ouvert Model Context Protocol (MCP)
Maîtriser les trois primitives fondamentales : Tools, Resources et Prompts
Connecter Claude Code aux outils externes (bases PostgreSQL/MySQL, GitHub, Jira et documentation)
Développer, tester et déboguer des serveurs et clients MCP avec MCP Inspector`,
        site: 'Claude Academy',
        link: 'https://academy.claude.com/verify/340264c4e09790596ab060e13d305e54',
        pdf: 'certifications/claude-academy-badge-intro-mcp.pdf',
        kind: 'formation',
        status: 'obtained'
    },
    {
        id: '22',
        name: 'Model Context Protocol: Advanced topics',
        image: '',
        description: $localize`:@@certif_22_desc:Approfondir l'architecture interne de MCP : modes de transport, sécurité et déploiement en production
Mettre en œuvre les mécanismes avancés du protocole : sampling, notifications et roots
Concevoir et sécuriser des serveurs MCP personnalisés adaptés aux workflows métiers
Optimiser la gestion du contexte et l'orchestration de flux agentiques complexes`,
        site: 'Claude Academy',
        link: 'https://academy.claude.com/courses/model-context-protocol-advanced-topics',
        kind: 'formation',
        status: 'in_progress'
    },
    {
        id: '26',
        name: 'Building effective human-agent teams',
        image: 'certifications/certif-building-effective-human-agent-teams.png',
        image_minimize: 'certifications/certif-building-effective-human-agent-teams-640-452.png',
        obtained_date: '2026',
        description: $localize`:@@certif_26_desc:Comprendre le passage d'une IA « solo » (chat isolé) à une IA collaborative (« multiplayer AI ») en équipe
Concevoir des agents coéquipiers dotés de contexte partagé, de mémoire persistante et d'identifiants dédiés
Appliquer les pratiques clés de délégation, d'alignement sur les objectifs et de passation humain-agent
Évaluer la maturité organisationnelle grâce à une checklist de préparation avant déploiement`,
        site: 'Claude Academy',
        link: 'https://academy.claude.com/verify/f93f765e4a91377f9f2b06a0de63495d',
        pdf: 'certifications/claude-academy-badge-building-effective-human-agent-teams.pdf',
        kind: 'formation',
        status: 'obtained'
    },
    {
        id: '27',
        name: 'Deploying Claude Enterprise with confidence',
        image: '',
        description: $localize`:@@certif_27_desc:Maîtriser les cinq décisions structurantes d'un déploiement Claude Enterprise : structure, accès, gouvernance, budget et visibilité
Configurer l'identité, les groupes, le provisioning utilisateurs et les permissions d'accès aux fonctionnalités
Définir les règles de gouvernance des données, les connecteurs de connaissances et les plafonds de dépenses
Piloter l'adoption à l'échelle de l'entreprise via les tableaux de bord analytiques et un plan de déploiement complet`,
        site: 'Claude Academy',
        link: 'https://academy.claude.com/fr/courses/deploying-claude-enterprise-with-confidence',
        kind: 'formation',
        status: 'in_progress'
    },
    {
        id: '1',
        name: 'Google AI Professional Certificate',
        image: 'certifications/Certif-Google-AI-final.png',
        image_minimize: 'certifications/Certif-Google-AI-final-640-452.png',
        obtained_date: '2026',
        description: $localize`:@@certif_1_desc:Adopter une posture de collaborateur : formuler des instructions claires pour guider l'IA comme un partenaire métier
Comprendre le fonctionnement et les limites des modèles pour un usage éthique, fiable et responsable
Maîtriser les cas d'usage clés : analyse de données, recherche documentaire, communication et automatisation
Concevoir des applications personnalisées adaptées aux besoins métiers via le vibe coding`,
        site: 'Google',
        link: 'https://www.coursera.org/professional-certificates/google-ai',
        kind: 'formation',
        status: 'obtained'
    },
    {
        id: '2',
        name: 'AI for App Deployment',
        image: 'certifications/Certif-Google-AI-5.png',
        image_minimize: 'certifications/Certif-Google-AI-5-640-452.png',
        obtained_date: '2026',
        description: $localize`:@@certif_2_desc:Transformer une idée en plan structuré et générer un premier prototype interactif assisté par l'IA
Tester, débugger avec l'IA et itérer rapidement pour fiabiliser le prototype
Préparer le déploiement applicatif : ancrage sur documents réels, gestion des accès et onboarding utilisateur
Utiliser Google AI Studio pour orchestrer l'ensemble du cycle de vie de l'application`,
        site: 'Google',
        link: 'https://www.coursera.org/professional-certificates/google-ai',
        kind: 'formation',
        status: 'obtained'
    },
    {
        id: '3',
        name: 'AI for App Building',
        image: 'certifications/Certif-Google-AI-8.png',
        image_minimize: 'certifications/Certif-Google-AI-8-640-452.png',
        obtained_date: '2026',
        description: $localize`:@@certif_3_desc:Analyser les workflows professionnels pour cibler les tâches à forte valeur ajoutée à automatiser
Construire des applications web fonctionnelles grâce aux techniques de vibe coding
Traduire les besoins métiers exprimés en langage naturel en code opérationnel et robuste
Concevoir des solutions sur mesure avec des outils avancés comme Google AI Studio`,
        site: 'Google',
        link: 'https://www.coursera.org/professional-certificates/google-ai',
        kind: 'formation',
        status: 'obtained'
    },
    {
        id: '4',
        name: 'AI for Data Analysis',
        image: 'certifications/Certif-Google-AI-7.png',
        image_minimize: 'certifications/Certif-Google-AI-7-640-452.png',
        obtained_date: '2026',
        description: $localize`:@@certif_4_desc:Définir les métriques de performance et indicateurs clés alignés sur les objectifs métiers
Nettoyer, structurer et normaliser des données brutes grâce à des prompts ciblés
Générer et optimiser des formules complexes dans Google Sheets avec Gemini
Créer des visualisations de données percutantes pour communiquer efficacement les insights`,
        site: 'Google',
        link: 'https://www.coursera.org/professional-certificates/google-ai',
        kind: 'formation',
        status: 'obtained'
    },
    {
        id: '5',
        name: 'AI for Content Creation',
        image: 'certifications/Certif-Google-AI-6.png',
        image_minimize: 'certifications/Certif-Google-AI-6-640-452.png',
        obtained_date: '2026',
        description: $localize`:@@certif_5_desc:Générer des assets visuels et vidéos haute définition à partir de concepts créatifs avec Gemini
Concevoir des présentations professionnelles et captivantes avec Gemini dans Google Slides
Définir des chartes et directives graphiques pour garantir la cohérence de marque
Évaluer et affiner les livrables créatifs grâce à des revues guidées par critères de design`,
        site: 'Google',
        link: 'https://www.coursera.org/professional-certificates/google-ai',
        kind: 'formation',
        status: 'obtained'
    },
    {
        id: '6',
        name: 'AI for Writing and Communicating',
        image: 'certifications/Certif-Google-AI-4.png',
        image_minimize: 'certifications/Certif-Google-AI-4-640-452.png',
        obtained_date: '2026',
        description: $localize`:@@certif_6_desc:Synthétiser les réunions avec Gemini dans Google Meet : résumés exécutifs et plans d'action clairs
Affiner la rédaction et préparer les prises de parole stratégiques grâce aux retours critiques de l'IA
Adapter le ton, le style et le persona selon les audiences cibles avec Gemini Canvas
Simuler des scénarios professionnels et jeux de rôles en temps réel avec Gemini Live`,
        site: 'Google',
        link: 'https://www.coursera.org/professional-certificates/google-ai',
        kind: 'formation',
        status: 'obtained'
    },
    {
        id: '7',
        name: 'AI for Research and Insights',
        image: 'certifications/Certif-Google-AI-3.png',
        image_minimize: 'certifications/Certif-Google-AI-3-640-452.png',
        obtained_date: '2026',
        description: $localize`:@@certif_7_desc:Synthétiser de multiples sources documentaires avec Gemini Deep Research pour générer des rapports complets
Créer un centre de connaissances centralisé avec Gemini Notebook pour analyser des entrées multimodales
Configurer des assistants experts sur mesure avec Gemini pour challenger les réflexions
Vérifier l'exactitude des sources et ancrer les synthèses sur des données fiables et vérifiées`,
        site: 'Google',
        link: 'https://www.coursera.org/professional-certificates/google-ai',
        kind: 'formation',
        status: 'obtained'
    },
    {
        id: '8',
        name: 'AI for Brainstorming and Planning',
        image: 'certifications/Certif-Google-AI-2.png',
        image_minimize: 'certifications/Certif-Google-AI-2-640-452.png',
        obtained_date: '2026',
        description: $localize`:@@certif_8_desc:Explorer et stimuler l'innovation en utilisant l'IA comme sparring-partner créatif
Évaluer et prioriser les idées selon des grilles d'analyse et critères de décision objectifs
Consolider les plans de projet en anticipant les risques, dépendances et points critiques
Centraliser et structurer la documentation projet au sein d'une base de connaissances unifiée`,
        site: 'Google',
        link: 'https://www.coursera.org/professional-certificates/google-ai',
        kind: 'formation',
        status: 'obtained'
    },
    {
        id: '9',
        name: 'AI Fundamentals',
        image: 'certifications/Certif-Google-IA-1.png',
        image_minimize: 'certifications/Certif-Google-IA-1-640-452.png',
        obtained_date: '2026',
        description: $localize`:@@certif_9_desc:Maîtriser les concepts fondamentaux de l'IA générative et son application en contexte pro
Structurer des prompts efficaces et contextualisés pour obtenir des résultats précis et pertinents
Évaluer la fiabilité, la précision et les biais des réponses pour un usage éthique
Identifier les opportunités clés d'intégration de l'IA dans son flux de travail quotidien`,
        site: 'Google',
        link: 'https://www.coursera.org/professional-certificates/google-ai',
        kind: 'formation',
        status: 'obtained'
    },
    {
        id: '10',
        name: 'Claude Code',
        image: 'certifications/certif-claude-code.png',
        image_minimize: 'certifications/certif-claude-code-640-452.png',
        obtained_date: '2026',
        description: $localize`:@@certif_12_desc:Maîtriser Claude Code, les agents IA et la gestion du contexte
Configurer les permissions, la sécurité et la mémoire du projet
Automatiser les workflows avec les skills, MCP, sous-agents et hooks
Développer et valider un projet complet avec Git, tests, revues de code et CI/CD`,
        site: 'Dyma',
        link: 'https://dyma.fr/',
        pdf: 'certifications/certification-claude-code.pdf',
        kind: 'formation',
        status: 'obtained'
    },
    {
        id: '11',
        name: 'Angular',
        image: 'certifications/certif-angular.png',
        image_minimize: 'certifications/certif-angular-640-452.png',
        obtained_date: '2026',
        description: $localize`:@@certif_10_desc:Architecture Angular, cycle de vie et modes de rendu (SSR / SSG)
Composants modulaires, liaisons de données, directives et pipes personnalisés
Requêtes HTTP, consommation d'APIs REST, routeur Angular et lazy loading
Formulaires réactifs (ReactiveFormsModule) et validation fine des données
Tests automatisés, composants Angular Material et internationalisation (i18n)`,
        site: 'Dyma',
        link: 'https://dyma.fr/',
        pdf: 'certifications/certification-angular-GARNIER-BOIDUN-Emmanuel.pdf',
        kind: 'formation',
        status: 'obtained'
    },
    {
        id: '12',
        name: 'Spring Boot',
        image: 'certifications/certif-spring-boot.png',
        image_minimize: 'certifications/certif-spring-boot-640-452.png',
        obtained_date: '2026',
        description: $localize`:@@certif_11_desc:Architecture applicative en couches et structuration de projets Java modernes
Développement d'APIs RESTful avec contrôleurs Spring MVC et routage
Persistance des données et gestion des entités avec Spring Data JPA / Hibernate
Sécurisation applicative avec Spring Security (authentification & autorisations)
Validation des données, gestion centralisée des erreurs et tests unitaires / d'intégration
Conteneurisation Docker, déploiement Cloud et principes Clean Code & SOLID`,
        site: 'Dyma',
        link: 'https://dyma.fr/',
        pdf: 'certifications/certification-spring-boot-GARNIER-BOIDUN-Emmanuel.pdf',
        kind: 'formation',
        status: 'obtained'
    },
    {
        id: '13',
        name: 'Claude Certified Developer - Foundations (CCDV-F)',
        image: '',
        obtained_date: '2026',
        description: $localize`:@@certif_18_desc:Ingénierie de prompt avancée, gestion du contexte et utilisation de l'API Anthropic Claude
Intégration d'outils (Tool Use), agents autonomes et architectures multi-agents
Maîtrise de l'écosystème de développement Anthropic, incluant l'outil CLI Claude Code et le Model Context Protocol (MCP)
Sécurité, conformité et déploiement de solutions d'IA générative en environnement de production`,
        site: 'Anthropic / Pearson VUE',
        link: 'https://www.pearsonvue.com/us/en/anthropic.html',
        kind: 'certification',
        status: 'wish'
    },
    {
        id: '14',
        name: 'Mastering Advanced Spring Boot: Microservices & System Design',
        image: '',
        description: $localize`:@@certif_13_desc:Fonctionnement interne : cycle de vie des beans, ApplicationContext et configurations conditionnelles
Architecture modulaire et structuration d'applications Spring Boot d'entreprise
Microservices avec Spring Cloud : découverte de services, communication inter-services, résilience et API Gateway
Stratégies de tests (unitaires, intégration, E2E), automatisation CI et observabilité`,
        site: 'Board Infinity',
        link: 'https://www.coursera.org/learn/advanced-spring-boot-development',
        kind: 'formation',
        status: 'wish'
    },
    {
        id: '15',
        name: 'Generative AI for Software Development Skills Certificate',
        image: '',
        obtained_date: '2026',
        description: $localize`:@@certif_14_desc:Ingénierie de prompts avancée pour développeurs et pair-programming avec LLM
Génération assistée de code, refactoring et écriture de tests unitaires
Revue de code automatisée, débogage et détection de failles de sécurité
Intégration d'assistants IA dans l'IDE et automatisation du workflow de dev`,
        site: 'DeepLearning.AI',
        link: 'https://www.coursera.org/professional-certificates/generative-ai-for-software-development',
        kind: 'formation',
        status: 'wish'
    },
    {
        id: '16',
        name: 'AWS Certified Developer',
        image: '',
        description: $localize`:@@certif_15_desc:Déploiement et sécurisation d'applications et microservices dans le cloud AWS
Gestion des services serverless (Lambda, API Gateway), bases de données (DynamoDB, RDS) et stockage S3
Mise en place de pipelines CI/CD et surveillance applicative via CloudWatch et X-Ray`,
        site: 'AWS',
        link: 'https://aws.amazon.com/certification/certified-developer-associate/',
        kind: 'certification',
        status: 'wish'
    },
    {
        id: '17',
        name: 'Docker Certified Associate (DCA)',
        image: '',
        description: $localize`:@@certif_16_desc:Création, optimisation et sécurisation des images de conteneurs Docker (Multi-stage builds)
Orchestration multi-conteneurs avec Docker Compose et gestion des réseaux et volumes
Déploiement, monitoring et maintenance d'infrastructures conteneurisées`,
        site: 'Mirantis',
        link: 'https://training.mirantis.com/certification/dca-certification-exam/',
        kind: 'certification',
        status: 'wish'
    },
    {
        id: '18',
        name: 'Software Design and Architecture Specialization',
        image: '',
        description: $localize`:@@certif_17_desc:Conception orientée objet avancée et application rigoureuse des principes SOLID
Maîtrise des Design Patterns du GoF (Création, Structure, Comportement)
Architectures logicielles modernes : microservices, SOA, événementielle et modélisation UML
Gestion de la dette technique, découplage et maintenabilité des systèmes distribués`,
        site: 'University of Alberta',
        link: 'https://www.coursera.org/specializations/software-design-architecture',
        kind: 'formation',
        status: 'wish'
    },


];
