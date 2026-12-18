// The clock alphabet is positional: 0 = O, 1 = A, …, 9 = I.
// Rather than storing complete sentences, each grammar pattern has a word bank
// for each sentence position. The current time selects the initial for each slot.
const animalWords = [
  { singular: 'Alpaca', plural: 'Alpacas', emoji: '🦙' },
  { singular: 'Ant', plural: 'Ants', emoji: '🐜' },
  { singular: 'Bear', plural: 'Bears', emoji: '🐻' },
  { singular: 'Bat', plural: 'Bats', emoji: '🦇' },
  { singular: 'Bee', plural: 'Bees', emoji: '🐝' },
  { singular: 'Bird', plural: 'Birds', emoji: '🐦' },
  { singular: 'Butterfly', plural: 'Butterflies', emoji: '🦋' },
  { singular: 'Camel', plural: 'Camels', emoji: '🐪' },
  { singular: 'Cat', plural: 'Cats', emoji: '🐈' },
  { singular: 'Chicken', plural: 'Chickens', emoji: '🐔' },
  { singular: 'Cow', plural: 'Cows', emoji: '🐄' },
  { singular: 'Crab', plural: 'Crabs', emoji: '🦀' },
  { singular: 'Crow', plural: 'Crows', emoji: '🐦‍⬛' },
  { singular: 'Deer', plural: 'Deer', emoji: '🦌' },
  { singular: 'Dolphin', plural: 'Dolphins', emoji: '🐬' },
  { singular: 'Dog', plural: 'Dogs', emoji: '🐕' },
  { singular: 'Duck', plural: 'Ducks', emoji: '🦆' },
  { singular: 'Eagle', plural: 'Eagles', emoji: '🦅' },
  { singular: 'Elephant', plural: 'Elephants', emoji: '🐘' },
  { singular: 'Emu', plural: 'Emus', emoji: '🐦' },
  { singular: 'Fish', plural: 'Fish', emoji: '🐠' },
  { singular: 'Fox', plural: 'Foxes', emoji: '🦊' },
  { singular: 'Frog', plural: 'Frogs', emoji: '🐸' },
  { singular: 'Goose', plural: 'Geese', emoji: '🪿' },
  { singular: 'Giraffe', plural: 'Giraffes', emoji: '🦒' },
  { singular: 'Goat', plural: 'Goats', emoji: '🐐' },
  { singular: 'Hamster', plural: 'Hamsters', emoji: '🐹' },
  { singular: 'Hedgehog', plural: 'Hedgehogs', emoji: '🦔' },
  { singular: 'Horse', plural: 'Horses', emoji: '🐴' },
  { singular: 'Iguana', plural: 'Iguanas', emoji: '🦎' },
  { singular: 'Insect', plural: 'Insects', emoji: '🐞' },
  { singular: 'Octopus', plural: 'Octopuses', emoji: '🐙' },
  { singular: 'Otter', plural: 'Otters', emoji: '🦦' },
  { singular: 'Owl', plural: 'Owls', emoji: '🦉' },
];

const word = (text) => ({ text });
const words = (list) => list.map(word);
const pluralAnimals = animalWords.map((animal) => ({ text: animal.plural, animal: animal.singular, emoji: animal.emoji }));
const singularAnimals = animalWords.map((animal) => ({ text: animal.singular, animal: animal.singular, emoji: animal.emoji }));
const positiveAdjectives = words([
  'Amazing', 'Adorable', 'Awesome', 'Accepted', 'Beloved', 'Beautiful', 'Brave', 'Bright',
  'Cherished', 'Caring', 'Compassionate', 'Dear', 'Deserving', 'Exceptional', 'Endearing',
  'Free', 'Friendly', 'Gentle', 'Glorious', 'Good', 'Happy', 'Honored', 'Hopeful', 'Important',
  'Incredible', 'Irreplaceable', 'Outstanding', 'Openhearted',
]);
const caringNouns = words([
  'Affection', 'Appreciation', 'Care', 'Compassion', 'Dignity', 'Empathy', 'Friendship',
  'Freedom', 'Gentleness', 'Goodness', 'Hope', 'Honor', 'Inclusion', 'Individuality',
  'Kindness', 'Love', 'Openness', 'Respect', 'Shelter',
]);

const phrasePatterns = [
  {
    slots: [words(['All']), pluralAnimals, words(['Are']), positiveAdjectives],
    punctuation: '.',
  },
  {
    slots: [words(['All']), pluralAnimals, words(['Can']), words(['Adapt', 'Bloom', 'Care', 'Dream', 'Explore', 'Flourish', 'Grow', 'Heal', 'Imagine', 'Outshine'])],
    punctuation: '.',
  },
  {
    slots: [words(['All']), pluralAnimals, words(['Deserve']), caringNouns],
    punctuation: '.',
  },
  {
    slots: [words(['All']), pluralAnimals, words(['Have']), words(['Agency', 'Belonging', 'Care', 'Dignity', 'Empathy', 'Freedom', 'Goodness', 'Homes', 'Individuality', 'Options'])],
    punctuation: '.',
  },
  {
    slots: [words(['Be']), positiveAdjectives, words(['And']), positiveAdjectives],
    punctuation: '.',
  },
  {
    slots: [words(['Be']), positiveAdjectives, words(['Around']), pluralAnimals],
    punctuation: '.',
  },
  {
    slots: [words(['Bring']), caringNouns, words(['And']), caringNouns],
    punctuation: '.',
  },
  {
    slots: [words(['Care']), words(['About', 'For']), words(['All']), words(['Animals'])],
    punctuation: '.',
  },
  {
    slots: [words(['Do']), words(['Good']), words(['Help']), words(['Animals'])],
    punctuation: '!',
  },
  {
    slots: [words(['Give']), words(['Animals']), words(['Our']), words(['Care'])],
    punctuation: '.',
  },
  {
    slots: [words(['Help']), words(['Every']), singularAnimals, words(['Grow'])],
    punctuation: '.',
  },
  {
    slots: [words(['Include']), words(['All']), words(['Animals']), words(['Always'])],
    punctuation: '.',
  },
  {
    slots: [words(['Offer']), words(['Every']), singularAnimals, words(['Care'])],
    punctuation: '.',
  },
];

