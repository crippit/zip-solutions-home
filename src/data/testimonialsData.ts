export type TestimonialId =
  | 'tracey'
  | 'katie'
  | 'brian'
  | 'kevin'
  | 'doris'
  | 'hadley'
  | 'chicago'
  | 'mia'
  | 'surdophobe'
  | 'videoeng';

export interface TestimonialItem {
  id: TestimonialId;
  author: string;
  role: string;
  context: string;
  quote: string;
  avatar?: string;
  initials?: string;
  sourceUrl?: string;
  sourceLabel?: string;
}

export const testimonialsData: Record<'en' | 'fr', Record<TestimonialId, TestimonialItem>> = {
  en: {
    tracey: {
      id: 'tracey',
      author: 'Tracey Green',
      role: 'Teacher of the Deaf, Montreal Oral School for the Deaf',
      context: 'Classroom Accessibility',
      quote:
        'For those with hearing loss, it empowers them. This fosters autonomy and independence, so you do not have to ask for help all the time.',
      avatar: '/images/Tracey_Circle.png',
      sourceUrl: '/press',
      sourceLabel: 'Featured in Inspirations',
    },
    katie: {
      id: 'katie',
      author: 'Katie Fielding',
      role: 'VSTE Coach of the Year & Educational Content Manager, Book Creator',
      context: 'K-12 & UDL',
      quote:
        'A really powerful way to live caption your class that supports all learners in your classroom: from ELL students, our emerging readers, and our hearing-impaired students.',
      avatar: '/images/Katie_Circle.png',
      sourceUrl: 'https://www.youtube.com/watch?v=u2wNoSQz0Zk',
      sourceLabel: 'Watch VSTE Demo on YouTube',
    },
    brian: {
      id: 'brian',
      author: 'Dr. Brian Friedlander',
      role: 'Assistive Technology Specialist & Associate Professor of Education',
      context: 'Assistive Technology',
      quote:
        'ZipCaptions is a free captioning tool that could be really helpful for students with language-based learning disabilities, auditory processing disabilities, or students who are hard of hearing.',
      initials: 'BF',
      sourceUrl: 'https://www.linkedin.com/feed/update/urn:li:share:7298110392227016704',
      sourceLabel: 'Watch on LinkedIn',
    },
    kevin: {
      id: 'kevin',
      author: 'Kevin Bouwman',
      role: 'AV Coordinator, Rock Valley First Reformed Church',
      context: 'Worship & Cable Broadcast',
      quote:
        'Zip Captions makes it very easy to add live open captions to our service broadcasts for our livestream and our leased cable tv channel. We also incorporate live open captions on our in-person presentation screen.',
      avatar: '/images/Kevin_Circle.png',
      sourceUrl: '/testimonial',
      sourceLabel: 'Read Full Spotlight',
    },
    doris: {
      id: 'doris',
      author: 'Doris',
      role: 'Congregation Member, Rock Valley First Reformed Church',
      context: 'Sanctuary Inclusion',
      quote:
        'When sound is available but not understood, it is as if you are listening to a foreign language. With this closed caption I can follow the service and hear The Message. What a wonderful experience!',
      initials: 'D',
      sourceUrl: '/testimonial',
      sourceLabel: 'Read Full Spotlight',
    },
    hadley: {
      id: 'hadley',
      author: 'Hadley Media',
      role: 'Municipal Public Forum, Hadley Senior Center (MA)',
      context: 'Public Event Captioning',
      quote:
        'Using a free app called Zip Captions, we are able to provide another way for residents to participate in events going on in town. Everyone deserves equitable access no matter who you are.',
      initials: 'HM',
      sourceUrl: '/testimonial',
      sourceLabel: 'See Event Showcase',
    },
    chicago: {
      id: 'chicago',
      author: 'The Goat of Menendez (@necrohell.bsky.social)',
      role: 'Broadcast Producer, Chicago Knockouts Roller Derby',
      context: 'Live Sports Streaming',
      quote:
        'Recently discovered the wonderful Zip Captions app and how brilliantly easy it was to incorporate it into our @chicagoknockouts live stream.',
      initials: 'CK',
      sourceUrl: 'https://bsky.app/profile/necrohell.bsky.social/post/3m4ofld4pus2m',
      sourceLabel: 'View Bluesky Post',
    },
    mia: {
      id: 'mia',
      author: 'Mia (@techmia.bsky.social)',
      role: 'Tech & Accessibility Enthusiast',
      context: 'Everyday Accessibility',
      quote: 'I LOVE ZIP CAPTIONS. Full stop. No ads, just accessibility.',
      initials: 'M',
      sourceUrl: 'https://bsky.app/profile/techmia.bsky.social',
      sourceLabel: 'Follow on Bluesky',
    },
    surdophobe: {
      id: 'surdophobe',
      author: 'u/surdophobe',
      role: 'Active Contributor, Reddit r/deaf',
      context: 'Web Captioner Replacement',
      quote:
        "There is zipcaptions.app. It works really well, uses Google's API, lots of neat features and completely free... came about after WebCaptioner was sunset.",
      initials: 'r/',
      sourceUrl: '/testimonial',
      sourceLabel: 'See Community Feedback',
    },
    videoeng: {
      id: 'videoeng',
      author: 'Live Production Engineers',
      role: 'r/VIDEOENGINEERING Community',
      context: 'Live Event AV',
      quote:
        'Just cause I have not seen it recommended yet, but also because you did not list too many requirements: https://zipcaptions.app/.',
      initials: 'VE',
      sourceUrl: '/testimonial',
      sourceLabel: 'See Community Feedback',
    },
  },
  fr: {
    tracey: {
      id: 'tracey',
      author: 'Tracey Green',
      role: 'Enseignante pour élèves sourds, École orale de Montréal pour les sourds',
      context: 'Accessibilité en classe',
      quote:
        "Pour les personnes ayant une perte auditive, cela leur redonne le pouvoir. Cela favorise l'autonomie et l'indépendance, pour ne pas avoir à demander de l'aide constamment.",
      avatar: '/images/Tracey_Circle.png',
      sourceUrl: '/fr/press',
      sourceLabel: 'Publié dans Inspirations',
    },
    katie: {
      id: 'katie',
      author: 'Katie Fielding',
      role: "Formatrice de l'année VSTE et responsable des contenus éducatifs, Book Creator",
      context: 'Éducation et CUA',
      quote:
        "Une façon particulièrement efficace de sous-titrer votre cours en direct pour soutenir l'ensemble des apprenants : élèves allophones, apprentis lecteurs et élèves ayant une déficience auditive.",
      avatar: '/images/Katie_Circle.png',
      sourceUrl: 'https://www.youtube.com/watch?v=u2wNoSQz0Zk',
      sourceLabel: 'Voir la démo VSTE sur YouTube',
    },
    brian: {
      id: 'brian',
      author: 'Dr. Brian Friedlander',
      role: "Spécialiste des technologies d'assistance et professeur associé en éducation",
      context: "Technologies d'assistance",
      quote:
        "ZipCaptions est un outil de sous-titrage gratuit qui s'avère particulièrement précieux pour les élèves ayant des troubles d'apprentissage du langage, des difficultés de traitement auditif ou une déficience auditive.",
      initials: 'BF',
      sourceUrl: 'https://www.linkedin.com/feed/update/urn:li:share:7298110392227016704',
      sourceLabel: 'Voir sur LinkedIn',
    },
    kevin: {
      id: 'kevin',
      author: 'Kevin Bouwman',
      role: 'Coordonnateur audiovisuel, Rock Valley First Reformed Church',
      context: 'Culte et diffusion câblée',
      quote:
        "Zip Captions facilite grandement l'ajout de sous-titres ouverts en direct à nos diffusions de culte pour le web et notre canal câblé. Nous intégrons également des sous-titres ouverts en direct sur notre écran de projection dans la salle.",
      avatar: '/images/Kevin_Circle.png',
      sourceUrl: '/fr/testimonial',
      sourceLabel: 'Lire le témoignage complet',
    },
    doris: {
      id: 'doris',
      author: 'Doris',
      role: 'Membre de la congrégation, Rock Valley First Reformed Church',
      context: 'Inclusion dans le sanctuaire',
      quote:
        "Quand le son est audible mais incompréhensible, c'est comme écouter une langue étrangère. Grâce à ce sous-titrage, je peux suivre l'office et entendre le Message. Quelle expérience formidable !",
      initials: 'D',
      sourceUrl: '/fr/testimonial',
      sourceLabel: 'Lire le témoignage complet',
    },
    hadley: {
      id: 'hadley',
      author: 'Hadley Media',
      role: 'Forum municipal public, centre pour aînés de Hadley (MA)',
      context: 'Sous-titrage événementiel public',
      quote:
        "Grâce à l'application gratuite Zip Captions, nous offrons un autre moyen aux résidents de participer à la vie municipale. Tout le monde mérite un accès équitable, peu importe qui vous êtes.",
      initials: 'HM',
      sourceUrl: '/fr/testimonial',
      sourceLabel: 'Voir la vitrine citoyenne',
    },
    chicago: {
      id: 'chicago',
      author: 'The Goat of Menendez (@necrohell.bsky.social)',
      role: 'Réalisateur de diffusion, Chicago Knockouts Roller Derby',
      context: 'Streaming sportif en direct',
      quote:
        "Nous venons de découvrir la formidable application Zip Captions et la remarquable simplicité avec laquelle nous avons pu l'intégrer à notre webdiffusion @chicagoknockouts.",
      initials: 'CK',
      sourceUrl: 'https://bsky.app/profile/necrohell.bsky.social/post/3m4ofld4pus2m',
      sourceLabel: 'Voir la publication Bluesky',
    },
    mia: {
      id: 'mia',
      author: 'Mia (@techmia.bsky.social)',
      role: "Passionnée de technologie et d'accessibilité",
      context: 'Accessibilité au quotidien',
      quote: "J'ADORE ZIP CAPTIONS. Un point c'est tout. Aucune publicité, juste l'accessibilité.",
      initials: 'M',
      sourceUrl: 'https://bsky.app/profile/techmia.bsky.social',
      sourceLabel: 'Suivre sur Bluesky',
    },
    surdophobe: {
      id: 'surdophobe',
      author: 'u/surdophobe',
      role: 'Contributeur actif, Reddit r/deaf',
      context: 'Remplacement de Web Captioner',
      quote:
        "Il existe zipcaptions.app. Ça fonctionne vraiment très bien, utilise l'API de Google, propose plein de fonctionnalités pratiques et c'est entièrement gratuit... c'est arrivé après l'arrêt de WebCaptioner.",
      initials: 'r/',
      sourceUrl: '/fr/testimonial',
      sourceLabel: 'Voir les retours communautaires',
    },
    videoeng: {
      id: 'videoeng',
      author: 'Ingénieurs de production directe',
      role: 'Communauté r/VIDEOENGINEERING',
      context: 'Audiovisuel événementiel',
      quote:
        "Simplement parce que je ne l'ai pas encore vu recommandé, et que vous n'avez pas trop de contraintes complexes : https://zipcaptions.app/.",
      initials: 'VE',
      sourceUrl: '/fr/testimonial',
      sourceLabel: 'Voir les retours communautaires',
    },
  },
};

export function getTestimonials(locale: 'en' | 'fr', ids: TestimonialId[]): TestimonialItem[] {
  const dict = testimonialsData[locale];
  return ids.map((id) => dict[id]).filter(Boolean);
}
