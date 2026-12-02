import {
  Briefcase,
  Handshake,
  Heart,
  Mountain,
  Receipt,
  Scale,
  Trophy,
  Users,
} from "lucide-react";
import { images } from "../../assets/images";

export const expertiseAreas = [
  {
    id: "affaires",
    title: "Droit des affaires",
    category: "Entreprise",
    path: "/affairee",
    image: images.affair,
    alt: "Échange professionnel autour d’un dossier d’entreprise",
    Icon: Briefcase,
    introduction:
      "Les activités d’une entreprise s’appuient sur des contrats, des choix de gouvernance et des relations avec des partenaires. Cette lecture présente des repères pour identifier les sujets juridiques à clarifier.",
    chapters: [
      {
        title: "Contrats et relations commerciales",
        paragraphs: [
          "Un contrat bien compris aide les parties à définir leurs engagements et à anticiper les conditions d’exécution. Son examen gagne à tenir compte du contexte commercial et du droit applicable.",
        ],
        points: [
          "Identifier les parties, l’objet et la durée de l’accord.",
          "Clarifier les obligations, les échéances et les modalités de paiement.",
          "Relire les clauses de modification, de responsabilité et de fin de contrat.",
        ],
      },
      {
        title: "Vie de l’entreprise et gouvernance",
        paragraphs: [
          "La création, l’organisation ou l’évolution d’une entreprise soulèvent des questions de structure, de répartition des rôles et de formalisation des décisions. Les réponses varient selon la forme de l’organisation et les règles locales.",
        ],
      },
      {
        title: "Anticiper les désaccords",
        paragraphs: [
          "Lorsqu’une difficulté apparaît, rassembler les documents et retracer les échanges permet de mieux comprendre les obligations en jeu avant d’envisager une solution adaptée.",
        ],
      },
    ],
  },
  {
    id: "fiscalite",
    title: "Droit fiscal",
    category: "Fiscalité",
    path: "/fiscalitee",
    image: images.fisc,
    alt: "Documents liés à la gestion fiscale d’une organisation",
    Icon: Receipt,
    introduction:
      "Les obligations fiscales dépendent notamment de l’activité, de la structure et des règles applicables. Ces repères aident à organiser les questions à examiner, sans remplacer une analyse adaptée à chaque situation.",
    chapters: [
      {
        title: "Comprendre les obligations",
        paragraphs: [
          "Avant toute décision, il est utile de distinguer les obligations déclaratives, les échéances et les justificatifs attendus. Les textes et procédures peuvent évoluer : leur vérification auprès de sources compétentes est essentielle.",
        ],
        points: [
          "Repérer les échéances et formalités propres à l’activité.",
          "Conserver les pièces justificatives et les décisions importantes.",
          "Vérifier la règle applicable avant de prendre une décision fiscale.",
        ],
      },
      {
        title: "Relier fiscalité et activité",
        paragraphs: [
          "Un projet d’investissement, une opération commerciale ou une évolution de l’entreprise peut avoir des conséquences fiscales. Les examiner en amont aide à mieux apprécier les options et les risques.",
        ],
      },
      {
        title: "Préparer les échanges",
        paragraphs: [
          "Une présentation claire de l’activité, des documents comptables disponibles et des questions rencontrées facilite l’analyse du dossier et les échanges avec les interlocuteurs concernés.",
        ],
      },
    ],
  },
  {
    id: "minier",
    title: "Droit minier et environnemental",
    category: "Ressources et environnement",
    path: "/minierr",
    image: images.envir,
    alt: "Paysage lié aux activités minières et à l’environnement",
    Icon: Mountain,
    introduction:
      "Les projets miniers peuvent réunir des enjeux contractuels, fonciers, administratifs et environnementaux. Les règles applicables doivent toujours être vérifiées selon le lieu et la nature du projet.",
    chapters: [
      {
        title: "Examiner le cadre du projet",
        paragraphs: [
          "La compréhension des autorisations, des engagements contractuels et des responsabilités des parties constitue un point de départ pour analyser un projet ou une difficulté.",
        ],
        points: [
          "Rassembler les titres, autorisations et contrats pertinents.",
          "Repérer les obligations et les échéances à confirmer.",
          "Documenter les échanges avec les partenaires et autorités concernées.",
        ],
      },
      {
        title: "Prendre en compte l’environnement",
        paragraphs: [
          "Les considérations environnementales peuvent intervenir à différentes étapes d’un projet. Leur portée dépend des textes en vigueur, des autorisations délivrées et des caractéristiques du site.",
        ],
      },
      {
        title: "Traiter les différends",
        paragraphs: [
          "En cas de désaccord, une chronologie des faits et une analyse des pièces disponibles peuvent aider à déterminer les démarches à envisager, en tenant compte des procédures applicables.",
        ],
      },
    ],
  },
  {
    id: "travail",
    title: "Droit du travail et sécurité sociale",
    category: "Relations professionnelles",
    path: "/travail",
    image: images.travail,
    alt: "Échange professionnel au sujet des relations de travail",
    Icon: Users,
    introduction:
      "Les relations de travail et les questions de protection sociale impliquent des règles et des démarches qui varient selon le contexte. Cette fiche propose une méthode de lecture des situations courantes.",
    chapters: [
      {
        title: "Relations de travail",
        paragraphs: [
          "Le contrat, les fonctions exercées, les échanges entre les parties et les procédures suivies peuvent tous éclairer l’analyse d’une situation professionnelle.",
        ],
        points: [
          "Conserver le contrat et ses éventuels avenants.",
          "Rassembler les documents liés aux faits et aux échanges.",
          "Vérifier les délais et formalités avant d’agir.",
        ],
      },
      {
        title: "Protection sociale",
        paragraphs: [
          "Les droits et obligations en matière sociale dépendent du statut des personnes et des textes applicables. Une vérification au regard de la situation concrète permet d’éviter les réponses générales inadaptées.",
        ],
      },
      {
        title: "Prévenir et résoudre les différends",
        paragraphs: [
          "Une démarche structurée commence par les faits, les documents disponibles et les objectifs recherchés. Les options de résolution se déterminent ensuite selon le dossier et la procédure pertinente.",
        ],
      },
    ],
  },
  {
    id: "penal",
    title: "Droit pénal",
    category: "Procédure et défense",
    path: "/penall",
    image: images.image,
    alt: "Documents consultés dans le cadre d’un dossier juridique",
    Icon: Scale,
    introduction:
      "Une situation pénale nécessite une compréhension précise des faits, des étapes de la procédure et des documents disponibles. Les règles applicables dépendent de la juridiction concernée.",
    chapters: [
      {
        title: "Comprendre la situation",
        paragraphs: [
          "La qualification des faits et leur chronologie sont des éléments importants pour comprendre un dossier. Il convient de distinguer les faits établis, les déclarations et les pièces encore à vérifier.",
        ],
        points: [
          "Noter les dates et les étapes déjà intervenues.",
          "Conserver les convocations, décisions et autres documents reçus.",
          "Demander un avis adapté avant de prendre une décision sur le dossier.",
        ],
      },
      {
        title: "Suivre les étapes de la procédure",
        paragraphs: [
          "Les démarches, les délais et les droits des personnes peuvent varier selon la procédure et le droit local. Une information précise doit donc s’appuyer sur les textes et autorités compétentes.",
        ],
      },
      {
        title: "Préparer l’accompagnement",
        paragraphs: [
          "Un résumé factuel et les documents pertinents permettent de présenter la situation avec clarté et d’identifier les questions à poser à un professionnel du droit.",
        ],
      },
    ],
  },
  {
    id: "sport",
    title: "Droit du sport",
    category: "Sport et organisations",
    path: "/sport",
    image: images.afff,
    alt: "Équipement sportif illustrant le droit du sport",
    Icon: Trophy,
    introduction:
      "Les activités sportives réunissent clubs, sportifs, organisateurs et partenaires autour d’engagements variés. Les contrats et règlements applicables doivent être examinés selon l’activité et les parties concernées.",
    chapters: [
      {
        title: "Contrats et engagements",
        paragraphs: [
          "Les relations sportives peuvent reposer sur des contrats, des accords de partenariat ou des règlements internes. Leur lecture attentive aide à clarifier les engagements de chacun.",
        ],
        points: [
          "Préciser les parties, la durée et les obligations prévues.",
          "Vérifier les conditions de rémunération ou de partenariat.",
          "Identifier les modalités de résiliation et de règlement des différends.",
        ],
      },
      {
        title: "Clubs et organisations",
        paragraphs: [
          "La gestion d’une structure sportive peut soulever des questions d’organisation, de responsabilité et de conformité aux règles de la discipline ou de la compétition.",
        ],
      },
      {
        title: "Gérer un différend",
        paragraphs: [
          "Les règlements sportifs et les voies de recours peuvent être spécifiques. Il est donc utile de réunir les décisions, échanges et textes applicables avant d’évaluer les démarches possibles.",
        ],
      },
    ],
  },
  {
    id: "arbitrage",
    title: "Arbitrage et médiation",
    category: "Résolution des différends",
    path: "/arbitrage",
    image: images.arbitra,
    alt: "Échange entre plusieurs personnes autour d’une résolution amiable",
    Icon: Handshake,
    introduction:
      "L’arbitrage et la médiation sont des voies de résolution des différends qui ne répondent pas aux mêmes règles. Leur pertinence dépend notamment du contrat, du désaccord et du cadre juridique applicable.",
    chapters: [
      {
        title: "Médiation : renouer le dialogue",
        paragraphs: [
          "La médiation organise un échange accompagné afin d’explorer une issue acceptable pour les parties. Elle repose sur leur participation et sur les règles convenues pour la démarche.",
        ],
        points: [
          "Définir clairement le désaccord et les attentes de chacun.",
          "Vérifier les conditions de confidentialité et de participation.",
          "Formaliser avec soin tout accord obtenu.",
        ],
      },
      {
        title: "Arbitrage : vérifier le cadre",
        paragraphs: [
          "L’arbitrage suit un cadre distinct de la médiation et peut dépendre d’une clause ou d’un accord des parties. Les conditions, coûts et effets doivent être compris avant de s’engager.",
        ],
      },
      {
        title: "Choisir une démarche adaptée",
        paragraphs: [
          "La nature du litige, l’urgence, les clauses existantes et les règles applicables contribuent au choix de la démarche. Un examen du dossier aide à apprécier les options disponibles.",
        ],
      },
    ],
  },
  {
    id: "famille",
    title: "Droit de la famille",
    category: "Famille",
    path: "/famillee",
    image: images.familled,
    alt: "Échange attentif dans le cadre d’une situation familiale",
    Icon: Heart,
    introduction:
      "Les situations familiales sont personnelles et peuvent avoir des conséquences importantes pour les personnes concernées. Les démarches doivent être examinées avec attention et selon le droit applicable.",
    chapters: [
      {
        title: "Clarifier les besoins et les faits",
        paragraphs: [
          "Commencer par identifier les personnes concernées, les décisions déjà prises et les questions à résoudre permet de mieux structurer la réflexion autour du dossier.",
        ],
        points: [
          "Rassembler les documents utiles et les décisions existantes.",
          "Distinguer les urgences des sujets pouvant être traités ensuite.",
          "Prendre en compte les besoins et intérêts de chaque personne concernée.",
        ],
      },
      {
        title: "Explorer les démarches possibles",
        paragraphs: [
          "Selon la situation, différentes démarches peuvent être envisagées. Leur disponibilité et leurs effets varient selon le droit local et les éléments propres au dossier.",
        ],
      },
      {
        title: "Privilégier une approche adaptée",
        paragraphs: [
          "Un accompagnement attentif aide à comprendre les options, les étapes et les conséquences possibles, sans réduire la situation à une réponse standard.",
        ],
      },
    ],
  },
];