const frenchAnimals = {
  Alpaca: ['alpaga', 'alpagas', false], Ant: ['fourmi', 'fourmis', true], Bear: ['ours', 'ours', false],
  Bat: ['chauve-souris', 'chauves-souris', true], Bee: ['abeille', 'abeilles', true], Bird: ['oiseau', 'oiseaux', false],
  Butterfly: ['papillon', 'papillons', false], Camel: ['chameau', 'chameaux', false], Cat: ['chat', 'chats', false],
  Chicken: ['poulet', 'poulets', false], Cow: ['vache', 'vaches', true], Crab: ['crabe', 'crabes', false],
  Crow: ['corbeau', 'corbeaux', false], Deer: ['cerf', 'cerfs', false], Dolphin: ['dauphin', 'dauphins', false],
  Dog: ['chien', 'chiens', false], Duck: ['canard', 'canards', false], Eagle: ['aigle', 'aigles', false],
  Elephant: ['éléphant', 'éléphants', false], Emu: ['émeu', 'émeus', false], Fish: ['poisson', 'poissons', false],
  Fox: ['renard', 'renards', false], Frog: ['grenouille', 'grenouilles', true], Goose: ['oie', 'oies', true],
  Giraffe: ['girafe', 'girafes', true], Goat: ['chèvre', 'chèvres', true], Hamster: ['hamster', 'hamsters', false],
  Hedgehog: ['hérisson', 'hérissons', false], Horse: ['cheval', 'chevaux', false], Iguana: ['iguane', 'iguanes', false],
  Insect: ['insecte', 'insectes', false], Octopus: ['pieuvre', 'pieuvres', true], Otter: ['loutre', 'loutres', true],
  Owl: ['hibou', 'hiboux', false],
};
const frenchAdjectives = {
  Amazing: ['extraordinaires', 'extraordinaires'], Adorable: ['adorables', 'adorables'], Awesome: ['formidables', 'formidables'],
  Accepted: ['acceptés', 'acceptées'], Beloved: ['aimés', 'aimées'], Beautiful: ['magnifiques', 'magnifiques'],
  Brave: ['courageux', 'courageuses'], Bright: ['lumineux', 'lumineuses'], Cherished: ['chéris', 'chéries'],
  Caring: ['attentionnés', 'attentionnées'], Compassionate: ['compatissants', 'compatissantes'], Dear: ['chers', 'chères'],
  Deserving: ['méritants', 'méritantes'], Exceptional: ['exceptionnels', 'exceptionnelles'], Endearing: ['attachants', 'attachantes'],
  Free: ['libres', 'libres'], Friendly: ['amicaux', 'amicales'], Gentle: ['doux', 'douces'], Glorious: ['magnifiques', 'magnifiques'],
  Good: ['bons', 'bonnes'], Happy: ['heureux', 'heureuses'], Honored: ['honorés', 'honorées'], Hopeful: ['pleins d’espoir', 'pleines d’espoir'],
  Important: ['importants', 'importantes'], Incredible: ['incroyables', 'incroyables'], Irreplaceable: ['irremplaçables', 'irremplaçables'],
  Outstanding: ['remarquables', 'remarquables'], Openhearted: ['généreux', 'généreuses'],
};
const frenchNouns = {
  Affection: 'de l’affection', Appreciation: 'de la reconnaissance', Care: 'des soins', Compassion: 'de la compassion',
  Dignity: 'de la dignité', Empathy: 'de l’empathie', Friendship: 'de l’amitié', Freedom: 'de la liberté',
  Gentleness: 'de la douceur', Goodness: 'de la bonté', Hope: 'de l’espoir', Honor: 'de l’honneur',
  Inclusion: 'de l’inclusion', Individuality: 'de l’individualité', Kindness: 'de la bienveillance',
  Love: 'de l’amour', Openness: 'de l’ouverture', Respect: 'du respect', Shelter: 'un refuge',
};
const frenchHaveNouns = {
  Agency: 'la liberté d’agir', Belonging: 'leur place parmi nous', Care: 'besoin de soins', Dignity: 'de la dignité',
  Empathy: 'de l’empathie', Freedom: 'la liberté', Goodness: 'de la bonté', Homes: 'un foyer',
  Individuality: 'une individualité propre', Options: 'des choix',
};
const frenchVerbs = {
  Adapt: 's’adapter', Bloom: 's’épanouir', Care: 'prendre soin les uns des autres', Dream: 'rêver',
  Explore: 'explorer', Flourish: 's’épanouir', Grow: 'grandir', Heal: 'guérir', Imagine: 'imaginer', Outshine: 'rayonner',
};

