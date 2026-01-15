import React, { useState, useMemo } from 'react';
import { Search, ChevronRight, ChevronDown, Copy, Download, Linkedin, Users, Target, TrendingUp, Cpu, Award, Rocket, HeadphonesIcon, Filter, X, BookOpen, Lightbulb, AlertTriangle, CheckCircle, BarChart3, Wrench, Gift, ExternalLink, Layers, ArrowLeft, Sparkles, Calendar } from 'lucide-react';

// ═══════════════════════════════════════════════════════════════════════════════
// DATA COMPLÈTE : 7 PILIERS + FICHES
// ═══════════════════════════════════════════════════════════════════════════════

const PERSONAS = [
  { id: 'ceo', label: 'CEO / Founder', color: '#FF6B6B' },
  { id: 'sales-director', label: 'Sales Director', color: '#4ECDC4' },
  { id: 'ae', label: 'Account Executive', color: '#45B7D1' },
  { id: 'sdr', label: 'SDR / BDR', color: '#96CEB4' },
  { id: 'revops', label: 'RevOps', color: '#FFEAA7' },
  { id: 'csm', label: 'CSM', color: '#DDA0DD' },
  { id: 'marketing', label: 'Marketing', color: '#98D8C8' },
];

const PILLARS = [
  {
    id: 'gtm',
    name: 'Stratégie Go-to-Market & Intelligence',
    icon: Target,
    color: '#FF6B6B',
    description: 'Définir où jouer, comment gagner, et avec quelle intelligence marché.',
    subjects: [
      {
        id: 'icpDefinition',
        name: 'Définition de l\'ICP & Segmentation',
        personas: ['ceo', 'sales-director', 'marketing', 'revops'],
        summary: 'L\'ICP (Ideal Customer Profile) est le socle de toute stratégie commerciale. Sans définition précise, les équipes dispersent leurs efforts sur des comptes à faible potentiel. Une segmentation rigoureuse permet d\'allouer les ressources sur les opportunités à plus fort ROI.',
        definitions: [
          { term: 'ICP (Ideal Customer Profile)', definition: 'Portrait-robot de l\'entreprise idéale à cibler : secteur, taille, maturité, stack technologique, signaux d\'achat.' },
          { term: 'TAM / SAM / SOM', definition: 'Total Addressable Market (marché total), Serviceable Addressable Market (marché accessible), Serviceable Obtainable Market (marché réaliste à court terme).' },
          { term: 'Buyer Persona', definition: 'Profil type de l\'individu décisionnaire ou influenceur dans le processus d\'achat.' },
        ],
        pains: [
          'Pipeline rempli de deals qui ne closent jamais (mauvais fit)',
          'Taux de churn élevé sur les clients acquis hors ICP',
          'Équipes commerciales qui "chassent tout ce qui bouge"',
          'Désalignement Marketing/Sales sur la définition des leads qualifiés',
          'CAC en hausse constante sans amélioration du LTV',
        ],
        personaViews: [
          { persona: 'CEO', view: 'Veut une croissance prévisible et rentable. Frustré par les ressources gaspillées sur des deals non qualifiés.' },
          { persona: 'Sales Director', view: 'Cherche à focus son équipe sur les bons comptes pour améliorer le win rate et réduire les cycles.' },
          { persona: 'Marketing', view: 'A besoin de critères clairs pour générer des MQL qui convertissent réellement.' },
        ],
        diagnosticQuestions: [
          'Quel est le profil de vos 10 meilleurs clients (CA, rétention, expansion) ?',
          'Quel pourcentage de votre pipeline actuel correspond à votre ICP déclaré ?',
          'Combien de temps en moyenne vos AE passent-ils sur des deals hors ICP ?',
          'Vos critères ICP sont-ils documentés et partagés avec toutes les équipes ?',
        ],
        frameworks: [
          { name: 'Matrice ICP Scoring', description: 'Notation pondérée des comptes sur critères firmographiques + signaux comportementaux.' },
          { name: 'Jobs-to-be-Done', description: 'Identifier les "jobs" que votre solution accomplit pour segmenter par cas d\'usage.' },
          { name: 'Tiering ABC', description: 'Classification des comptes en 3 tiers pour adapter l\'effort commercial.' },
        ],
        bestPractices: [
          'Analyser les 20% de clients qui génèrent 80% du revenu pour extraire les patterns ICP',
          'Intégrer des signaux d\'intent (levée de fonds, recrutement, technologie) dans le scoring',
          'Réviser l\'ICP trimestriellement avec les données de win/loss',
          'Créer des playbooks spécifiques par segment ICP',
        ],
        commonMistakes: [
          'Définir l\'ICP uniquement sur des critères firmographiques sans signaux comportementaux',
          'Ne jamais réviser l\'ICP malgré l\'évolution du produit et du marché',
          'Confondre "client actuel" et "client idéal"',
          'Créer un ICP trop large par peur de manquer des opportunités',
        ],
        useCases: [
          { title: 'Scale-up SaaS B2B', description: 'Passage de 2M€ à 10M€ ARR en resserrant l\'ICP sur les ETI industrielles. Win rate passé de 18% à 34%.' },
          { title: 'ESN régionale', description: 'Identification de 3 micro-segments avec playbooks dédiés. +40% de productivité commerciale.' },
        ],
        kpis: [
          { name: 'ICP Win Rate', description: 'Taux de conversion des deals ICP vs non-ICP', target: '> 30% (ICP)' },
          { name: 'Pipeline ICP Ratio', description: 'Part du pipeline correspondant à l\'ICP', target: '> 70%' },
          { name: 'ICP LTV/CAC', description: 'Ratio valeur vie client / coût d\'acquisition sur ICP', target: '> 3:1' },
        ],
        tools: [
          { name: 'Clearbit / Apollo', usage: 'Enrichissement firmographique et scoring automatique' },
          { name: 'Madkudu', usage: 'Scoring prédictif basé sur l\'ICP' },
          { name: 'LinkedIn Sales Navigator', usage: 'Identification et suivi des comptes cibles' },
        ],
        offerIdeas: [
          { type: 'Atelier', title: 'ICP Discovery Sprint', description: '2 jours pour définir et scorer votre ICP avec analyse des données clients.' },
          { type: 'Audit', title: 'Pipeline ICP Fit Analysis', description: 'Analyse de la qualité du pipeline actuel vs ICP théorique.' },
        ],
        leadMagnets: [
          { type: 'Template', title: 'Matrice de scoring ICP', description: 'Google Sheet avec critères pondérés et scoring automatique.' },
          { type: 'Checklist', title: '15 questions pour valider votre ICP', description: 'Auto-diagnostic rapide de la qualité de votre ciblage.' },
          { type: 'Benchmark', title: 'ICP Win Rate par secteur B2B', description: 'Données de référence pour comparer vos performances.' },
        ],
      },
      {
        id: 'competitiveIntel',
        name: 'Intelligence Concurrentielle',
        personas: ['ceo', 'sales-director', 'ae', 'marketing'],
        summary: 'Comprendre son environnement concurrentiel pour mieux positionner son offre, anticiper les objections et gagner les deals compétitifs.',
        definitions: [
          { term: 'Battle Card', definition: 'Fiche synthétique comparant votre offre à un concurrent : forces, faiblesses, objections, contre-arguments.' },
          { term: 'Win/Loss Analysis', definition: 'Analyse systématique des deals gagnés et perdus pour identifier les patterns concurrentiels.' },
        ],
        pains: [
          'Deals perdus par surprise face à un concurrent non identifié',
          'AE désarmés face aux objections concurrentielles',
          'Positionnement flou qui ne différencie pas de la concurrence',
        ],
        personaViews: [
          { persona: 'CEO', view: 'Veut comprendre sa position marché et anticiper les mouvements concurrentiels.' },
          { persona: 'AE', view: 'A besoin de contre-arguments solides quand le prospect mentionne un concurrent.' },
        ],
        diagnosticQuestions: [
          'Face à quels concurrents perdez-vous le plus souvent ? Pourquoi ?',
          'Vos AE peuvent-ils citer 3 différenciateurs clés vs chaque concurrent majeur ?',
          'Réalisez-vous des win/loss analysis systématiques ?',
        ],
        frameworks: [
          { name: 'Matrice SWOT concurrentielle', description: 'Forces/Faiblesses/Opportunités/Menaces par concurrent.' },
          { name: 'Feature Comparison Matrix', description: 'Comparaison fonctionnelle pondérée par importance client.' },
        ],
        bestPractices: [
          'Créer une battle card par concurrent majeur (max 2 pages, actionnable)',
          'Former les AE au "competitive selling" avec des role plays',
          'Transformer les objections concurrentielles en arguments de valeur',
        ],
        commonMistakes: [
          'Dénigrer la concurrence au lieu de valoriser sa différence',
          'Battle cards de 20 pages que personne ne lit',
          'Ignorer les concurrents indirects (Excel, processus manuel)',
        ],
        useCases: [
          { title: 'Éditeur SaaS RH', description: 'Création de 5 battle cards + training équipe. Win rate en compétition passé de 22% à 38%.' },
        ],
        kpis: [
          { name: 'Competitive Win Rate', description: 'Taux de victoire sur deals compétitifs', target: '> 35%' },
          { name: 'Battle Card Usage', description: 'Taux d\'utilisation des battle cards par les AE', target: '> 80%' },
        ],
        tools: [
          { name: 'Klue / Crayon', usage: 'Plateformes de competitive intelligence automatisée' },
          { name: 'Gong / Chorus', usage: 'Analyse des appels pour identifier les mentions concurrentielles' },
        ],
        offerIdeas: [
          { type: 'Audit', title: 'Competitive Landscape Mapping', description: 'Cartographie complète de l\'environnement concurrentiel.' },
          { type: 'Atelier', title: 'Battle Card Workshop', description: '1 jour pour créer vos battle cards avec l\'équipe commerciale.' },
        ],
        leadMagnets: [
          { type: 'Template', title: 'Battle Card Canvas', description: 'Structure prête à l\'emploi pour créer des battle cards.' },
          { type: 'Guide', title: 'Win/Loss Analysis Protocol', description: 'Méthodologie pour mener des analyses win/loss actionables.' },
        ],
      },
      {
        id: 'pricingPackaging',
        name: 'Pricing & Packaging',
        personas: ['ceo', 'sales-director', 'revops', 'marketing'],
        summary: 'Le pricing n\'est pas un exercice financier mais stratégique. Il positionne l\'offre, segmente le marché et capture la valeur créée.',
        definitions: [
          { term: 'Value-Based Pricing', definition: 'Tarification basée sur la valeur perçue/délivrée au client, non sur les coûts.' },
          { term: 'Price Metric', definition: 'Unité de facturation (par utilisateur, par transaction, par feature, etc.).' },
        ],
        pains: [
          'Prix systématiquement négocié à la baisse',
          'Clients qui prennent le tier le moins cher et ne upgradent jamais',
          'Complexité du pricing qui rallonge les cycles de vente',
        ],
        personaViews: [
          { persona: 'CEO', view: 'Veut maximiser l\'ARPA et le LTV sans freiner la croissance.' },
          { persona: 'Sales Director', view: 'Cherche un pricing facile à vendre et à négocier.' },
        ],
        diagnosticQuestions: [
          'Sur quoi est basé votre pricing actuel (coûts, concurrence, valeur) ?',
          'Quel est votre taux de discount moyen ? Sur quels segments ?',
          'Pouvez-vous quantifier le ROI client pour justifier votre prix ?',
        ],
        frameworks: [
          { name: 'Good-Better-Best', description: 'Structure en 3 tiers pour capturer différents segments de WTP.' },
          { name: 'Value Metric Identification', description: 'Identifier la métrique qui aligne prix et valeur perçue.' },
        ],
        bestPractices: [
          'Baser le pricing sur la valeur délivrée, pas sur les coûts',
          'Créer 3 tiers maximum pour simplifier le choix',
          'Documenter le ROI client pour armer les commerciaux',
        ],
        commonMistakes: [
          'Changer le pricing trop souvent (instabilité perçue)',
          'Créer des tiers sans différenciation de valeur claire',
          'Offrir trop de discounts qui érodent la perception de valeur',
        ],
        useCases: [
          { title: 'SaaS FinTech', description: 'Passage d\'un pricing par utilisateur à un pricing par transaction. ARPA +65%.' },
        ],
        kpis: [
          { name: 'ARPA', description: 'Revenu moyen par compte', target: 'Croissance >10%/an' },
          { name: 'Discount Rate', description: 'Taux de remise moyen accordé', target: '< 15%' },
        ],
        tools: [
          { name: 'ProfitWell / Paddle', usage: 'Analyse pricing et benchmarks SaaS' },
        ],
        offerIdeas: [
          { type: 'Atelier', title: 'Value-Based Pricing Workshop', description: '2 jours pour reconstruire votre pricing sur la valeur.' },
        ],
        leadMagnets: [
          { type: 'Calculator', title: 'Simulateur de Pricing SaaS', description: 'Outil pour modéliser l\'impact de changements de pricing.' },
        ],
      },
    ],
  },
  {
    id: 'process',
    name: 'Architecture du Sales Process & Méthodologie',
    icon: Layers,
    color: '#4ECDC4',
    description: 'Structurer le cycle de vente, qualifier efficacement et piloter le pipeline.',
    subjects: [
      {
        id: 'salesProcess',
        name: 'Design du Sales Process',
        personas: ['sales-director', 'revops', 'ae'],
        summary: 'Un process de vente bien designé est le système nerveux de l\'organisation commerciale. Il structure les étapes, définit les critères de passage et permet le pilotage prédictif.',
        definitions: [
          { term: 'Sales Stage', definition: 'Étape du cycle de vente avec critères d\'entrée/sortie objectifs.' },
          { term: 'Exit Criteria', definition: 'Conditions vérifiables pour passer d\'une étape à la suivante.' },
          { term: 'Sales Velocity', definition: 'Formule : (Nb opps × Win rate × Deal size) / Cycle length' },
        ],
        pains: [
          'Pipeline "gonflé" avec des deals qui stagnent',
          'Incapacité à prévoir le closing avec fiabilité',
          'Chaque commercial a son propre processus',
        ],
        personaViews: [
          { persona: 'Sales Director', view: 'Veut un pipeline prédictif et des revues efficaces.' },
          { persona: 'AE', view: 'Cherche un cadre sans bureaucratie excessive.' },
        ],
        diagnosticQuestions: [
          'Vos étapes de vente ont-elles des critères de sortie objectifs ?',
          'Quel est le taux de conversion entre chaque étape ?',
          'Vos commerciaux suivent-ils réellement le process défini ?',
        ],
        frameworks: [
          { name: 'MEDDIC / MEDDPICC', description: 'Méthodologie de qualification avec critères objectifs.' },
          { name: 'Sandler', description: 'Méthodologie centrée sur la qualification mutuelle et la douleur.' },
        ],
        bestPractices: [
          'Définir 5-7 étapes maximum avec des noms explicites',
          'Associer des critères de sortie vérifiables à chaque étape',
          'Réviser le process trimestriellement avec les données réelles',
        ],
        commonMistakes: [
          'Trop d\'étapes qui créent de la friction',
          'Critères subjectifs ("le client est chaud")',
          'Process identique pour tous les segments',
        ],
        useCases: [
          { title: 'ESN Mid-Market', description: 'Refonte du process en 6 étapes avec critères MEDDIC. Précision forecast passée de 45% à 78%.' },
        ],
        kpis: [
          { name: 'Forecast Accuracy', description: 'Précision des prévisions de closing', target: '> 80%' },
          { name: 'Stage Conversion Rate', description: 'Taux de passage entre chaque étape', target: '> 40%' },
        ],
        tools: [
          { name: 'Salesforce / HubSpot', usage: 'CRM avec stages configurables' },
          { name: 'Clari / BoostUp', usage: 'Intelligence pipeline et forecasting' },
        ],
        offerIdeas: [
          { type: 'Atelier', title: 'Process Design Sprint', description: '2 jours pour (re)designer votre sales process.' },
        ],
        leadMagnets: [
          { type: 'Template', title: 'Sales Process Blueprint', description: 'Template de design de process avec critères types.' },
          { type: 'Calculator', title: 'Sales Velocity Calculator', description: 'Simulateur pour mesurer votre vélocité.' },
        ],
      },
      {
        id: 'qualification',
        name: 'Qualification & Discovery',
        personas: ['ae', 'sdr', 'sales-director'],
        summary: 'La qualification est le moment de vérité. Un bon discovery identifie la douleur, les enjeux business et le process d\'achat. C\'est là que se gagnent les deals.',
        definitions: [
          { term: 'Discovery Call', definition: 'Premier appel approfondi pour comprendre le contexte, les douleurs et les enjeux.' },
          { term: 'Business Case', definition: 'Justification économique de l\'investissement (ROI, payback).' },
        ],
        pains: [
          'Discovery superficiels qui ne révèlent pas la vraie douleur',
          'Trop de temps passé sur des deals non qualifiés',
          'Pas de business case solide pour justifier le projet',
        ],
        personaViews: [
          { persona: 'AE', view: 'Veut des techniques efficaces pour creuser la douleur.' },
          { persona: 'SDR', view: 'Cherche à qualifier efficacement pour passer de bons deals.' },
        ],
        diagnosticQuestions: [
          'Vos AE peuvent-ils articuler la douleur métier de leurs deals ?',
          'Quel est votre taux de ghost après discovery ?',
          'Vos business cases sont-ils co-construits avec le prospect ?',
        ],
        frameworks: [
          { name: 'SPIN Selling', description: 'Situation, Problem, Implication, Need-payoff questions.' },
          { name: 'Gap Selling', description: 'Identifier le gap entre état actuel et état désiré.' },
        ],
        bestPractices: [
          'Quantifier la douleur en termes business (€, temps, risque)',
          'Mapper le buying committee dès le premier appel',
          'Co-construire le business case plutôt que le présenter',
        ],
        commonMistakes: [
          'Enchaîner les questions comme un interrogatoire',
          'Parler produit avant d\'avoir compris la douleur',
          'Se contenter de douleurs fonctionnelles sans impact business',
        ],
        useCases: [
          { title: 'SaaS RH Scale-up', description: 'Implémentation de Gap Selling. Taux de qualification passé de 35% à 58%.' },
        ],
        kpis: [
          { name: 'Discovery to Qualified', description: 'Taux de conversion discovery vers opportunité qualifiée', target: '> 50%' },
          { name: 'Ghost Rate', description: 'Taux de prospects qui disparaissent après discovery', target: '< 20%' },
        ],
        tools: [
          { name: 'Gong / Chorus', usage: 'Analyse et coaching des discovery calls' },
        ],
        offerIdeas: [
          { type: 'Formation', title: 'Discovery Mastery', description: '2 jours pour maîtriser les techniques de discovery avancées.' },
        ],
        leadMagnets: [
          { type: 'Template', title: '50 questions de discovery B2B', description: 'Banque de questions par thème et industrie.' },
        ],
      },
      {
        id: 'prospection',
        name: 'Prospection & Outbound',
        personas: ['sdr', 'ae', 'sales-director'],
        summary: 'La prospection est le moteur de croissance. Dans un monde de sollicitations massives, l\'excellence repose sur la pertinence et la personnalisation.',
        definitions: [
          { term: 'Cold Outreach', definition: 'Prise de contact avec un prospect sans relation préalable.' },
          { term: 'Sequence / Cadence', definition: 'Série de touchpoints planifiés sur une période définie.' },
        ],
        pains: [
          'Taux de réponse aux emails en chute libre',
          'Cold calls qui n\'aboutissent jamais',
          'Messages génériques qui ne génèrent pas d\'intérêt',
        ],
        personaViews: [
          { persona: 'SDR', view: 'Cherche des techniques qui fonctionnent vraiment pour décrocher des meetings.' },
          { persona: 'AE', view: 'Veut générer ses propres opportunités en complément du marketing.' },
        ],
        diagnosticQuestions: [
          'Quel est votre taux de réponse email actuel ?',
          'Comment personnalisez-vous vos approches ?',
          'Mesurez-vous la qualité des meetings générés ?',
        ],
        frameworks: [
          { name: 'Triple Touch', description: 'Email + Call + Social dans un laps de temps court.' },
          { name: 'BASHO', description: 'Approche hyper-personnalisée basée sur la recherche approfondie.' },
        ],
        bestPractices: [
          'Rechercher 5 min sur chaque compte avant de contacter',
          'Multi-channel systématique (email seul ne suffit plus)',
          'Focus sur la valeur apportée, pas sur le produit',
        ],
        commonMistakes: [
          'Messages trop longs qui ne sont pas lus',
          'Abandonner après 2-3 touchpoints',
          'Même séquence pour tous les segments',
        ],
        useCases: [
          { title: 'SDR Team SaaS', description: 'Refonte des séquences avec approche multi-canal. Reply rate x2.5.' },
        ],
        kpis: [
          { name: 'Reply Rate', description: 'Taux de réponse aux emails', target: '> 5%' },
          { name: 'Meeting Booked Rate', description: 'Meetings générés / prospects contactés', target: '> 2%' },
        ],
        tools: [
          { name: 'Apollo / Lemlist / Outreach', usage: 'Automatisation des séquences' },
          { name: 'LinkedIn Sales Navigator', usage: 'Recherche et engagement social' },
        ],
        offerIdeas: [
          { type: 'Formation', title: 'Prospection 2.0', description: '2 jours pour maîtriser l\'outbound moderne.' },
        ],
        leadMagnets: [
          { type: 'Template', title: '10 séquences outbound qui convertissent', description: 'Templates de séquences par persona.' },
          { type: 'Script', title: 'Cold Call Opening Script', description: 'Script d\'ouverture testé sur 10 000+ appels.' },
        ],
      },
    ],
  },
  {
    id: 'revops',
    name: 'Revenue Operations & Stack Technologique',
    icon: BarChart3,
    color: '#45B7D1',
    description: 'Aligner les données, les outils et les process pour une croissance prévisible.',
    subjects: [
      {
        id: 'crmMastery',
        name: 'CRM & Data Quality',
        personas: ['revops', 'sales-director', 'ae'],
        summary: 'Le CRM est le système d\'information commercial. Sans données fiables, pas de pilotage possible. La qualité des données est une discipline, pas un projet ponctuel.',
        definitions: [
          { term: 'CRM', definition: 'Customer Relationship Management - système central de gestion de la relation client.' },
          { term: 'Data Hygiene', definition: 'Pratiques pour maintenir des données propres, complètes et à jour.' },
        ],
        pains: [
          'CRM rempli de données obsolètes ou incomplètes',
          'Commerciaux qui n\'utilisent pas le CRM',
          'Reporting impossible faute de données fiables',
        ],
        personaViews: [
          { persona: 'RevOps', view: 'A besoin de données fiables pour piloter la performance.' },
          { persona: 'AE', view: 'Trouve le CRM chronophage et veut des workflows simplifiés.' },
        ],
        diagnosticQuestions: [
          'Quel pourcentage de vos opportunités a des données complètes ?',
          'Avez-vous des règles de validation automatiques ?',
          'Votre CRM est-il intégré avec vos autres outils ?',
        ],
        frameworks: [
          { name: 'Data Governance Model', description: 'Cadre de gouvernance des données avec rôles et responsabilités.' },
          { name: 'CRM Adoption Framework', description: 'Programme structuré pour maximiser l\'adoption.' },
        ],
        bestPractices: [
          'Définir des règles de validation automatiques',
          'Limiter les champs obligatoires au strict nécessaire',
          'Intégrer le CRM dans les workflows quotidiens',
        ],
        commonMistakes: [
          'Trop de champs qui découragent la saisie',
          'CRM déconnecté des autres outils',
          'Nettoyage ponctuel au lieu de process continu',
        ],
        useCases: [
          { title: 'Scale-up SaaS', description: 'Programme d\'adoption CRM en 90 jours. Taux de complétion passé de 45% à 92%.' },
        ],
        kpis: [
          { name: 'Data Completeness', description: 'Taux de complétion des champs clés', target: '> 90%' },
          { name: 'CRM Adoption Rate', description: 'Utilisation quotidienne par les commerciaux', target: '> 95%' },
        ],
        tools: [
          { name: 'Salesforce / HubSpot / Pipedrive', usage: 'CRM principaux' },
          { name: 'Validity / Insycle', usage: 'Nettoyage et déduplication' },
        ],
        offerIdeas: [
          { type: 'Programme', title: 'CRM Adoption Bootcamp', description: '90 jours pour transformer l\'adoption.' },
        ],
        leadMagnets: [
          { type: 'Checklist', title: 'CRM Data Quality Scorecard', description: 'Grille d\'évaluation de la qualité de vos données.' },
        ],
      },
      {
        id: 'forecasting',
        name: 'Forecasting & Pipeline Management',
        personas: ['sales-director', 'revops', 'ceo'],
        summary: 'Le forecast n\'est pas de la voyance mais une discipline de pilotage. Un bon forecasting combine données historiques, signaux qualitatifs et rigueur méthodologique.',
        definitions: [
          { term: 'Forecast', definition: 'Prévision de revenus sur une période, basée sur le pipeline et les probabilités.' },
          { term: 'Coverage Ratio', definition: 'Ratio entre le pipeline total et l\'objectif (typiquement 3x pour 30% win rate).' },
        ],
        pains: [
          'Forecasts systématiquement ratés',
          'Fin de trimestre en mode panique',
          'Pipeline qui "fond" sans explication',
        ],
        personaViews: [
          { persona: 'CEO', view: 'A besoin de prédictibilité pour les décisions stratégiques.' },
          { persona: 'Sales Director', view: 'Veut des outils pour anticiper les gaps et agir en amont.' },
        ],
        diagnosticQuestions: [
          'Quelle est votre précision de forecast sur les 4 derniers trimestres ?',
          'Comment calculez-vous vos probabilités de closing ?',
          'Comment identifiez-vous les deals à risque ?',
        ],
        frameworks: [
          { name: 'Forecast Categories', description: 'Commit, Upside, Pipeline, Omitted.' },
          { name: 'Signal-Based Forecasting', description: 'Intégrer des signaux qualitatifs aux probabilités.' },
        ],
        bestPractices: [
          'Calibrer les probabilités sur les données historiques réelles',
          'Faire des forecast calls hebdomadaires',
          'Séparer le forecast du coaching',
        ],
        commonMistakes: [
          'Confondre pipeline et forecast',
          'Probabilités déconnectées de la réalité',
          'Pression excessive qui pousse à l\'optimisme',
        ],
        useCases: [
          { title: 'Scale-up Series B', description: 'Implémentation d\'une méthodologie structurée. Précision passée de 62% à 88%.' },
        ],
        kpis: [
          { name: 'Forecast Accuracy', description: 'Écart entre forecast et réalisé', target: '> 85%' },
          { name: 'Coverage Ratio', description: 'Pipeline / Objectif', target: '3x minimum' },
        ],
        tools: [
          { name: 'Clari / BoostUp', usage: 'Intelligence forecasting et pipeline' },
        ],
        offerIdeas: [
          { type: 'Atelier', title: 'Forecast Methodology Design', description: '1 jour pour définir votre méthodologie.' },
        ],
        leadMagnets: [
          { type: 'Template', title: 'Forecast Model Template', description: 'Modèle de forecast Excel avec formules intégrées.' },
        ],
      },
    ],
  },
  {
    id: 'talent',
    name: 'Talent Management & Sales Enablement',
    icon: Users,
    color: '#96CEB4',
    description: 'Recruter, former et retenir les meilleurs commerciaux.',
    subjects: [
      {
        id: 'salesHiring',
        name: 'Recrutement Commercial',
        personas: ['ceo', 'sales-director'],
        summary: 'Recruter des commerciaux est l\'investissement le plus critique. Une erreur de casting coûte 6 à 12 mois de salaire et de pipeline perdu.',
        definitions: [
          { term: 'Sales DNA', definition: 'Ensemble des traits de personnalité prédictifs de la réussite commerciale.' },
          { term: 'Ramp Time', definition: 'Temps pour qu\'un nouveau commercial atteigne sa pleine productivité.' },
        ],
        pains: [
          'Turnover élevé dans les 12 premiers mois',
          'Temps de ramp beaucoup plus long que prévu',
          'Process de recrutement inconsistant',
        ],
        personaViews: [
          { persona: 'CEO', view: 'Veut des recrutements qui performent et restent.' },
          { persona: 'Sales Director', view: 'Cherche un process fiable pour identifier les bons profils.' },
        ],
        diagnosticQuestions: [
          'Quel est votre taux de turnover à 12 mois ?',
          'Avez-vous une scorecard structurée pour évaluer les candidats ?',
          'Comment évaluez-vous les compétences commerciales en entretien ?',
        ],
        frameworks: [
          { name: 'Topgrading', description: 'Méthodologie d\'entretien approfondi pour prédire la performance.' },
          { name: 'STAR Method', description: 'Situation, Task, Action, Result pour évaluer les expériences passées.' },
        ],
        bestPractices: [
          'Définir une scorecard avant de lancer le recrutement',
          'Inclure un role play ou business case dans le process',
          'Vérifier les références systématiquement',
        ],
        commonMistakes: [
          'Recruter sur le CV plutôt que sur les compétences',
          'Confondre beau parleur et bon vendeur',
          'Process trop court qui ne révèle pas les faiblesses',
        ],
        useCases: [
          { title: 'Scale-up SaaS', description: 'Implémentation d\'un process structuré. Turnover à 12 mois passé de 45% à 18%.' },
        ],
        kpis: [
          { name: '12-Month Retention', description: 'Taux de rétention à 12 mois', target: '> 80%' },
          { name: 'Time to Full Ramp', description: 'Temps pour atteindre 100% de quota', target: '< 6 mois' },
        ],
        tools: [
          { name: 'Assessment Tools (Predictive Index, Hogan)', usage: 'Évaluation des profils commerciaux' },
        ],
        offerIdeas: [
          { type: 'Atelier', title: 'Scorecard & Interview Design', description: 'Construction de vos outils d\'évaluation.' },
        ],
        leadMagnets: [
          { type: 'Template', title: 'Sales Scorecard Template', description: 'Grille d\'évaluation prête à personnaliser.' },
          { type: 'Guide', title: '20 questions pour recruter un AE', description: 'Questions d\'entretien structurées.' },
        ],
      },
      {
        id: 'coaching',
        name: 'Coaching & Développement',
        personas: ['sales-director', 'ae', 'sdr'],
        summary: 'Le coaching est le levier de performance le plus sous-utilisé. Un bon coaching transforme les insights en actions.',
        definitions: [
          { term: 'Sales Coaching', definition: 'Accompagnement individualisé pour améliorer les compétences et résultats.' },
          { term: '1:1', definition: 'Entretien régulier manager/commercial centré sur le développement.' },
        ],
        pains: [
          'Managers qui managent mais ne coachent pas',
          '1:1 qui se transforment en revues de pipeline',
          'Stagnation des performances individuelles',
        ],
        personaViews: [
          { persona: 'Sales Director', view: 'Veut développer ses managers en coachs.' },
          { persona: 'AE', view: 'Cherche un accompagnement pour progresser.' },
        ],
        diagnosticQuestions: [
          'Quelle part du temps de vos managers est dédiée au coaching ?',
          'Faites-vous des call reviews régulières ?',
          'Comment mesurez-vous l\'impact du coaching ?',
        ],
        frameworks: [
          { name: 'GROW Model', description: 'Goal, Reality, Options, Way forward.' },
          { name: 'Situation-Behavior-Impact', description: 'Cadre pour donner du feedback actionnable.' },
        ],
        bestPractices: [
          'Séparer les 1:1 coaching des pipeline reviews',
          'Faire des call reviews hebdomadaires',
          'Former les managers au coaching',
        ],
        commonMistakes: [
          'Confondre coaching et management directif',
          '1:1 qui se transforment en reporting',
          'Coaching identique pour tous',
        ],
        useCases: [
          { title: 'Scale-up Tech', description: 'Programme de coaching structuré. Performance moyenne équipe +28% à 6 mois.' },
        ],
        kpis: [
          { name: 'Coaching Time Ratio', description: 'Part du temps manager dédié au coaching', target: '> 30%' },
          { name: 'Skill Progression', description: 'Amélioration des compétences mesurées', target: '+20%/trimestre' },
        ],
        tools: [
          { name: 'Gong / Chorus', usage: 'Call review et analytics' },
          { name: 'Lattice / 15Five', usage: 'Gestion des 1:1 et feedback' },
        ],
        offerIdeas: [
          { type: 'Formation', title: 'Sales Manager as Coach', description: '2 jours pour transformer vos managers en coachs.' },
        ],
        leadMagnets: [
          { type: 'Template', title: '1:1 Meeting Template', description: 'Structure de 1:1 orienté coaching.' },
        ],
      },
    ],
  },
  {
    id: 'performance',
    name: 'Performance & Incentives',
    icon: Award,
    color: '#FFEAA7',
    description: 'Motiver, mesurer et récompenser la performance commerciale.',
    subjects: [
      {
        id: 'compensation',
        name: 'Rémunération Variable & Incentives',
        personas: ['ceo', 'sales-director', 'revops'],
        summary: 'La rémunération variable est le langage avec lequel l\'entreprise communique ses priorités. Un plan mal designé crée des comportements pervers.',
        definitions: [
          { term: 'OTE (On-Target Earnings)', definition: 'Rémunération totale cible si les objectifs sont atteints (fixe + variable).' },
          { term: 'Variable Mix', definition: 'Répartition entre fixe et variable (typiquement 60/40 ou 70/30).' },
        ],
        pains: [
          'Plans de rémunération trop complexes',
          'Comportements non alignés avec la stratégie',
          'Top performers qui partent pour la concurrence',
        ],
        personaViews: [
          { persona: 'CEO', view: 'Veut un plan qui drive les bons comportements et retient les talents.' },
          { persona: 'Sales Director', view: 'Cherche un équilibre entre motivation et équité.' },
        ],
        diagnosticQuestions: [
          'Quel est votre ratio fixe/variable actuel ?',
          'Vos plans incitent-ils les comportements souhaités ?',
          'Quel pourcentage de vos commerciaux atteint son quota ?',
        ],
        frameworks: [
          { name: 'Quota-Based Plans', description: 'Variable basé sur l\'atteinte d\'un objectif de revenue.' },
          { name: 'Multi-Metric Plans', description: 'Variable pondéré sur plusieurs métriques.' },
        ],
        bestPractices: [
          'Garder le plan simple (max 3 métriques)',
          'Aligner le plan sur les priorités stratégiques',
          'Payer rapidement et sans erreur',
        ],
        commonMistakes: [
          'Plans trop complexes à comprendre',
          'Quotas irréalistes qui démotivent',
          'Caps qui freinent les top performers',
        ],
        useCases: [
          { title: 'SaaS Scale-up', description: 'Redesign du plan avec focus new business + expansion. Atteinte quota passée de 45% à 72%.' },
        ],
        kpis: [
          { name: 'Quota Attainment', description: 'Part des commerciaux atteignant leur quota', target: '60-70%' },
          { name: 'Top Performer Retention', description: 'Rétention des top 20%', target: '> 90%' },
        ],
        tools: [
          { name: 'CaptivateIQ / Spiff', usage: 'Gestion et automatisation des commissions' },
        ],
        offerIdeas: [
          { type: 'Atelier', title: 'Compensation Design Workshop', description: '1 jour pour (re)designer votre plan.' },
        ],
        leadMagnets: [
          { type: 'Calculator', title: 'OTE Calculator', description: 'Simulateur pour modéliser vos plans.' },
          { type: 'Benchmark', title: 'Sales Compensation Benchmarks 2024', description: 'Données de marché par rôle et industrie.' },
        ],
      },
    ],
  },
  {
    id: 'expansion',
    name: 'Expansion & Customer Success',
    icon: Rocket,
    color: '#DDA0DD',
    description: 'Maximiser la valeur client par la rétention et l\'expansion.',
    subjects: [
      {
        id: 'customerSuccess',
        name: 'Customer Success & Rétention',
        personas: ['csm', 'sales-director', 'ceo'],
        summary: 'Le Customer Success n\'est pas du support premium mais une fonction stratégique. Dans un modèle récurrent, la rétention est le premier driver de croissance.',
        definitions: [
          { term: 'Net Revenue Retention (NRR)', definition: 'Revenue récurrent conservé + expansion - churn, en % du revenue initial.' },
          { term: 'Health Score', definition: 'Score composite prédictif de la santé d\'un compte client.' },
        ],
        pains: [
          'Churn élevé sans anticipation',
          'Pas de visibilité sur la santé des comptes',
          'CSM en mode réactif, pas proactif',
        ],
        personaViews: [
          { persona: 'CSM', view: 'Veut des outils pour anticiper les risques et driver la valeur.' },
          { persona: 'CEO', view: 'A besoin de NRR >100% pour une croissance efficiente.' },
        ],
        diagnosticQuestions: [
          'Quel est votre NRR actuel ?',
          'Avez-vous un health score client opérationnel ?',
          'Quelle est votre capacité d\'anticipation du churn ?',
        ],
        frameworks: [
          { name: 'Customer Health Score', description: 'Score composite (usage, engagement, support, NPS).' },
          { name: 'Customer Journey Mapping', description: 'Cartographie des moments clés du parcours client.' },
        ],
        bestPractices: [
          'Définir un health score basé sur des données comportementales',
          'Structurer le handoff Sales > CS avec un kickoff formel',
          'Mesurer et optimiser le Time to Value',
        ],
        commonMistakes: [
          'Health score basé uniquement sur le déclaratif',
          'CSM submergés par trop de comptes',
          'Réagir au churn au lieu de l\'anticiper',
        ],
        useCases: [
          { title: 'SaaS Scale-up', description: 'Implémentation d\'un health score prédictif. Churn réduit de 35%.' },
        ],
        kpis: [
          { name: 'Net Revenue Retention', description: 'Croissance du revenue existant', target: '> 110%' },
          { name: 'Gross Revenue Retention', description: 'Conservation du revenue', target: '> 90%' },
        ],
        tools: [
          { name: 'Gainsight / ChurnZero', usage: 'Plateformes Customer Success' },
        ],
        offerIdeas: [
          { type: 'Projet', title: 'Health Score Design', description: 'Construction de votre modèle de health score.' },
        ],
        leadMagnets: [
          { type: 'Calculator', title: 'NRR Calculator', description: 'Calculez et projetez votre NRR.' },
          { type: 'Template', title: 'Health Score Framework', description: 'Modèle de health score à personnaliser.' },
        ],
      },
      {
        id: 'upsellCrosssell',
        name: 'Upsell & Cross-sell',
        personas: ['csm', 'ae', 'sales-director'],
        summary: 'L\'expansion est le levier de croissance le plus efficient (CAC quasi nul). L\'enjeu est de systématiser l\'identification des opportunités.',
        definitions: [
          { term: 'Upsell', definition: 'Vente d\'une version supérieure ou de plus de volume du même produit.' },
          { term: 'Cross-sell', definition: 'Vente de produits/services complémentaires.' },
        ],
        pains: [
          'Expansion laissée au hasard',
          'CSM qui n\'osent pas vendre',
          'Pas de visibilité sur le potentiel d\'expansion',
        ],
        personaViews: [
          { persona: 'CSM', view: 'Cherche à proposer de la valeur sans passer pour un vendeur.' },
          { persona: 'Sales Director', view: 'A besoin de prédictibilité sur le revenue d\'expansion.' },
        ],
        diagnosticQuestions: [
          'Quelle part de votre revenue vient de l\'expansion ?',
          'Comment identifiez-vous les opportunités d\'expansion ?',
          'Qui est responsable de l\'expansion (CSM, AE) ?',
        ],
        frameworks: [
          { name: 'Land & Expand', description: 'Stratégie d\'entrée modeste pour expansion progressive.' },
          { name: 'Account Mapping', description: 'Cartographie du potentiel par compte/département.' },
        ],
        bestPractices: [
          'Mapper le potentiel d\'expansion dès l\'onboarding',
          'Former les CSM aux conversations de valeur',
          'Clarifier les rôles CSM/AE sur l\'expansion',
        ],
        commonMistakes: [
          'Attendre que le client demande pour proposer',
          'Pousser des features au lieu de résoudre des problèmes',
          'Pas d\'incentive sur l\'expansion',
        ],
        useCases: [
          { title: 'SaaS Collaboration', description: 'Programme d\'expansion structuré. Expansion revenue +85% en 12 mois.' },
        ],
        kpis: [
          { name: 'Expansion Revenue %', description: 'Part du nouveau revenue venant de l\'expansion', target: '> 30%' },
          { name: 'Expansion Rate', description: 'Part des clients qui expandent par an', target: '> 20%' },
        ],
        tools: [
          { name: 'Gainsight / Totango', usage: 'Identification des opportunités d\'expansion' },
        ],
        offerIdeas: [
          { type: 'Formation', title: 'Expansion Selling for CSM', description: 'Former les CSM aux conversations d\'expansion.' },
        ],
        leadMagnets: [
          { type: 'Template', title: 'Account Mapping Template', description: 'Modèle de cartographie du potentiel.' },
        ],
      },
    ],
  },
  {
    id: 'ai',
    name: 'IA & Automatisation Disruptive',
    icon: Cpu,
    color: '#FF8C94',
    description: 'Exploiter l\'IA pour amplifier la performance commerciale.',
    subjects: [
      {
        id: 'aiSales',
        name: 'IA Générative pour les Sales',
        personas: ['sales-director', 'ae', 'sdr', 'revops'],
        summary: 'L\'IA générative transforme le quotidien commercial : personnalisation à l\'échelle, analyse conversationnelle, création de contenu. L\'enjeu est de l\'intégrer intelligemment.',
        definitions: [
          { term: 'IA Générative', definition: 'IA capable de créer du contenu (texte, image, code) à partir de prompts.' },
          { term: 'Prompt Engineering', definition: 'Art de formuler des instructions efficaces pour les modèles d\'IA.' },
        ],
        pains: [
          'Peur de l\'IA qui remplace les commerciaux',
          'Outputs génériques qui n\'apportent pas de valeur',
          'Équipes perdues face à la multitude d\'outils',
        ],
        personaViews: [
          { persona: 'Sales Director', view: 'Veut exploiter l\'IA sans perdre l\'authenticité.' },
          { persona: 'SDR', view: 'Veut personnaliser à l\'échelle sans y passer des heures.' },
        ],
        diagnosticQuestions: [
          'Quels cas d\'usage IA avez-vous déjà explorés ?',
          'Avez-vous des guidelines sur l\'usage de l\'IA ?',
          'Comment mesurez-vous l\'impact de l\'IA sur la productivité ?',
        ],
        frameworks: [
          { name: 'AI Use Case Prioritization', description: 'Matrice impact/effort pour prioriser les cas d\'usage.' },
          { name: 'Human-in-the-Loop', description: 'L\'IA assiste, l\'humain valide et personnalise.' },
        ],
        bestPractices: [
          'Commencer par des quick wins (rédaction emails, recherche)',
          'Former aux fondamentaux du prompt engineering',
          'Établir des guidelines de qualité et compliance',
        ],
        commonMistakes: [
          'Utiliser l\'IA pour tout sans discernement',
          'Envoyer des outputs IA sans relecture',
          'Ignorer les enjeux de confidentialité',
        ],
        useCases: [
          { title: 'Scale-up SaaS', description: 'IA pour personnalisation des séquences outbound. Reply rate +120%.' },
        ],
        kpis: [
          { name: 'Time Saved per Week', description: 'Temps économisé grâce à l\'IA', target: '> 5h/semaine' },
          { name: 'AI Adoption Rate', description: 'Part des commerciaux utilisant l\'IA', target: '> 80%' },
        ],
        tools: [
          { name: 'ChatGPT / Claude', usage: 'Assistants IA génériques' },
          { name: 'Lavender', usage: 'IA pour optimisation des emails' },
          { name: 'Gong', usage: 'Intelligence conversationnelle IA' },
        ],
        offerIdeas: [
          { type: 'Formation', title: 'AI for Sales Bootcamp', description: '1 jour pour maîtriser l\'IA au quotidien.' },
        ],
        leadMagnets: [
          { type: 'Guide', title: '50 prompts pour les commerciaux', description: 'Bibliothèque de prompts par cas d\'usage.' },
          { type: 'Checklist', title: 'AI Readiness Assessment', description: 'Évaluez votre maturité IA.' },
        ],
      },
      {
        id: 'automation',
        name: 'Automatisation des Workflows',
        personas: ['revops', 'sales-director', 'sdr'],
        summary: 'L\'automatisation libère du temps pour les activités à forte valeur ajoutée. L\'enjeu est d\'automatiser le répétitif sans perdre le jugement humain.',
        definitions: [
          { term: 'Sales Automation', definition: 'Automatisation des tâches répétitives du cycle de vente.' },
          { term: 'Workflow', definition: 'Séquence d\'actions déclenchées par des événements.' },
        ],
        pains: [
          'Tâches manuelles répétitives qui mangent le temps',
          'Erreurs humaines sur les process routiniers',
          'Automatisations bricolées qui cassent',
        ],
        personaViews: [
          { persona: 'RevOps', view: 'Veut automatiser sans multiplier la dette technique.' },
          { persona: 'SDR', view: 'Veut réduire les tâches admin sans valeur.' },
        ],
        diagnosticQuestions: [
          'Quelles tâches répétitives font perdre du temps à vos équipes ?',
          'Quel est votre niveau d\'automatisation actuel ?',
          'Mesurez-vous le temps économisé ?',
        ],
        frameworks: [
          { name: 'Automation Priority Matrix', description: 'Prioriser par fréquence × temps × risque d\'erreur.' },
          { name: 'Automation Governance', description: 'Cadre de gouvernance des automatisations.' },
        ],
        bestPractices: [
          'Documenter les processus avant d\'automatiser',
          'Commencer par les automatisations à haut impact / faible risque',
          'Prévoir des fallbacks et alertes en cas d\'échec',
        ],
        commonMistakes: [
          'Automatiser des process mal définis',
          'Créer des automatisations orphelines sans documentation',
          'Automatiser là où le jugement humain est nécessaire',
        ],
        useCases: [
          { title: 'Scale-up SaaS', description: 'Automatisation du lead routing et enrichissement. Temps de traitement passé de 4h à 5min.' },
        ],
        kpis: [
          { name: 'Time Saved', description: 'Temps économisé par semaine', target: '> 10h/équipe' },
          { name: 'Error Rate', description: 'Taux d\'erreur des automatisations', target: '< 1%' },
        ],
        tools: [
          { name: 'Zapier / Make', usage: 'Intégrations no-code' },
          { name: 'n8n', usage: 'Automatisation open-source' },
        ],
        offerIdeas: [
          { type: 'Audit', title: 'Automation Opportunity Scan', description: 'Identification des opportunités d\'automatisation.' },
        ],
        leadMagnets: [
          { type: 'Checklist', title: '20 workflows sales à automatiser', description: 'Liste des automatisations à fort impact.' },
        ],
      },
    ],
  },
];