export const expertiseAreasEnglish = [
  {
    id: "affaires", title: "Business law", category: "Business", path: "/affairee", image: images.affair,
    alt: "Business professionals discussing a company matter", Icon: Briefcase,
    introduction: "A business’s activities rely on contracts, governance decisions and relationships with partners. This overview highlights issues to clarify from a legal perspective.",
    chapters: [
      { title: "Contracts and commercial relationships", paragraphs: ["A well-understood contract helps the parties define their commitments and anticipate the terms of performance. It should be reviewed in light of the commercial context and applicable law."], points: ["Identify the parties, subject matter and term of the agreement.", "Clarify obligations, deadlines and payment arrangements.", "Review variation, liability and termination clauses."] },
      { title: "Business operations and governance", paragraphs: ["Setting up, organising or developing a business raises questions about its structure, the allocation of roles and the formal recording of decisions. The appropriate approach depends on the type of organisation and local rules."] },
      { title: "Anticipating disagreements", paragraphs: ["When a difficulty arises, gathering documents and reconstructing the history of communications helps clarify the obligations involved before considering an appropriate solution."] },
    ],
  },
  {
    id: "fiscalite", title: "Tax law", category: "Tax", path: "/fiscalitee", image: images.fisc,
    alt: "Documents relating to an organisation’s tax affairs", Icon: Receipt,
    introduction: "Tax obligations depend, among other things, on the activity, structure and applicable rules. These pointers help organise the issues to review; they are not a substitute for advice tailored to the circumstances.",
    chapters: [
      { title: "Understanding tax obligations", paragraphs: ["Before making a decision, it is useful to distinguish filing obligations, deadlines and supporting documents. Legislation and procedures may change, so checking them against authoritative sources is essential."], points: ["Identify deadlines and formalities relevant to the activity.", "Keep supporting documents and important decisions.", "Check the applicable rule before making a tax decision."] },
      { title: "Considering tax in the context of the business", paragraphs: ["An investment project, commercial transaction or change to a business may have tax consequences. Considering these in advance helps assess the available options and risks."] },
      { title: "Preparing for discussions", paragraphs: ["A clear account of the activity, available accounting records and the questions that have arisen makes it easier to review the matter and liaise with the relevant parties."] },
    ],
  },
  {
    id: "minier", title: "Mining and environmental law", category: "Resources and the environment", path: "/minierr", image: images.envir,
    alt: "Landscape associated with mining activities and the environment", Icon: Mountain,
    introduction: "Mining projects may involve contractual, land, administrative and environmental issues. Applicable rules must always be checked in light of the project’s location and nature.",
    chapters: [
      { title: "Reviewing the project framework", paragraphs: ["Understanding permits, contractual commitments and the parties’ responsibilities is a starting point for assessing a project or a difficulty."], points: ["Gather relevant licences, permits and contracts.", "Identify obligations and deadlines that need confirmation.", "Document communications with the relevant partners and authorities."] },
      { title: "Taking the environment into account", paragraphs: ["Environmental considerations may arise at different stages of a project. Their scope depends on current legislation, permits granted and the characteristics of the site."] },
      { title: "Resolving disputes", paragraphs: ["In the event of a disagreement, a chronology of events and a review of the available documents can help determine possible next steps, taking the applicable procedures into account."] },
    ],
  },
  {
    id: "travail", title: "Employment and social security law", category: "Employment relationships", path: "/travail", image: images.travail,
    alt: "Professional discussion about employment relationships", Icon: Users,
    introduction: "Employment relationships and social protection issues involve rules and procedures that vary with the circumstances. This guide offers a method for considering common situations.",
    chapters: [
      { title: "Employment relationships", paragraphs: ["The contract, the work performed, communications between the parties and procedures followed may all inform the assessment of an employment matter."], points: ["Keep the contract and any variations to it.", "Gather documents relating to the events and communications.", "Check time limits and formalities before taking action."] },
      { title: "Social protection", paragraphs: ["Social rights and obligations depend on people’s status and the applicable legislation. Checking the specific circumstances helps avoid ill-fitting general answers."] },
      { title: "Preventing and resolving disputes", paragraphs: ["A structured approach starts with the facts, available documents and desired outcomes. Possible resolution options can then be considered in light of the matter and relevant procedure."] },
    ],
  },
  {
    id: "penal", title: "Criminal law", category: "Procedure and defence", path: "/penall", image: images.image,
    alt: "Documents reviewed as part of a legal matter", Icon: Scale,
    introduction: "A criminal matter requires a precise understanding of the facts, procedural stages and available documents. Applicable rules depend on the jurisdiction concerned.",
    chapters: [
      { title: "Understanding the situation", paragraphs: ["The legal characterisation and chronology of events are important to understanding a case. Established facts, statements and documents still to be verified should be distinguished."], points: ["Note the dates and stages that have already taken place.", "Keep any summonses, decisions and other documents received.", "Seek advice tailored to the case before making a decision."] },
      { title: "Following the procedural stages", paragraphs: ["Steps, time limits and individuals’ rights may vary according to the procedure and local law. Precise information should therefore be based on the relevant legislation and competent authorities."] },
      { title: "Preparing for legal assistance", paragraphs: ["A factual summary and relevant documents help present the situation clearly and identify questions to put to a legal professional."] },
    ],
  },
  {
    id: "sport", title: "Sports law", category: "Sport and organisations", path: "/sport", image: images.afff,
    alt: "Sports equipment illustrating sports law", Icon: Trophy,
    introduction: "Sports activities bring clubs, athletes, organisers and partners together through a range of commitments. Relevant contracts and rules should be considered in light of the activity and parties concerned.",
    chapters: [
      { title: "Contracts and commitments", paragraphs: ["Sports relationships may be based on contracts, partnership agreements or internal regulations. Careful review helps clarify each party’s commitments."], points: ["Specify the parties, term and obligations.", "Check remuneration or partnership terms.", "Identify termination and dispute-resolution arrangements."] },
      { title: "Clubs and organisations", paragraphs: ["Managing a sports organisation may raise issues of governance, liability and compliance with the rules of the sport or competition."] },
      { title: "Managing a dispute", paragraphs: ["Sports regulations and appeal routes may be specific. It is useful to gather decisions, communications and applicable rules before assessing possible steps."] },
    ],
  },
  {
    id: "arbitrage", title: "Arbitration and mediation", category: "Dispute resolution", path: "/arbitrage", image: images.arbitra,
    alt: "People discussing an amicable way to resolve a dispute", Icon: Handshake,
    introduction: "Arbitration and mediation are dispute-resolution methods governed by different rules. Their suitability depends, in particular, on the contract, the dispute and the applicable legal framework.",
    chapters: [
      { title: "Mediation: reopening dialogue", paragraphs: ["Mediation facilitates a supported discussion to explore an outcome acceptable to the parties. It depends on their participation and the rules agreed for the process."], points: ["Clearly define the disagreement and each party’s expectations.", "Check confidentiality and participation requirements.", "Carefully record any agreement reached."] },
      { title: "Arbitration: checking the framework", paragraphs: ["Arbitration follows a framework distinct from mediation and may depend on a clause or agreement between the parties. Its conditions, costs and effects should be understood before proceeding."] },
      { title: "Choosing an appropriate approach", paragraphs: ["The nature and urgency of the dispute, existing clauses and applicable rules all inform the choice of process. Reviewing the matter helps assess the options available."] },
    ],
  },
  {
    id: "famille", title: "Family law", category: "Family", path: "/famillee", image: images.familled,
    alt: "Considered discussion about a family matter", Icon: Heart,
    introduction: "Family matters are personal and may have significant consequences for those involved. Any steps should be considered carefully and in accordance with the applicable law.",
    chapters: [
      { title: "Clarifying needs and facts", paragraphs: ["Identifying the people concerned, decisions already made and issues to resolve helps structure the consideration of a matter."], points: ["Gather relevant documents and existing decisions.", "Distinguish urgent matters from those that can be addressed later.", "Take account of the needs and interests of everyone concerned."] },
      { title: "Considering possible steps", paragraphs: ["Different steps may be available depending on the circumstances. Their availability and effects vary according to local law and the details of the matter."] },
      { title: "Taking an approach suited to the circumstances", paragraphs: ["Careful support helps people understand the options, stages and possible consequences without reducing the matter to a standard answer."] },
    ],
  },
];