function animalInFrench(animal, plural = false) {
  const translation = frenchAnimals[animal];
  return translation ? translation[plural ? 1 : 0] : 'animal';
}

function translatePhraseToFrench(patternIndex, selectedWords, punctuation) {
  const animalWord = selectedWords.find((item) => item.animal);
  const animal = animalWord?.animal;
  const animals = animal ? animalInFrench(animal, true) : 'animaux';
  const adjective = (text, feminine = false) => frenchAdjectives[text]?.[feminine ? 1 : 0] || text.toLowerCase();
  const noun = (text) => frenchNouns[text] || text.toLowerCase();
  const text = selectedWords.map((item) => item.text);

  const phrases = [
    () => `Les ${animals} sont ${adjective(text[3], frenchAnimals[animal]?.[2])}`,
    () => `Les ${animals} peuvent ${frenchVerbs[text[3]] || 'vivre'}`,
    () => `Les ${animals} méritent ${noun(text[3])}`,
    () => `Les ${animals} ont ${frenchHaveNouns[text[3]] || noun(text[3])}`,
    () => `Soyons ${adjective(text[1])} et ${adjective(text[3])}`,
    () => `Restons ${adjective(text[1])} auprès des ${animals}`,
    () => `Cultivons ${noun(text[1])} et ${noun(text[3])}`,
    () => 'Prenons soin de tous les animaux',
    () => 'Faisons le bien et aidons les animaux',
    () => 'Offrons aux animaux toute notre bienveillance',
    () => `Aidons chaque ${animalInFrench(animal)} à grandir`,
    () => 'Incluons toujours tous les animaux',
    () => `Offrons nos soins à chaque ${animalInFrench(animal)}`,
  ];

  return `${phrases[patternIndex]?.() || 'Chaque animal mérite notre bienveillance'}${punctuation}`;
}

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function generatePhrase(code) {
  const candidates = phrasePatterns.map((pattern, patternIndex) => {
    const matchingSlots = pattern.slots.map((bank, index) => bank.filter((item) => item.text[0].toUpperCase() === code[index]));
    const matchCount = matchingSlots.filter((slot) => slot.length > 0).length;
    return { ...pattern, patternIndex, matchingSlots, matchCount };
  });
  const bestMatchCount = Math.max(...candidates.map((pattern) => pattern.matchCount));
  const bestPatterns = candidates.filter((pattern) => pattern.matchCount === bestMatchCount);
  const pattern = randomItem(bestPatterns);
  const selectedWords = pattern.slots.map((bank, index) => randomItem(pattern.matchingSlots[index].length
    ? pattern.matchingSlots[index]
    : bank));
  const animal = selectedWords.find((item) => item.animal);
  const phrase = selectedWords.map((item) => item.text).join(' ') + pattern.punctuation;
  const frenchPhrase = translatePhraseToFrench(pattern.patternIndex, selectedWords, pattern.punctuation);

  return {
    phrase,
    frenchPhrase,
    animal: animal?.animal || 'Kindness',
    emoji: animal?.emoji || '💚',
    note: animal ? `A little kindness for ${animal.animal.toLowerCase()} and every creature.` : 'A little kindness can make a world of difference.',
  };
}

const elements = {
  clock: document.querySelector('#clock'),
  timezone: document.querySelector('#timezone'),
  code: document.querySelector('#code'),
  badge: document.querySelector('#animal-badge'),
  phrase: document.querySelector('#phrase'),
  originalPhrase: document.querySelector('#original-phrase'),
  note: document.querySelector('#phrase-note'),
  kicker: document.querySelector('#phrase-kicker'),
  suggestion: document.querySelector('#suggestion-card'),
  missingCode: document.querySelector('#missing-code'),
  dialog: document.querySelector('#suggest-dialog'),
  dialogCode: document.querySelector('#dialog-code'),
  form: document.querySelector('#suggest-form'),
  phraseInput: document.querySelector('#phrase-input'),
  emailInput: document.querySelector('#email-input'),
  website: document.querySelector('#website'),
  formError: document.querySelector('#form-error'),
  mailto: document.querySelector('#mailto-link'),
  toast: document.querySelector('#toast'),
};

let currentCode = '';
let lastMinute = '';
const savedLanguage = localStorage.getItem('kind-time-language');
const hostname = window.location.hostname.toLowerCase();
const isFrenchDomain = hostname === 'minutedouce.org' || hostname === 'www.minutedouce.org';
const isEnglishDomain = hostname === 'kindtime.love' || hostname.endsWith('.kindtime.love');
const browserLanguage = (navigator.languages?.length ? navigator.languages : [navigator.language])
  .map((locale) => locale?.slice(0, 2).toLowerCase())
  .find((locale) => locale === 'fr' || locale === 'en');
let language = savedLanguage === 'fr' || savedLanguage === 'en'
  ? savedLanguage
  : (browserLanguage || (isFrenchDomain ? 'fr' : isEnglishDomain ? 'en' : 'en'));