// ═══════════════════════════════════════════════════════════════════════════════
// COMPOSANTS PRINCIPAUX
// ═══════════════════════════════════════════════════════════════════════════════

const Section = ({ icon, title, children, onCopy, copied }) => (
  <div className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2 text-gray-800">
        {icon}
        <h3 className="font-semibold">{title}</h3>
      </div>
      <button 
        onClick={onCopy}
        className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 transition-colors"
      >
        {copied ? <CheckCircle size={14} className="text-green-500" /> : <Copy size={14} />}
        {copied ? 'Copié !' : 'Copier'}
      </button>
    </div>
    {children}
  </div>
);

const SubjectCard = ({ subject, pillar, copiedSection, handleCopy }) => (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden">
    <div className="p-6 text-white" style={{ backgroundColor: pillar?.color || '#333' }}>
      <div className="flex items-center gap-2 text-sm opacity-80 mb-2">
        <span>{pillar?.name}</span>
      </div>
      <h2 className="text-2xl font-bold">{subject.name}</h2>
      <div className="flex flex-wrap gap-2 mt-3">
        {subject.personas?.map(p => {
          const persona = PERSONAS.find(pers => pers.id === p);
          return (
            <span key={p} className="px-2 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}>
              {persona?.label}
            </span>
          );
        })}
      </div>
    </div>

    <div className="p-6 space-y-8">
      <Section icon={<BookOpen size={20} />} title="Résumé stratégique" onCopy={() => handleCopy(subject.summary, 'summary')} copied={copiedSection === 'summary'}>
        <p className="text-gray-700 leading-relaxed">{subject.summary}</p>
      </Section>

      {subject.definitions?.length > 0 && (
        <Section icon={<BookOpen size={20} />} title="Définitions clés" onCopy={() => handleCopy(subject.definitions.map(d => `${d.term}: ${d.definition}`).join('\n'), 'definitions')} copied={copiedSection === 'definitions'}>
          <div className="space-y-3">
            {subject.definitions.map((def, i) => (
              <div key={i} className="border-l-2 border-blue-400 pl-4">
                <dt className="font-semibold text-gray-900">{def.term}</dt>
                <dd className="text-gray-600 text-sm mt-1">{def.definition}</dd>
              </div>
            ))}
          </div>
        </Section>
      )}

      {subject.pains?.length > 0 && (
        <Section icon={<AlertTriangle size={20} />} title="Douleurs typiques" onCopy={() => handleCopy(subject.pains.join('\n'), 'pains')} copied={copiedSection === 'pains'}>
          <ul className="space-y-2">
            {subject.pains.map((pain, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-red-500 mt-1">•</span>
                <span className="text-gray-700">{pain}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {subject.personaViews?.length > 0 && (
        <Section icon={<Users size={20} />} title="Points de vue par persona" onCopy={() => handleCopy(subject.personaViews.map(v => `${v.persona}: ${v.view}`).join('\n'), 'personaViews')} copied={copiedSection === 'personaViews'}>
          <div className="grid gap-3">
            {subject.personaViews.map((view, i) => (
              <div key={i} className="bg-gray-50 rounded-lg p-4">
                <div className="font-semibold text-gray-900 mb-1">{view.persona}</div>
                <div className="text-gray-600 text-sm">{view.view}</div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {subject.diagnosticQuestions?.length > 0 && (
        <Section icon={<Target size={20} />} title="Questions de diagnostic" onCopy={() => handleCopy(subject.diagnosticQuestions.join('\n'), 'diagnostic')} copied={copiedSection === 'diagnostic'}>
          <ol className="space-y-2">
            {subject.diagnosticQuestions.map((q, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-medium">{i + 1}</span>
                <span className="text-gray-700">{q}</span>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {subject.frameworks?.length > 0 && (
        <Section icon={<Layers size={20} />} title="Frameworks & Méthodologies" onCopy={() => handleCopy(subject.frameworks.map(f => `${f.name}: ${f.description}`).join('\n'), 'frameworks')} copied={copiedSection === 'frameworks'}>
          <div className="grid gap-3">
            {subject.frameworks.map((fw, i) => (
              <div key={i} className="border border-gray-200 rounded-lg p-4">
                <div className="font-semibold text-gray-900">{fw.name}</div>
                <div className="text-gray-600 text-sm mt-1">{fw.description}</div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {subject.bestPractices?.length > 0 && (
        <Section icon={<CheckCircle size={20} />} title="Bonnes pratiques" onCopy={() => handleCopy(subject.bestPractices.join('\n'), 'bestPractices')} copied={copiedSection === 'bestPractices'}>
          <ul className="space-y-2">
            {subject.bestPractices.map((bp, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle size={16} className="text-green-500 mt-1 flex-shrink-0" />
                <span className="text-gray-700">{bp}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {subject.commonMistakes?.length > 0 && (
        <Section icon={<X size={20} />} title="Erreurs fréquentes" onCopy={() => handleCopy(subject.commonMistakes.join('\n'), 'mistakes')} copied={copiedSection === 'mistakes'}>
          <ul className="space-y-2">
            {subject.commonMistakes.map((err, i) => (
              <li key={i} className="flex items-start gap-3">
                <X size={16} className="text-red-500 mt-1 flex-shrink-0" />
                <span className="text-gray-700">{err}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {subject.useCases?.length > 0 && (
        <Section icon={<Lightbulb size={20} />} title="Cas d'usage terrain" onCopy={() => handleCopy(subject.useCases.map(uc => `${uc.title}: ${uc.description}`).join('\n'), 'useCases')} copied={copiedSection === 'useCases'}>
          <div className="grid gap-4">
            {subject.useCases.map((uc, i) => (
              <div key={i} className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
                <div className="font-semibold text-gray-900">{uc.title}</div>
                <div className="text-gray-600 text-sm mt-1">{uc.description}</div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {subject.kpis?.length > 0 && (
        <Section icon={<BarChart3 size={20} />} title="KPIs & Métriques" onCopy={() => handleCopy(subject.kpis.map(k => `${k.name}: ${k.target}`).join('\n'), 'kpis')} copied={copiedSection === 'kpis'}>
          <div className="grid sm:grid-cols-2 gap-3">
            {subject.kpis.map((kpi, i) => (
              <div key={i} className="border border-gray-200 rounded-lg p-4">
                <div className="font-semibold text-gray-900 text-sm">{kpi.name}</div>
                <div className="text-gray-500 text-xs mt-1">{kpi.description}</div>
                <div className="mt-2 inline-block bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded">Cible : {kpi.target}</div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {subject.tools?.length > 0 && (
        <Section icon={<Wrench size={20} />} title="Outils recommandés" onCopy={() => handleCopy(subject.tools.map(t => `${t.name}: ${t.usage}`).join('\n'), 'tools')} copied={copiedSection === 'tools'}>
          <div className="grid sm:grid-cols-2 gap-3">
            {subject.tools.map((tool, i) => (
              <div key={i} className="flex items-start gap-3 bg-gray-50 rounded-lg p-3">
                <Wrench size={16} className="text-gray-400 mt-1 flex-shrink-0" />
                <div>
                  <div className="font-medium text-gray-900 text-sm">{tool.name}</div>
                  <div className="text-gray-500 text-xs">{tool.usage}</div>
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {subject.offerIdeas?.length > 0 && (
        <Section icon={<Gift size={20} />} title="Pistes d'offres" onCopy={() => handleCopy(subject.offerIdeas.map(o => `[${o.type}] ${o.title}: ${o.description}`).join('\n'), 'offers')} copied={copiedSection === 'offers'}>
          <div className="grid gap-3">
            {subject.offerIdeas.map((offer, i) => (
              <div key={i} className="border-l-4 border-purple-400 pl-4 py-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-purple-600 bg-purple-100 px-2 py-0.5 rounded">{offer.type}</span>
                  <span className="font-semibold text-gray-900">{offer.title}</span>
                </div>
                <p className="text-gray-600 text-sm mt-1">{offer.description}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {subject.leadMagnets?.length > 0 && (
        <Section icon={<Sparkles size={20} />} title="Lead Magnets à créer" onCopy={() => handleCopy(subject.leadMagnets.map(l => `[${l.type}] ${l.title}: ${l.description}`).join('\n'), 'leadMagnets')} copied={copiedSection === 'leadMagnets'}>
          <div className="grid sm:grid-cols-3 gap-3">
            {subject.leadMagnets.map((lm, i) => (
              <div key={i} className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg p-4 border border-amber-200">
                <div className="text-xs font-medium text-amber-600 mb-1">{lm.type}</div>
                <div className="font-semibold text-gray-900 text-sm">{lm.title}</div>
                <p className="text-gray-600 text-xs mt-2">{lm.description}</p>
              </div>
            ))}
          </div>
        </Section>
      )}
    </div>
  </div>
);

const LinkedInModal = ({ subject, onClose, handleCopy, copiedSection }) => {
  const hooks = [
    `💡 ${subject.pains?.[0] || 'Un problème récurrent...'}\n\nVoici comment le résoudre ⬇️`,
    `❌ Erreur fréquente : ${subject.commonMistakes?.[0] || 'Une erreur classique...'}\n\n✅ À faire plutôt : ${subject.bestPractices?.[0] || 'La bonne approche...'}`,
    `📊 ${subject.kpis?.[0]?.name || 'KPI clé'} : ${subject.kpis?.[0]?.target || 'Objectif'}\n\nComment y arriver ? 🧵`,
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[80vh] overflow-auto">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
          <div className="flex items-center gap-2">
            <Linkedin className="text-blue-600" size={24} />
            <h3 className="font-bold text-lg">Hooks LinkedIn</h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg"><X size={20} /></button>
        </div>
        <div className="p-6 space-y-4">
          {hooks.map((hook, i) => (
            <div key={i} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
              <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans">{hook}</pre>
              <button onClick={() => handleCopy(hook, `linkedin-${i}`)} className="mt-3 text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1">
                {copiedSection === `linkedin-${i}` ? <CheckCircle size={14} /> : <Copy size={14} />}
                {copiedSection === `linkedin-${i}` ? 'Copié !' : 'Copier ce hook'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// APPLICATION PRINCIPALE
// ═══════════════════════════════════════════════════════════════════════════════

const QuantumApp = () => {
  const [selectedPillar, setSelectedPillar] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPersonas, setSelectedPersonas] = useState([]);
  const [showLinkedInMode, setShowLinkedInMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [copiedSection, setCopiedSection] = useState(null);

  const filteredSubjects = useMemo(() => {
    let results = [];
    PILLARS.forEach(pillar => {
      pillar.subjects.forEach(subject => {
        const matchesSearch = !searchQuery || 
          subject.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          subject.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
          subject.pains?.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()));
        
        const matchesPersona = selectedPersonas.length === 0 ||
          selectedPersonas.some(p => subject.personas?.includes(p));
        
        if (matchesSearch && matchesPersona) {
          results.push({ ...subject, pillarId: pillar.id, pillarName: pillar.name, pillarColor: pillar.color });
        }
      });
    });
    return results;
  }, [searchQuery, selectedPersonas]);

  const handleCopy = (text, sectionId) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionId);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Header */}
      <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-white/10 rounded-lg transition-colors lg:hidden">
                <Layers size={20} />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center font-bold text-lg">Q</div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight">Quantum</h1>
                  <p className="text-xs text-slate-400">Excellence Commerciale</p>
                </div>
              </div>
            </div>
            
            <div className="flex-1 max-w-xl mx-8 hidden md:block">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  placeholder="Rechercher un sujet, concept, douleur..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 rounded-lg py-2 pl-10 pr-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 md:hidden">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input type="text" placeholder="Rechercher..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full bg-white/10 border border-white/20 rounded-lg py-2 pl-10 pr-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400" />
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-2">
            <Filter size={16} className="text-slate-400 flex-shrink-0" />
            {PERSONAS.map(persona => (
              <button
                key={persona.id}
                onClick={() => setSelectedPersonas(prev => prev.includes(persona.id) ? prev.filter(p => p !== persona.id) : [...prev, persona.id])}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${selectedPersonas.includes(persona.id) ? 'text-white shadow-md' : 'bg-white/10 text-slate-300 hover:bg-white/20'}`}
                style={selectedPersonas.includes(persona.id) ? { backgroundColor: persona.color } : {}}
              >
                {persona.label}
              </button>
            ))}
            {selectedPersonas.length > 0 && (
              <button onClick={() => setSelectedPersonas([])} className="flex-shrink-0 px-3 py-1.5 text-xs text-slate-400 hover:text-white transition-colors">Effacer</button>
            )}
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:sticky top-[140px] left-0 h-[calc(100vh-140px)] w-72 bg-white border-r border-slate-200 overflow-y-auto transition-transform z-30 shadow-lg lg:shadow-none`}>
          <nav className="p-4">
            <div className="space-y-2">
              {PILLARS.map(pillar => {
                const Icon = pillar.icon;
                const isSelected = selectedPillar?.id === pillar.id;
                const subjectCount = pillar.subjects.filter(s => 
                  (selectedPersonas.length === 0 || selectedPersonas.some(p => s.personas?.includes(p))) &&
                  (!searchQuery || s.name.toLowerCase().includes(searchQuery.toLowerCase()))
                ).length;
                
                return (
                  <div key={pillar.id}>
                    <button
                      onClick={() => { setSelectedPillar(isSelected ? null : pillar); setSelectedSubject(null); }}
                      className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${isSelected ? 'bg-slate-100' : 'hover:bg-slate-50'}`}
                    >
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${pillar.color}20` }}>
                        <Icon size={20} style={{ color: pillar.color }} />
                      </div>
                      <div className="flex-1 text-left">
                        <div className="text-sm font-medium text-slate-800">{pillar.name}</div>
                        <div className="text-xs text-slate-500">{subjectCount} sujets</div>
                      </div>
                      {isSelected ? <ChevronDown size={16} className="text-slate-400" /> : <ChevronRight size={16} className="text-slate-400" />}
                    </button>
                    
                    {isSelected && (
                      <div className="ml-4 mt-2 space-y-1 border-l-2 border-slate-200 pl-4">
                        {pillar.subjects
                          .filter(s => 
                            (selectedPersonas.length === 0 || selectedPersonas.some(p => s.personas?.includes(p))) &&
                            (!searchQuery || s.name.toLowerCase().includes(searchQuery.toLowerCase()))
                          )
                          .map(subject => (
                            <button
                              key={subject.id}
                              onClick={() => setSelectedSubject({ ...subject, pillarId: pillar.id, pillarName: pillar.name, pillarColor: pillar.color })}
                              className={`w-full text-left p-2 rounded-lg text-sm transition-all ${selectedSubject?.id === subject.id ? 'bg-slate-100 text-slate-900 font-medium' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                            >
                              {subject.name}
                            </button>
                          ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-4 lg:p-8 min-h-[calc(100vh-140px)]">
          {selectedSubject ? (
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <button onClick={() => setSelectedSubject(null)} className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors">
                  <ArrowLeft size={18} />
                  <span className="text-sm">Retour</span>
                </button>
                <div className="flex items-center gap-2">
                  <button onClick={() => setShowLinkedInMode(true)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">
                    <Linkedin size={16} />
                    Hooks LinkedIn
                  </button>
                  <button
                    onClick={() => {
                      const content = `# ${selectedSubject.name}\n\n## Résumé\n${selectedSubject.summary}\n\n## Douleurs\n${selectedSubject.pains?.map(p => `- ${p}`).join('\n')}\n\n## Bonnes pratiques\n${selectedSubject.bestPractices?.map(p => `- ${p}`).join('\n')}\n\n## KPIs\n${selectedSubject.kpis?.map(k => `- ${k.name}: ${k.target}`).join('\n')}`;
                      handleCopy(content, 'full-export');
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-800 text-white rounded-lg text-sm font-medium transition-colors"
                  >
                    <Download size={16} />
                    Exporter
                  </button>
                </div>
              </div>
              
              <SubjectCard subject={selectedSubject} pillar={PILLARS.find(p => p.id === selectedSubject.pillarId)} copiedSection={copiedSection} handleCopy={handleCopy} />
            </div>
          ) : searchQuery || selectedPersonas.length > 0 ? (
            <div className="max-w-4xl mx-auto">
              <h2 className="text-lg font-semibold text-slate-800 mb-4">
                {filteredSubjects.length} résultat{filteredSubjects.length > 1 ? 's' : ''} {searchQuery && `pour "${searchQuery}"`}
              </h2>
              <div className="grid gap-4">
                {filteredSubjects.map(subject => (
                  <button
                    key={subject.id}
                    onClick={() => { setSelectedSubject(subject); setSelectedPillar(PILLARS.find(p => p.id === subject.pillarId)); }}
                    className="text-left bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-all border border-slate-200 hover:border-slate-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-3 h-3 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: subject.pillarColor }} />
                      <div className="flex-1">
                        <div className="text-xs text-slate-500 mb-1">{subject.pillarName}</div>
                        <h3 className="font-semibold text-slate-900 mb-2">{subject.name}</h3>
                        <p className="text-sm text-slate-600 line-clamp-2">{subject.summary}</p>
                      </div>
                      <ChevronRight size={20} className="text-slate-400 flex-shrink-0" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">
                  Base de connaissances <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">Excellence Commerciale</span>
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  Explorez les 7 piliers de la performance commerciale B2B. Chaque fiche contient définitions, frameworks, bonnes pratiques et pistes d'activation.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {PILLARS.map(pillar => {
                  const Icon = pillar.icon;
                  return (
                    <button
                      key={pillar.id}
                      onClick={() => { setSelectedPillar(pillar); setSidebarOpen(true); }}
                      className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all border border-slate-200 hover:border-slate-300 text-left group"
                    >
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110" style={{ backgroundColor: `${pillar.color}15` }}>
                        <Icon size={24} style={{ color: pillar.color }} />
                      </div>
                      <h3 className="font-semibold text-slate-900 mb-2">{pillar.name}</h3>
                      <p className="text-sm text-slate-500 mb-4 line-clamp-2">{pillar.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-400">{pillar.subjects.length} sujets</span>
                        <ChevronRight size={16} className="text-slate-400 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-cyan-600">7</div>
                  <div className="text-sm text-slate-600 mt-1">Piliers</div>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-purple-600">{PILLARS.reduce((acc, p) => acc + p.subjects.length, 0)}</div>
                  <div className="text-sm text-slate-600 mt-1">Fiches thématiques</div>
                </div>
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-amber-600">{PILLARS.reduce((acc, p) => acc + p.subjects.reduce((a, s) => a + (s.leadMagnets?.length || 0), 0), 0)}</div>
                  <div className="text-sm text-slate-600 mt-1">Lead magnets</div>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-green-600">{PERSONAS.length}</div>
                  <div className="text-sm text-slate-600 mt-1">Personas</div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {showLinkedInMode && selectedSubject && (
        <LinkedInModal subject={selectedSubject} onClose={() => setShowLinkedInMode(false)} handleCopy={handleCopy} copiedSection={copiedSection} />
      )}

      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/30 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}
    </div>
  );
};

export default QuantumApp;