const translations = {
  en: {
    'meta[name="description"]': 'A little kindness, written in the time. Find a lovely animal phrase for this minute.',
    title: 'Kind Time — a little love, every minute',
    '#brand-link': 'Kind Time home', '#time-card': 'Current local time', '#dialog-close': 'Close',
    '.brand': '✳ kind time', '.top-note-label': 'A small bright spot in your day',
    '.eyebrow:not(.dialog-eyebrow)': '✦ THIS MINUTE, MADE KINDER',
    '#page-title': 'Time for a little<br><span>animal love.</span>',
    '.intro': 'Every minute has a code. Sometimes it spells out a reminder that every animal deserves kindness.',
    '#phrase-kicker': 'A KIND THOUGHT FOR THIS MINUTE',
    '#phrase': 'A little kindness looks good on everyone.',
    '#phrase-note': 'The clock is full of lovely possibilities.',
    '#phrase-note': 'The clock is full of lovely possibilities.',
    '#local-time-label': ' YOUR LOCAL TIME', '.format-label': '24-HOUR CLOCK',
    '#code-label': "TODAY'S LETTER CODE", '#kindness-tagline': 'More kindness, one minute at a time',
    '#copy-label': 'Share this display', '#share-dialog-eyebrow': 'SHARE A LITTLE KINDNESS',
    '#share-dialog-title': 'Your share is ready',
    '#share-dialog-intro': 'Download the image, then choose a network. The image alt text, link, and suggested post text are ready to copy.',
    '#share-alt-label': 'Image alt text', '#share-link-label': 'Link', '#share-text-label': 'Post text',
    '#download-share-image': 'Download image', '#native-share-image': 'Share image…', '#copy-share-details': 'Copy text & link',
    '#share-note': 'Instagram and Mastodon don’t support prefilled posts on the web. Download the image and copy your text to share there.',
    '#suggest-title': 'Got a kind idea for',
    '.suggestion-content p': 'Help us make the dictionary a little more lovely. Share an animal phrase for this code.',
    '#suggest-label': 'Suggest a phrase', '.explainer p': 'We turn each digit on the 24-hour clock into a letter: <strong>1 = A, 2 = B … 9 = I</strong> (and <strong>0 = O</strong>). So <strong>13:12</strong> becomes <strong>ACAB</strong> — All Cats Are Beautiful.',
    '.support-copy .eyebrow': 'KEEP KIND PROJECTS GROWING', '#support-title': 'Support my work',
    '.support-copy > p:last-child': 'If this little project made your day brighter, you can help me keep building independent projects for a kinder world.',
    '.support-recurring strong': 'Support regularly', '.support-recurring small': 'Recurring support with Liberapay',
    '.support-once strong': 'Make a one-time contribution', '.support-once small': 'Leave a tip with Ko-fi',
    '.support-note': 'These contributions support my independent work; they are not charitable donations and aren’t tax-deductible.',
    '#resource-link': 'Explore <a href="https://antispecis.me" target="_blank" rel="noopener noreferrer" data-goatcounter-click="antispecis-resource">antispecis.me</a>, a French-language website with resources to learn, read, study, and train on antispeciesism and related topics.',
    '#analytics-note': 'Analytics notice: This site uses self-hosted GoatCounter to count visits and selected interactions (language changes, preparing a share, opening the suggestion form, and clicks to antispecis.me). Share text, form text, and email addresses are not sent to analytics.',
    '.footer > span:first-child': 'Made with care for every kind of creature.',
    '.footer-right': 'A tiny project for a kinder world ♡',
    '.font-credit': 'We use inclusive, accessible typefaces like <a href="https://luciole-vision.com/en/index.html" target="_blank" rel="noopener noreferrer">Luciole</a> out of kindness and respect for everyone. Created by Laurent Bourcellier &amp; Jonathan Perez.',
    '.dialog-eyebrow': 'HELP GROW THE KINDNESS', '#dialog-title': 'A phrase for',
    '.dialog-intro': 'Suggest a short, kind animal phrase that matches these initials. Your email app will open with a ready-to-send note.',
    'label[for="phrase-input"]': 'Your phrase', 'label[for="email-input"]': 'Your email (optional)',
    'label[for="website"]': 'Leave this field empty', '#cancel-button': 'Not now',
    '#prepare-label': 'Prepare email', '#mailto-label': 'Open your email app to send',
    '.privacy-note': 'This only opens your email app; nothing is sent automatically.',
  },
  fr: {
    'meta[name="description"]': 'Une petite dose de douceur au fil des heures. Découvrez une jolie phrase sur les animaux pour cette minute.',
    title: 'Heure tendre — un peu d’amour, chaque minute',
    '#brand-link': 'Accueil Heure tendre', '#time-card': 'Heure locale actuelle', '#dialog-close': 'Fermer',
    '.brand': '✳ heure tendre', '.top-note-label': 'Une petite éclaircie dans votre journée',
    '.eyebrow:not(.dialog-eyebrow)': '✦ UNE MINUTE PLUS DOUCE',
    '#page-title': 'Il est temps de<br><span>penser aux animaux.</span>',
    '.intro': 'Chaque minute a son code. Il nous rappelle parfois que chaque animal mérite notre bienveillance.',
    '#phrase-kicker': 'UNE PENSÉE BIENVEILLANTE POUR CETTE MINUTE',
    '#phrase': 'Un peu de douceur fait du bien à tout le monde.',
    '#phrase-note': 'Chaque minute ouvre de belles possibilités.',
    '#phrase-note': 'Chaque minute ouvre de belles possibilités.',
    '#local-time-label': ' VOTRE HEURE LOCALE', '.format-label': 'FORMAT 24 HEURES',
    '#code-label': 'LE CODE LETTRES DE LA MINUTE', '#kindness-tagline': 'Un peu plus de douceur, chaque minute',
    '#copy-label': 'Partager cette minute', '#share-dialog-eyebrow': 'PARTAGEONS UN PEU DE DOUCEUR',
    '#share-dialog-title': 'Votre partage est prêt',
    '#share-dialog-intro': 'Téléchargez l’image, puis choisissez un réseau. Le texte alternatif, le lien et le texte de publication sont prêts à copier.',
    '#share-alt-label': 'Texte alternatif de l’image', '#share-link-label': 'Lien', '#share-text-label': 'Texte de publication',
    '#download-share-image': 'Télécharger l’image', '#native-share-image': 'Partager l’image…', '#copy-share-details': 'Copier le texte et le lien',
    '#share-note': 'Instagram et Mastodon ne permettent pas de préremplir une publication sur le Web. Téléchargez l’image et copiez votre texte pour la partager.',
    '#suggest-title': 'Une idée bienveillante pour',
    '.suggestion-content p': 'Aidez-nous à enrichir notre répertoire. Proposez une phrase animalière pour ce code.',
    '#suggest-label': 'Proposer une phrase', '.explainer p': 'Chaque chiffre de l’horloge sur 24 heures devient une lettre : <strong>1 = A, 2 = B … 9 = I</strong> (et <strong>0 = O</strong>). Ainsi, <strong>13:12</strong> devient <strong>ACAB</strong> — « All Cats Are Beautiful » (Tous les chats sont magnifiques). La construction des phrases en français ne suit pas strictement ce principe : il fonctionne uniquement en anglais.',
    '.support-copy .eyebrow': 'FAITES GRANDIR LES PROJETS BIENVEILLANTS', '#support-title': 'Soutenir mon travail',
    '.support-copy > p:last-child': 'Si ce petit projet a égayé votre journée, vous pouvez m’aider à créer d’autres projets indépendants pour un monde plus doux.',
    '.support-recurring strong': 'Soutenir régulièrement', '.support-recurring small': 'Soutien récurrent avec Liberapay',
    '.support-once strong': 'Faire un don ponctuel', '.support-once small': 'Offrir un pourboire avec Ko-fi',
    '.support-note': 'Ces contributions soutiennent mon travail indépendant ; ce ne sont pas des dons à une œuvre caritative et elles ne sont pas déductibles des impôts.',
    '#resource-link': 'Découvrez <a href="https://antispecis.me" target="_blank" rel="noopener noreferrer" data-goatcounter-click="antispecis-resource">antispecis.me</a>, un site francophone proposant des ressources pour se former, s’informer, apprendre, lire et approfondir l’antispécisme et les sujets associés.',
    '#analytics-note': 'Information sur les statistiques : ce site utilise GoatCounter, auto-hébergé, pour compter les visites et certaines interactions (changement de langue, préparation d’un partage, ouverture du formulaire de suggestion et clic vers antispecis.me). Les textes partagés, le texte saisi et les adresses e-mail ne sont pas transmis aux statistiques.',
    '.footer > span:first-child': 'Créé avec soin pour tous les êtres vivants.',
    '.footer-right': 'Un petit projet pour un monde plus doux ♡',
    '.font-credit': 'Par bienveillance et respect pour toutes et tous, nous choisissons des polices inclusives et accessibles comme <a href="https://luciole-vision.com/fr/index.html" target="_blank" rel="noopener noreferrer">Luciole</a>, créée par Laurent Bourcellier et Jonathan Perez.',
    '.dialog-eyebrow': 'FAISONS GRANDIR LA BIENVEILLANCE', '#dialog-title': 'Une phrase pour',
    '.dialog-intro': 'Proposez une courte phrase bienveillante sur les animaux, correspondant à ces initiales. Votre messagerie s’ouvrira avec un courriel prêt à envoyer.',
    'label[for="phrase-input"]': 'Votre phrase', 'label[for="email-input"]': 'Votre adresse e-mail (facultatif)',
    'label[for="website"]': 'Laissez ce champ vide', '#cancel-button': 'Plus tard',
    '#prepare-label': 'Préparer le courriel', '#mailto-label': 'Ouvrir votre messagerie pour envoyer',
    '.privacy-note': 'Votre messagerie s’ouvre ; aucun message n’est envoyé automatiquement.',
  },
};

function applyLanguage() {
  const messages = translations[language];
  document.documentElement.lang = language;
  document.querySelector('#language-label').textContent = language === 'fr' ? 'English' : 'Français';
  document.querySelector('#language-flag').textContent = language === 'fr' ? '🇬🇧' : '🇫🇷';
  document.querySelector('#language-button').setAttribute('aria-label', language === 'fr' ? 'Changer de langue : English' : 'Switch language: Français');
  for (const [selector, text] of Object.entries(messages)) {
    const element = document.querySelector(selector);
    if (!element) continue;
    if (selector === 'title') document.title = text;
    else if (selector === 'meta[name="description"]') element.content = text;
    else if (selector === '#brand-link' || selector === '#dialog-close') element.setAttribute('aria-label', text);
    else if (selector === '#time-card') element.setAttribute('aria-label', text);
    else if (selector === '.font-credit' || selector === '#resource-link') element.innerHTML = text;
    else if (selector === '.brand' || selector === '#page-title' || selector === '.explainer p') {
      if (selector === '.brand') element.lastElementChild.textContent = text.replace(/^✳\s*/, '');
      else element.innerHTML = text;
    }
    else if (selector === '#suggest-title' || selector === '#dialog-title') {
      const code = element.querySelector('span');
      element.textContent = text + ' ';
      if (code) element.append(code);
    } else element.textContent = text;
  }
  document.querySelector('#phrase-input').placeholder = language === 'fr' ? 'ex. Tous les lapins sont formidables' : 'e.g. All Rabbits Are Brilliant';
  document.querySelector('#email-input').placeholder = language === 'fr' ? 'vous@exemple.fr' : 'you@example.com';
  document.querySelector('#share-button').setAttribute('aria-label', language === 'fr' ? 'Partager cette minute' : 'Share this display');
  document.querySelector('#share-dialog-close').setAttribute('aria-label', language === 'fr' ? 'Fermer' : 'Close');
  document.querySelector('#share-instagram').setAttribute('aria-label', language === 'fr' ? 'Ouvrir Instagram' : 'Open Instagram');
  document.querySelector('#share-twitter').setAttribute('aria-label', language === 'fr' ? 'Partager sur Twitter / X' : 'Share on Twitter / X');
  document.querySelector('#share-bluesky').setAttribute('aria-label', language === 'fr' ? 'Partager sur Bluesky' : 'Share on Bluesky');
  document.querySelector('#share-mastodon').setAttribute('aria-label', language === 'fr' ? 'Partager sur Mastodon' : 'Share on Mastodon');
  if (lastMinute) renderTime(true);
}

document.querySelector('#language-button').addEventListener('click', () => {
  language = language === 'en' ? 'fr' : 'en';
  localStorage.setItem('kind-time-language', language);
  window.goatcounter?.count?.({ path: `event/language-${language}`, title: `Language changed to ${language}`, event: true });
  applyLanguage();
});
let suggestionOpenedAt = 0;
let toastTimer;
const timezoneName = new Intl.DateTimeFormat(undefined, { timeZoneName: 'short' }).formatToParts(new Date()).find((part) => part.type === 'timeZoneName')?.value || 'LOCAL';
elements.timezone.textContent = timezoneName.toUpperCase();

function getLocalTime(date) {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const code = `${hours}${minutes}`.split('').map((digit) => digit === '0' ? 'O' : String.fromCharCode(64 + Number(digit))).join('');
  return { display: `${hours}:${minutes}`, code };
}

function renderTime(force = false) {
  const now = new Date();
  const { display, code } = getLocalTime(now);
  elements.clock.textContent = display;
  elements.clock.dateTime = now.toISOString();
  elements.code.textContent = code;
  currentCode = code;
  if (display === lastMinute && !force) return;
  lastMinute = display;

  const entry = generatePhrase(code);
  if (entry) {
    elements.badge.textContent = entry.emoji;
    elements.badge.setAttribute('aria-label', language === 'fr' ? `Animal : ${entry.animal}` : entry.animal);
    elements.phrase.textContent = language === 'fr' ? entry.frenchPhrase : entry.phrase;
    elements.originalPhrase.textContent = entry.phrase;
    elements.originalPhrase.hidden = language !== 'fr';
    elements.note.textContent = language === 'fr'
      ? `Un peu de douceur pour les ${animalInFrench(entry.animal, true)} et tous les animaux.`
      : entry.note;
    elements.kicker.textContent = language === 'fr'
      ? `UNE PENSÉE BIENVEILLANTE POUR CETTE MINUTE · ${animalInFrench(entry.animal, true).toUpperCase()}`
      : `A KIND THOUGHT FOR THIS MINUTE · ${entry.animal.toUpperCase()}`;
    elements.suggestion.hidden = true;
  } else {
    elements.badge.textContent = '💚';
    elements.badge.setAttribute('aria-label', language === 'fr' ? 'Une pensée bienveillante' : 'A kind thought');
    elements.phrase.textContent = language === 'fr' ? 'Chaque être vivant mérite notre bienveillance.' : 'Every creature deserves kindness.';
    elements.originalPhrase.textContent = '';
    elements.originalPhrase.hidden = true;
    elements.note.textContent = language === 'fr' ? 'Aidez-nous à trouver une phrase pour cette heure.' : 'Help us find a phrase for this time.';
    elements.kicker.textContent = language === 'fr' ? 'UNE PENSÉE BIENVEILLANTE POUR CETTE MINUTE' : 'A KIND THOUGHT FOR THIS MINUTE';
    elements.suggestion.hidden = false;
  }
  elements.missingCode.textContent = code;
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elements.toast.classList.remove('visible'), 2400);
}

const shareDialog = document.querySelector('#share-dialog');
const sharePreview = document.querySelector('#share-preview');
let shareImageBlob;
let shareImageName = 'kind-time.png';

function makeShareImage() {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1080;
  const context = canvas.getContext('2d');
  const phrase = elements.phrase.textContent.trim();
  const time = elements.clock.textContent;
  const code = elements.code.textContent;
  const emoji = elements.badge.textContent;
  const title = language === 'fr' ? 'UNE MINUTE PLUS DOUCE' : 'A KIND THOUGHT FOR THIS MINUTE';

  const gradient = context.createLinearGradient(0, 0, 1200, 630);
  gradient.addColorStop(0, '#f3f5e9');
  gradient.addColorStop(0.55, '#eaf0df');
  gradient.addColorStop(1, '#f7f7ee');
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = '#dce4d1';
  context.lineWidth = 3;
  context.strokeRect(24, 24, 1032, 1032);

  context.textAlign = 'left';
  context.fillStyle = '#778d5d';
  context.font = '700 22px Luciole, sans-serif';
  context.fillText(`✳ ${language === 'fr' ? 'heure tendre' : 'kind time'}`, 76, 104);
  context.textAlign = 'right';
  context.fillStyle = '#879173';
  context.font = '700 17px Luciole, sans-serif';
  context.fillText(title, 1004, 104);
  context.textAlign = 'center';
  context.font = '72px sans-serif';
  context.fillText(emoji, 540, 385);

  context.fillStyle = '#2d4736';
  context.font = '700 72px Luciole, sans-serif';
  const words = phrase.split(/\s+/);
  const lines = [];
  let line = '';
  for (const nextWord of words) {
    const candidate = line ? `${line} ${nextWord}` : nextWord;
    if (context.measureText(candidate).width > 920 && line) {
      lines.push(line);
      line = nextWord;
    } else line = candidate;
  }
  if (line) lines.push(line);
  const lineHeight = 84;
  const firstLineY = 635 - ((lines.length - 1) * lineHeight) / 2;
  lines.slice(0, 3).forEach((text, index) => context.fillText(text, 540, firstLineY + index * lineHeight, 900));

  context.fillStyle = '#788268';
  context.font = '700 24px Luciole, sans-serif';
  context.fillText(`${time}  ·  ${code}`, 540, 825);
  context.textAlign = 'center';
  context.fillStyle = '#929488';
  context.font = '20px Luciole, sans-serif';
  context.fillText(language === 'fr' ? 'minutedouce.org' : 'kindtime.love', 540, 890);

  return new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('Image could not be generated')), 'image/png'));
}

function getShareUrl() {
  const url = new URL(window.location.href);
  url.hash = '';
  url.search = '';
  return url.href;
}

function setSocialShareLinks(text, url) {
  const post = `${text}\n${url}`;
  document.querySelector('#share-twitter').href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
  document.querySelector('#share-bluesky').href = `https://bsky.app/intent/compose?text=${encodeURIComponent(post)}`;
  document.querySelector('#share-mastodon').href = `https://mastodon.social/share?text=${encodeURIComponent(post)}`;
}

document.querySelector('#share-button').addEventListener('click', async () => {
  window.goatcounter?.count?.({ path: 'event/share-display', title: 'Prepared display for sharing', event: true });
  const shareUrl = getShareUrl();
  const phrase = elements.phrase.textContent.trim();
  const time = elements.clock.textContent;
  const code = elements.code.textContent;
  const shareText = language === 'fr'
    ? `${phrase} — ${time} (${code}). Un peu de douceur, chaque minute. #HeureTendre`
    : `${phrase} — ${time} (${code}). A little kindness, every minute. #KindTime`;
  const altText = language === 'fr'
    ? `Image Heure tendre : ${phrase} Illustration vert sauge avec ${elements.badge.textContent}, l’heure ${time} et le code ${code}.`
    : `Kind Time image: ${phrase} Sage-green design with ${elements.badge.textContent}, the time ${time}, and code ${code}.`;

  try {
    await document.fonts.ready;
    shareImageBlob = await makeShareImage();
    shareImageName = `${language === 'fr' ? 'heure-tendre' : 'kind-time'}-${time.replace(':', '')}.png`;
    if (sharePreview.dataset.url) URL.revokeObjectURL(sharePreview.dataset.url);
    const imageUrl = URL.createObjectURL(shareImageBlob);
    sharePreview.src = imageUrl;
    sharePreview.dataset.url = imageUrl;
    sharePreview.alt = altText;
    document.querySelector('#share-alt-text').value = altText;
    document.querySelector('#share-url').value = shareUrl;
    document.querySelector('#share-post-text').value = shareText;
    setSocialShareLinks(shareText, shareUrl);
    const nativeShare = document.querySelector('#native-share-image');
    nativeShare.hidden = !(navigator.canShare && navigator.canShare({ files: [new File([shareImageBlob], shareImageName, { type: 'image/png' })] }));
    shareDialog.showModal();
  } catch {
    showToast(language === 'fr' ? 'Impossible de créer l’image. Réessayez.' : 'Could not create the image. Please try again.');
  }
});

document.querySelector('#download-share-image').addEventListener('click', () => {
  if (!shareImageBlob) return;
  const link = document.createElement('a');
  link.href = URL.createObjectURL(shareImageBlob);
  link.download = shareImageName;
  link.click();
  URL.revokeObjectURL(link.href);
  showToast(language === 'fr' ? 'Image téléchargée ✦' : 'Image downloaded ✦');
});

document.querySelector('#copy-share-details').addEventListener('click', async () => {
  const details = `${document.querySelector('#share-post-text').value}\n${document.querySelector('#share-url').value}\n\n${language === 'fr' ? 'Texte alternatif de l’image :' : 'Image alt text:'} ${document.querySelector('#share-alt-text').value}`;
  try {
    await navigator.clipboard.writeText(details);
    showToast(language === 'fr' ? 'Texte, lien et description copiés ✦' : 'Text, link, and alt text copied ✦');
  } catch {
    document.querySelector('#share-post-text').focus();
    document.querySelector('#share-post-text').select();
    showToast(language === 'fr' ? 'Copiez le texte sélectionné' : 'Copy the selected text');
  }
});

document.querySelector('#native-share-image').addEventListener('click', async () => {
  if (!shareImageBlob) return;
  const file = new File([shareImageBlob], shareImageName, { type: 'image/png' });
  try {
    await navigator.share({ files: [file], title: language === 'fr' ? 'Heure tendre' : 'Kind Time', text: document.querySelector('#share-post-text').value, url: document.querySelector('#share-url').value });
  } catch (error) {
    if (error.name !== 'AbortError') showToast(language === 'fr' ? 'Le partage a échoué' : 'Sharing failed');
  }
});

document.querySelector('#share-dialog-close').addEventListener('click', () => shareDialog.close());
shareDialog.addEventListener('click', (event) => {
  if (event.target === shareDialog) shareDialog.close();
});

function openSuggestionDialog() {
  elements.dialogCode.textContent = currentCode;
  elements.formError.textContent = '';
  elements.mailto.hidden = true;
  suggestionOpenedAt = Date.now();
  elements.dialog.showModal();
  elements.phraseInput.focus();
}

document.querySelector('#suggest-button').addEventListener('click', () => {
  window.goatcounter?.count?.({ path: 'event/suggest-phrase', title: 'Opened phrase suggestion', event: true });
  openSuggestionDialog();
});
document.querySelector('#dialog-close').addEventListener('click', () => elements.dialog.close());
document.querySelector('#cancel-button').addEventListener('click', () => elements.dialog.close());
elements.dialog.addEventListener('click', (event) => {
  if (event.target === elements.dialog) elements.dialog.close();
});
elements.dialog.addEventListener('close', () => {
  elements.form.reset();
  elements.mailto.hidden = true;
});

elements.form.addEventListener('submit', (event) => {
  event.preventDefault();
  elements.formError.textContent = '';
  const phrase = elements.phraseInput.value.trim().replace(/\s+/g, ' ');
  const email = elements.emailInput.value.trim();
  const code = elements.dialogCode.textContent;

  // A client-side honeypot and minimum fill time deter simple form bots. Since this is
  // mailto-only, the site has no public mail-sending endpoint for bots to abuse.
  if (elements.website.value || Date.now() - suggestionOpenedAt < 1500) {
    elements.formError.textContent = language === 'fr' ? 'Impossible de préparer cette proposition. Veuillez réessayer.' : 'We could not prepare that suggestion. Please try again.';
    return;
  }
  const lastSent = Number(localStorage.getItem('kind-time-suggestion-at') || 0);
  if (Date.now() - lastSent < 60000) {
    elements.formError.textContent = language === 'fr' ? 'Veuillez patienter une minute avant de préparer une autre proposition.' : 'Please wait a minute before preparing another suggestion.';
    return;
  }
  if (phrase.length < 8 || phrase.length > 100) {
    elements.formError.textContent = language === 'fr' ? 'Saisissez une phrase de 8 à 100 caractères.' : 'Please enter a phrase between 8 and 100 characters.';
    return;
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    elements.formError.textContent = language === 'fr' ? 'Saisissez une adresse e-mail valide ou laissez le champ vide.' : 'Please enter a valid email address, or leave it blank.';
    return;
  }
  const initials = phrase.split(/\s+/).map((part) => part.replace(/^[^a-z0-9]+|[^a-z0-9]+$/gi, '')[0] || '').join('').toUpperCase();
  if (initials !== code) {
    elements.formError.textContent = language === 'fr'
      ? `Les premières lettres doivent former ${code}. (Dans notre code, 0 correspond à O.)`
      : `The first letters should spell ${code}. (0 is O in our clock code.)`;
    return;
  }

  const subject = language === 'fr' ? `Suggestion de phrase Heure tendre : ${code}` : `Kind Time phrase suggestion: ${code}`;
  const body = language === 'fr'
    ? `Bonjour !\n\nJe souhaite proposer cette phrase pour ${code} :\n\n${phrase}\n\n${email ? `Vous pouvez me répondre à cette adresse : ${email}\n\n` : ''}Envoyé depuis Heure tendre.`
    : `Hello!\n\nI'd like to suggest this phrase for ${code}:\n\n${phrase}\n\n${email ? `You can reply to me at: ${email}\n\n` : ''}Sent from Kind Time.`;
  const href = `mailto:nagev@antispecis.me?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  localStorage.setItem('kind-time-suggestion-at', String(Date.now()));
  elements.mailto.href = href;
  elements.mailto.hidden = false;
  elements.formError.textContent = '';
  window.location.assign(href);
  showToast(language === 'fr' ? 'Votre messagerie est prête avec la proposition' : 'Your email app is ready with the suggestion');
});

applyLanguage();
renderTime();
setInterval(renderTime, 1000);
