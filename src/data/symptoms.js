// Curated symptom database (mock). The "natural language" parser is deterministic (keywords,
// negation, typo tolerance), so every usability-test session behaves the same way.

// Each symptom has `keys`: plain strings (matched anywhere, accents ignored) or RegExps run on
// the normalised text. Single-word string keys of 7+ letters also match with one typo.
// `unless` drops a match when the same clause says the opposite ("respiro bem").
// `noNegation` keeps the symptom even after "não tenho…" ("não tenho olfato" is the symptom).
export const symptoms = {
  sore_throat: {
    pt: 'Dor de garganta', en: 'Sore throat',
    keys: ['garganta', 'throat', 'faringe', 'rouquid', /\brouc[oa]\b/, 'hoarse', 'amigdal', 'tonsil'],
  },
  fever: {
    pt: 'Febre', en: 'Fever',
    keys: ['febre', 'febril', 'fever', 'temperatura', /\bquente\b/, 'feverish', 'high temperature'],
  },
  cough: {
    pt: 'Tosse', en: 'Cough',
    keys: ['tosse', 'tossir', 'cough', 'catarro', 'expetora', 'expectora', 'phlegm', 'mucus'],
  },
  runny_nose: {
    pt: 'Nariz entupido', en: 'Blocked nose',
    keys: ['nariz', 'ranho', 'espirr', 'congest', 'constipad', 'constipacao', 'pingo', 'nose', 'sneez', 'runny', 'stuffy', /\b(a|have a|got a) cold\b/],
  },
  headache: {
    pt: 'Dor de cabeça', en: 'Headache',
    keys: ['cabeca', 'cefaleia', 'headache', 'enxaqueca', 'migraine', 'head hurts', 'head is pounding'],
  },
  ear_pain: { pt: 'Dor de ouvido', en: 'Earache', keys: ['ouvido', 'orelha', /\bears?\b/, 'earache'] },
  swallowing: {
    pt: 'Dificuldade em engolir', en: 'Difficulty swallowing',
    keys: ['engolir', 'engulo', 'swallow'],
  },
  fatigue: {
    pt: 'Cansaço', en: 'Tiredness',
    keys: ['cansa', 'fadiga', 'exaust', 'sem forcas', 'sem energia', 'mal-estar', 'mal estar', 'tired', 'fatigue', 'exhaust', 'no energy'],
  },
  body_aches: {
    pt: 'Dores no corpo', en: 'Body aches',
    keys: [/dor(es)? no corpo/, 'corpo todo', 'muscul', 'body ache', 'aching', 'muscle', 'my whole body'],
  },
  chills: { pt: 'Arrepios', en: 'Chills', keys: ['arrepio', 'calafrio', 'chills', 'shiver'] },
  nausea: {
    pt: 'Náuseas ou vómitos', en: 'Nausea or vomiting',
    keys: ['enjo', 'nausea', 'vomit', 'agoni', 'gomit', 'throw up', 'threw up', 'throwing up', 'sick to my stomach'],
  },
  diarrhea: { pt: 'Diarreia', en: 'Diarrhoea', keys: ['diarreia', 'soltura', 'diarrh', 'loose stool'] },
  abdominal_pain: {
    pt: 'Dor de barriga', en: 'Abdominal pain',
    keys: ['barriga', 'abdomin', 'estomago', 'colica', 'stomach', 'tummy', 'belly', 'cramps'],
  },
  heartburn: { pt: 'Azia', en: 'Heartburn', keys: ['azia', 'refluxo', 'acidez', 'heartburn', 'reflux', 'indigestion'] },
  constipation: {
    pt: 'Prisão de ventre', en: 'Constipation',
    keys: ['prisao de ventre', 'obstipa', 'nao consigo evacuar', 'nao vou a casa de banho', 'constipation', 'constipated'],
  },
  urinary: {
    pt: 'Ardor ao urinar', en: 'Burning when urinating',
    keys: ['urinar', 'urina', 'xixi', 'mijar', 'cistite', 'bexiga', /\bpee(ing)?\b/, 'urinat', 'bladder'],
  },
  back_pain: {
    pt: 'Dor nas costas', en: 'Back pain',
    keys: ['costas', 'lombar', 'cervical', 'back pain', 'backache', 'lower back', 'my back'],
  },
  joint_pain: {
    pt: 'Dor nas articulações', en: 'Joint pain',
    keys: ['articula', 'joelho', 'ombro', 'cotovelo', /\bancas?\b/, 'pulso', 'joint', 'knee', 'shoulder', 'elbow', /\bhips?\b/, 'wrist'],
  },
  sprain: {
    pt: 'Entorse ou pancada', en: 'Sprain or knock',
    keys: ['torci', 'entorse', 'tornozelo', 'pancada', /\bcaiu?\b/, 'queda', 'sprain', 'twisted', 'ankle', /\bfell (over|down|off)\b/, 'a fall'],
  },
  dizziness: {
    pt: 'Tonturas', en: 'Dizziness',
    keys: ['tontura', /\btont[oa]s?\b/, 'vertigem', 'zonz', 'cabeca a andar a roda', 'dizz', 'vertigo', 'lightheaded', 'light-headed'],
  },
  light_sensitivity: { pt: 'Sensibilidade à luz', en: 'Sensitivity to light', keys: [/\bluz\b/, /\blight\b(?!-?headed)/] },
  facial_pain: { pt: 'Dor na cara', en: 'Facial pain', keys: [/\bcara\b/, /\btesta\b/, 'seios nasais', /\bface\b/, 'forehead', 'sinus'] },
  ear_discharge: { pt: 'Corrimento no ouvido', en: 'Ear discharge', keys: ['corrimento', /\bpus\b/, 'discharge'] },
  swollen_glands: { pt: 'Gânglios inchados', en: 'Swollen glands', keys: ['ganglio', 'gland', 'inguas'] },
  loss_smell: {
    pt: 'Perda de olfato ou paladar', en: 'Loss of smell or taste',
    keys: ['olfato', 'cheiro', 'paladar', 'sabor', 'smell', 'taste'],
    noNegation: true,
  },
  red_eye: {
    pt: 'Olho vermelho', en: 'Red eye',
    keys: [/olhos? (vermelh|irritad|inchad|a arder|a lacrimejar)/, 'conjuntivite', 'remela', 'lacrimej', 'red eye', 'pink eye', 'itchy eye', 'watery eye', 'sore eye'],
  },
  itching: { pt: 'Comichão', en: 'Itching', keys: ['comichao', 'prurido', 'coceira', 'itch'] },
  rash: {
    pt: 'Manchas ou borbulhas na pele', en: 'Skin rash',
    keys: [/manchas? (vermelhas? )?(na|no|pelo|pela) (pele|corpo|braco|bracos|perna|pernas|cara|barriga|costas)/, 'borbulha', 'erupcao', 'urticaria', 'pele vermelha', 'vermelhidao', 'rash', 'hives', 'spots on my'],
  },
  toothache: { pt: 'Dor de dentes', en: 'Toothache', keys: [/\bdentes?\b/, 'gengiva', 'tooth', 'teeth', /\bgums?\b/] },
  insomnia: {
    pt: 'Dificuldade em dormir', en: 'Trouble sleeping',
    keys: ['insonia', 'nao consigo dormir', 'nao tenho conseguido dormir', 'durmo mal', 'dormir mal', 'insomnia', "can't sleep", 'cant sleep', 'trouble sleeping'],
    noNegation: true,
  },
  anxiety: {
    pt: 'Ansiedade', en: 'Anxiety',
    keys: ['ansios', 'ansiedade', 'nervos', 'nervosa', 'nervoso', 'stress', 'panico', 'anxi', 'panic'],
  },
  palpitations: {
    pt: 'Palpitações', en: 'Palpitations',
    keys: ['palpita', 'coracao acelerado', 'coracao a bater', 'coracao aos saltos', 'heart racing', 'heart pounding', 'racing heart'],
  },
  wound: { pt: 'Corte ou ferida', en: 'Cut or wound', keys: [/\bcort(e|ei|ou)\b/, 'ferida', 'arranh', 'cut myself', 'wound', 'scrape'] },
  burn: { pt: 'Queimadura', en: 'Burn', keys: ['queimei', 'queimadura', 'queimado', 'burned my', 'burnt my', 'a burn', 'scald'] },
  insect_bite: {
    pt: 'Picada de inseto', en: 'Insect bite',
    keys: ['picada', 'picou', 'picaram', 'mosquito', 'abelha', 'vespa', 'melga', 'insect bite', 'bee sting', 'stung', 'bitten by'],
  },

  // Red flags: never show probable causes for these.
  chest_pain: { pt: 'Dor no peito', en: 'Chest pain', keys: ['peito', 'toraci', /dor no coracao/, 'chest'], redFlag: true },
  breathless: {
    pt: 'Falta de ar',
    en: 'Shortness of breath',
    keys: ['falta de ar', 'respir', 'sufoc', 'dispneia', 'breath', 'suffocat'],
    unless: /(respiro|respirar|breathing|breathe) (bem|normalmente|normal|fine|ok|well|normally)/,
    redFlag: true,
  },
  fainting: {
    pt: 'Desmaio', en: 'Fainting',
    keys: ['desmai', 'perdi os sentidos', 'perdi a consciencia', 'apaguei', 'faint', 'passed out', 'blacked out'],
    redFlag: true,
  },
  stroke_signs: {
    pt: 'Fraqueza num lado do corpo',
    en: 'Weakness on one side',
    keys: ['boca torta', 'dormente', 'dormencia', 'fraqueza num lado', 'paralis', 'fala arrastada', 'numb', 'face drooping', 'slurred'],
    redFlag: true,
  },
  bleeding: {
    pt: 'Hemorragia', en: 'Heavy bleeding',
    keys: ['hemorragia', 'sangra muito', 'sangrar muito', 'vomitar sangue', 'vomito com sangue', 'heavy bleeding', 'bleeding heavily', 'vomiting blood'],
    redFlag: true,
  },
  seizure: { pt: 'Convulsões', en: 'Seizure', keys: ['convuls', 'ataque epilet', 'seizure'], redFlag: true },
  anaphylaxis: {
    pt: 'Reação alérgica grave', en: 'Severe allergic reaction',
    keys: ['anafila', 'lingua inchada', 'labios inchados', 'garganta a fechar', 'swollen tongue', 'throat closing', 'anaphyla'],
    redFlag: true,
  },
  self_harm: {
    pt: 'Pensamentos de se magoar', en: 'Thoughts of self-harm',
    keys: ['suicid', 'matar-me', 'acabar com a vida', 'magoar-me', 'kill myself', 'end my life', 'hurt myself'],
    redFlag: true,
    noNegation: true,
  },
}

export const commonSymptoms = ['fever', 'sore_throat', 'cough', 'headache', 'abdominal_pain', 'ear_pain', 'runny_nose', 'dizziness']

export const causes = [
  {
    id: 'amigdalite',
    name: { pt: 'Amigdalite', en: 'Tonsillitis' },
    frequency: 'common',
    symptoms: ['sore_throat', 'fever', 'swallowing', 'swollen_glands'],
    short: {
      pt: 'Inflamação das amígdalas, muitas vezes viral.',
      en: 'Inflamed tonsils, often caused by a virus.',
    },
    description: {
      pt: 'Inflamação das amígdalas, na maioria dos casos causada por um vírus.',
      en: 'Inflammation of the tonsils, in most cases caused by a virus.',
    },
    recovery: { pt: 'Costuma melhorar em 7 a 10 dias.', en: 'Usually gets better in 7 to 10 days.' },
    homeCare: {
      pt: ['Beber líquidos com frequência', 'Descansar', 'Gargarejar com água morna e sal', 'Antipirético se tiver febre'],
      en: ['Drink fluids often', 'Rest', 'Gargle with warm salty water', 'Fever reducer if you have a fever'],
    },
    seekHelp: {
      pt: ['Não conseguir engolir água', 'Febre acima de 39 °C por mais de 3 dias', 'Dificuldade em abrir a boca'],
      en: ['You can’t swallow water', 'Fever above 39 °C for more than 3 days', 'Difficulty opening your mouth'],
    },
  },
  {
    id: 'gripe',
    name: { pt: 'Gripe', en: 'Flu' },
    frequency: 'common',
    symptoms: ['fever', 'body_aches', 'fatigue', 'cough', 'headache', 'sore_throat', 'chills'],
    short: { pt: 'Infeção viral com febre e mal-estar geral.', en: 'Viral infection with fever and general malaise.' },
    description: {
      pt: 'Infeção respiratória causada pelo vírus influenza. Começa de forma súbita, com febre e dores no corpo.',
      en: 'Respiratory infection caused by the influenza virus. Starts suddenly, with fever and body aches.',
    },
    recovery: { pt: 'Costuma melhorar em 5 a 7 dias.', en: 'Usually gets better in 5 to 7 days.' },
    homeCare: {
      pt: ['Repousar em casa', 'Beber muitos líquidos', 'Paracetamol para a febre e as dores', 'Evitar contacto com pessoas de risco'],
      en: ['Rest at home', 'Drink plenty of fluids', 'Paracetamol for fever and aches', 'Avoid contact with at-risk people'],
    },
    seekHelp: {
      pt: ['Falta de ar', 'Febre que não baixa com medicação', 'Tem mais de 65 anos ou doença crónica'],
      en: ['Shortness of breath', 'Fever that doesn’t go down with medication', 'You are over 65 or have a chronic illness'],
    },
  },
  {
    id: 'constipacao',
    name: { pt: 'Constipação', en: 'Common cold' },
    frequency: 'very_common',
    symptoms: ['runny_nose', 'sore_throat', 'cough', 'fatigue'],
    short: { pt: 'Infeção ligeira do nariz e garganta.', en: 'Mild infection of the nose and throat.' },
    description: {
      pt: 'Infeção viral ligeira do nariz e da garganta. É a infeção mais frequente em adultos.',
      en: 'Mild viral infection of the nose and throat. The most frequent infection in adults.',
    },
    recovery: { pt: 'Costuma melhorar em 7 dias.', en: 'Usually gets better in 7 days.' },
    homeCare: {
      pt: ['Descansar', 'Lavagem nasal com soro fisiológico', 'Beber líquidos quentes'],
      en: ['Rest', 'Rinse your nose with saline', 'Drink warm fluids'],
    },
    seekHelp: {
      pt: ['Sintomas durante mais de 10 dias', 'Febre alta', 'Dor forte no ouvido ou na cara'],
      en: ['Symptoms for more than 10 days', 'High fever', 'Strong ear or facial pain'],
    },
  },
  {
    id: 'otite',
    name: { pt: 'Otite aguda', en: 'Acute ear infection' },
    frequency: 'common',
    symptoms: ['ear_pain', 'fever', 'ear_discharge', 'headache'],
    short: { pt: 'Infeção do ouvido médio, com dor intensa.', en: 'Middle-ear infection with intense pain.' },
    description: {
      pt: 'Infeção do ouvido médio, muitas vezes depois de uma constipação. Pode causar dor forte e diminuição da audição.',
      en: 'Middle-ear infection, often after a cold. Can cause strong pain and reduced hearing.',
    },
    recovery: { pt: 'Costuma melhorar em 3 a 5 dias.', en: 'Usually gets better in 3 to 5 days.' },
    homeCare: {
      pt: ['Analgésico para a dor', 'Calor local suave', 'Não introduzir nada no ouvido'],
      en: ['Pain relief medication', 'Gentle warmth on the ear', 'Don’t put anything in your ear'],
    },
    seekHelp: {
      pt: ['Dor muito forte ou que piora', 'Saída de pus ou sangue do ouvido', 'Inchaço atrás da orelha'],
      en: ['Very strong or worsening pain', 'Pus or blood coming from the ear', 'Swelling behind the ear'],
    },
  },
  {
    id: 'cefaleia',
    name: { pt: 'Cefaleia de tensão', en: 'Tension headache' },
    frequency: 'very_common',
    symptoms: ['headache', 'fatigue', 'light_sensitivity'],
    short: { pt: 'Dor de cabeça em aperto, ligada a stress e cansaço.', en: 'Tight, band-like headache linked to stress and tiredness.' },
    description: {
      pt: 'Dor de cabeça em aperto dos dois lados, frequentemente ligada ao stress, má postura ou falta de sono.',
      en: 'Band-like pain on both sides of the head, often linked to stress, posture or lack of sleep.',
    },
    recovery: { pt: 'Costuma passar em algumas horas.', en: 'Usually goes away within a few hours.' },
    homeCare: {
      pt: ['Descansar num sítio calmo', 'Beber água', 'Paracetamol ou ibuprofeno'],
      en: ['Rest somewhere quiet', 'Drink water', 'Paracetamol or ibuprofen'],
    },
    seekHelp: {
      pt: ['A pior dor de cabeça da sua vida', 'Dor com rigidez do pescoço e febre', 'Dificuldade em falar ou ver'],
      en: ['The worst headache of your life', 'Pain with a stiff neck and fever', 'Trouble speaking or seeing'],
    },
  },
  {
    id: 'sinusite',
    name: { pt: 'Sinusite', en: 'Sinusitis' },
    frequency: 'common',
    symptoms: ['facial_pain', 'runny_nose', 'headache', 'fever'],
    short: { pt: 'Inflamação dos seios nasais, com dor na cara.', en: 'Inflamed sinuses with facial pain.' },
    description: {
      pt: 'Inflamação dos seios perinasais, geralmente depois de uma constipação. Causa pressão na cara e nariz entupido.',
      en: 'Inflammation of the sinuses, usually after a cold. Causes facial pressure and a blocked nose.',
    },
    recovery: { pt: 'Costuma melhorar em 2 a 3 semanas.', en: 'Usually gets better in 2 to 3 weeks.' },
    homeCare: {
      pt: ['Lavagem nasal com soro', 'Inalar vapor de água', 'Analgésico se tiver dor'],
      en: ['Saline nasal rinse', 'Breathe in steam', 'Pain relief if needed'],
    },
    seekHelp: {
      pt: ['Inchaço à volta dos olhos', 'Febre alta', 'Visão dupla'],
      en: ['Swelling around the eyes', 'High fever', 'Double vision'],
    },
  },
  {
    id: 'gastroenterite',
    name: { pt: 'Gastroenterite', en: 'Gastroenteritis' },
    frequency: 'common',
    symptoms: ['nausea', 'diarrhea', 'abdominal_pain', 'fever', 'fatigue'],
    short: { pt: 'Infeção do estômago e intestino.', en: 'Stomach and gut infection.' },
    description: {
      pt: 'Infeção do estômago e do intestino, geralmente viral, que causa vómitos e diarreia.',
      en: 'Infection of the stomach and gut, usually viral, causing vomiting and diarrhoea.',
    },
    recovery: { pt: 'Costuma melhorar em 2 a 3 dias.', en: 'Usually gets better in 2 to 3 days.' },
    homeCare: {
      pt: ['Beber pequenos goles de água com frequência', 'Soro de reidratação oral', 'Refeições leves'],
      en: ['Take small sips of water often', 'Oral rehydration solution', 'Light meals'],
    },
    seekHelp: {
      pt: ['Não conseguir manter líquidos', 'Sangue nas fezes', 'Sinais de desidratação (pouca urina, tonturas)'],
      en: ['You can’t keep fluids down', 'Blood in your stools', 'Signs of dehydration (little urine, dizziness)'],
    },
  },
  {
    id: 'covid',
    name: { pt: 'COVID-19', en: 'COVID-19' },
    frequency: 'common',
    symptoms: ['fever', 'cough', 'loss_smell', 'fatigue', 'sore_throat', 'headache', 'body_aches'],
    short: { pt: 'Infeção viral respiratória, por vezes com perda de olfato.', en: 'Viral respiratory infection, sometimes with loss of smell.' },
    description: {
      pt: 'Infeção causada pelo vírus SARS-CoV-2. A perda de olfato ou paladar é um sinal característico.',
      en: 'Infection caused by the SARS-CoV-2 virus. Loss of smell or taste is a typical sign.',
    },
    recovery: { pt: 'Na maioria dos casos melhora em 1 a 2 semanas.', en: 'Most people get better in 1 to 2 weeks.' },
    homeCare: {
      pt: ['Fazer um autoteste', 'Usar máscara perto de outras pessoas', 'Descansar e beber líquidos', 'Paracetamol para a febre'],
      en: ['Take a self-test', 'Wear a mask around other people', 'Rest and drink fluids', 'Paracetamol for fever'],
    },
    seekHelp: {
      pt: ['Falta de ar', 'Febre durante mais de 5 dias', 'Tem mais de 65 anos ou doença crónica'],
      en: ['Shortness of breath', 'Fever for more than 5 days', 'You are over 65 or have a chronic illness'],
    },
  },
  {
    id: 'bronquite',
    name: { pt: 'Bronquite aguda', en: 'Acute bronchitis' },
    frequency: 'common',
    symptoms: ['cough', 'fatigue', 'fever', 'chills'],
    short: { pt: 'Inflamação dos brônquios, com tosse persistente.', en: 'Inflamed airways with a lasting cough.' },
    description: {
      pt: 'Inflamação dos brônquios, quase sempre viral. A tosse pode durar várias semanas, mesmo depois de os outros sintomas passarem.',
      en: 'Inflammation of the airways, almost always viral. The cough can last several weeks after other symptoms go.',
    },
    recovery: { pt: 'A tosse pode durar até 3 semanas.', en: 'The cough can last up to 3 weeks.' },
    homeCare: {
      pt: ['Beber muitos líquidos', 'Mel com água morna para a tosse', 'Não fumar', 'Descansar'],
      en: ['Drink plenty of fluids', 'Honey in warm water for the cough', 'Don’t smoke', 'Rest'],
    },
    seekHelp: {
      pt: ['Falta de ar ou pieira', 'Tosse com sangue', 'Tosse durante mais de 3 semanas'],
      en: ['Shortness of breath or wheezing', 'Coughing up blood', 'Cough for more than 3 weeks'],
    },
  },
  {
    id: 'rinite',
    name: { pt: 'Rinite alérgica', en: 'Hay fever' },
    frequency: 'very_common',
    symptoms: ['runny_nose', 'red_eye', 'itching'],
    short: { pt: 'Alergia com espirros, nariz a pingar e olhos com comichão.', en: 'Allergy with sneezing, runny nose and itchy eyes.' },
    description: {
      pt: 'Reação alérgica a pólenes, pó ou pelo de animais. Não causa febre, o que a distingue de uma constipação.',
      en: 'Allergic reaction to pollen, dust or pet hair. It doesn’t cause fever, unlike a cold.',
    },
    recovery: { pt: 'Dura enquanto houver contacto com o que causa a alergia.', en: 'Lasts as long as you are exposed to the cause.' },
    homeCare: {
      pt: ['Anti-histamínico de venda livre', 'Lavagem nasal com soro', 'Manter janelas fechadas em dias de pólen'],
      en: ['Over-the-counter antihistamine', 'Saline nasal rinse', 'Keep windows shut on high-pollen days'],
    },
    seekHelp: {
      pt: ['Pieira ou falta de ar', 'Os sintomas não deixam dormir', 'Não melhora com anti-histamínico'],
      en: ['Wheezing or shortness of breath', 'Symptoms keep you from sleeping', 'No better with antihistamines'],
    },
  },
  {
    id: 'conjuntivite',
    name: { pt: 'Conjuntivite', en: 'Conjunctivitis' },
    frequency: 'common',
    symptoms: ['red_eye', 'itching'],
    short: { pt: 'Olho vermelho, com comichão ou remela.', en: 'Red, itchy or sticky eye.' },
    description: {
      pt: 'Inflamação da membrana que cobre o olho, por vírus, bactérias ou alergia. É contagiosa quando é infeciosa.',
      en: 'Inflammation of the membrane covering the eye, from a virus, bacteria or allergy. Infectious types are contagious.',
    },
    recovery: { pt: 'Costuma melhorar em 1 a 2 semanas.', en: 'Usually gets better in 1 to 2 weeks.' },
    homeCare: {
      pt: ['Limpar o olho com soro fisiológico', 'Lavar as mãos com frequência', 'Não partilhar toalhas', 'Não usar lentes de contacto'],
      en: ['Clean the eye with saline', 'Wash your hands often', 'Don’t share towels', 'Don’t wear contact lenses'],
    },
    seekHelp: {
      pt: ['Dor forte no olho', 'A visão fica turva', 'Sensibilidade intensa à luz'],
      en: ['Strong eye pain', 'Blurred vision', 'Strong sensitivity to light'],
    },
  },
  {
    id: 'urticaria',
    name: { pt: 'Urticária', en: 'Hives' },
    frequency: 'common',
    symptoms: ['rash', 'itching'],
    short: { pt: 'Manchas vermelhas e altas na pele, com comichão.', en: 'Raised red patches on the skin that itch.' },
    description: {
      pt: 'Reação da pele, muitas vezes a um alimento, medicamento ou infeção. As manchas mudam de sítio em poucas horas.',
      en: 'A skin reaction, often to a food, medicine or infection. The patches move around within hours.',
    },
    recovery: { pt: 'Costuma passar em 1 a 3 dias.', en: 'Usually goes away in 1 to 3 days.' },
    homeCare: {
      pt: ['Anti-histamínico de venda livre', 'Compressas frias', 'Evitar o que pode ter causado a reação'],
      en: ['Over-the-counter antihistamine', 'Cold compresses', 'Avoid whatever may have caused it'],
    },
    seekHelp: {
      pt: ['Lábios ou língua inchados: ligue 112', 'Dificuldade em respirar ou engolir: ligue 112', 'Dura mais de 6 semanas'],
      en: ['Swollen lips or tongue: call 112', 'Trouble breathing or swallowing: call 112', 'Lasts more than 6 weeks'],
    },
  },
  {
    id: 'picada',
    name: { pt: 'Picada de inseto', en: 'Insect bite or sting' },
    frequency: 'very_common',
    symptoms: ['insect_bite', 'itching', 'rash'],
    short: { pt: 'Inchaço e comichão no local da picada.', en: 'Swelling and itching where you were bitten.' },
    description: {
      pt: 'Reação local à picada de mosquito, abelha ou vespa. Na maioria dos casos é ligeira.',
      en: 'Local reaction to a mosquito, bee or wasp. In most cases it’s mild.',
    },
    recovery: { pt: 'Costuma passar em poucos dias.', en: 'Usually goes away in a few days.' },
    homeCare: {
      pt: ['Retirar o ferrão, se houver', 'Lavar com água e sabão', 'Gelo envolvido num pano', 'Não coçar'],
      en: ['Remove the sting, if there is one', 'Wash with soap and water', 'Ice wrapped in a cloth', 'Don’t scratch'],
    },
    seekHelp: {
      pt: ['Inchaço da cara, lábios ou garganta: ligue 112', 'Vermelhidão que alastra', 'Febre depois da picada'],
      en: ['Swelling of the face, lips or throat: call 112', 'Redness that spreads', 'Fever after the bite'],
    },
  },
  {
    id: 'enxaqueca',
    name: { pt: 'Enxaqueca', en: 'Migraine' },
    frequency: 'common',
    symptoms: ['headache', 'light_sensitivity', 'nausea', 'dizziness'],
    short: { pt: 'Dor de cabeça latejante, com enjoo e incómodo com a luz.', en: 'Throbbing headache with nausea and light sensitivity.' },
    description: {
      pt: 'Dor de cabeça intensa, muitas vezes de um só lado e latejante, que pode vir com enjoo e incómodo com a luz e o barulho.',
      en: 'Intense, often one-sided throbbing headache that may come with nausea and sensitivity to light and noise.',
    },
    recovery: { pt: 'Uma crise dura entre 4 horas e 3 dias.', en: 'An attack lasts between 4 hours and 3 days.' },
    homeCare: {
      pt: ['Deitar-se num quarto escuro e silencioso', 'Analgésico no início da dor', 'Compressa fria na testa'],
      en: ['Lie down in a dark, quiet room', 'Pain relief early in the attack', 'Cold compress on the forehead'],
    },
    seekHelp: {
      pt: ['É diferente das crises habituais', 'Dificuldade em falar ou fraqueza num lado do corpo: ligue 112', 'Dor com febre e pescoço rígido'],
      en: ['It feels different from usual attacks', 'Trouble speaking or one-sided weakness: call 112', 'Pain with fever and a stiff neck'],
    },
  },
  {
    id: 'vertigem',
    name: { pt: 'Vertigem posicional', en: 'Positional vertigo' },
    frequency: 'common',
    symptoms: ['dizziness', 'nausea'],
    short: { pt: 'Sensação de que tudo anda à roda ao mexer a cabeça.', en: 'Spinning feeling when you move your head.' },
    description: {
      pt: 'Problema do ouvido interno que causa tonturas curtas e intensas ao deitar, levantar ou virar a cabeça.',
      en: 'An inner-ear problem causing short, intense spinning when lying down, getting up or turning your head.',
    },
    recovery: { pt: 'Costuma passar em poucas semanas.', en: 'Usually goes away within a few weeks.' },
    homeCare: {
      pt: ['Levantar-se devagar', 'Sentar-se logo que sinta tonturas', 'Evitar conduzir durante as crises'],
      en: ['Get up slowly', 'Sit down as soon as you feel dizzy', 'Avoid driving during attacks'],
    },
    seekHelp: {
      pt: ['Tonturas com dor de cabeça forte', 'Visão dupla ou dificuldade em falar: ligue 112', 'Não consegue andar'],
      en: ['Dizziness with a strong headache', 'Double vision or trouble speaking: call 112', 'You can’t walk'],
    },
  },
  {
    id: 'refluxo',
    name: { pt: 'Refluxo ou gastrite', en: 'Reflux or gastritis' },
    frequency: 'very_common',
    symptoms: ['heartburn', 'abdominal_pain', 'nausea'],
    short: { pt: 'Azia e ardor na parte de cima da barriga.', en: 'Heartburn and burning in the upper tummy.' },
    description: {
      pt: 'Irritação do estômago ou subida de ácido para o esófago. Piora depois de refeições pesadas, café ou álcool.',
      en: 'Irritation of the stomach or acid rising into the gullet. Worse after heavy meals, coffee or alcohol.',
    },
    recovery: { pt: 'Melhora em dias com cuidados na alimentação.', en: 'Gets better within days with diet changes.' },
    homeCare: {
      pt: ['Refeições pequenas e leves', 'Evitar café, álcool e fritos', 'Não se deitar logo depois de comer', 'Antiácido de venda livre'],
      en: ['Small, light meals', 'Avoid coffee, alcohol and fried food', 'Don’t lie down right after eating', 'Over-the-counter antacid'],
    },
    seekHelp: {
      pt: ['Vómitos com sangue ou fezes pretas', 'Perda de peso sem explicação', 'Dificuldade em engolir'],
      en: ['Vomiting blood or black stools', 'Unexplained weight loss', 'Difficulty swallowing'],
    },
  },
  {
    id: 'obstipacao',
    name: { pt: 'Obstipação', en: 'Constipation' },
    frequency: 'very_common',
    symptoms: ['constipation', 'abdominal_pain'],
    short: { pt: 'Dificuldade em evacuar, com barriga inchada.', en: 'Hard or infrequent stools, with a bloated tummy.' },
    description: {
      pt: 'Fezes duras ou pouco frequentes, muitas vezes por pouca água, pouca fibra ou pouco exercício.',
      en: 'Hard or infrequent stools, often from too little water, fibre or exercise.',
    },
    recovery: { pt: 'Costuma melhorar em poucos dias.', en: 'Usually gets better within a few days.' },
    homeCare: {
      pt: ['Beber mais água', 'Comer fruta, legumes e cereais integrais', 'Caminhar todos os dias'],
      en: ['Drink more water', 'Eat fruit, vegetables and wholegrains', 'Walk every day'],
    },
    seekHelp: {
      pt: ['Dor forte na barriga', 'Sangue nas fezes', 'Vómitos e não consegue expelir gases'],
      en: ['Strong tummy pain', 'Blood in your stools', 'Vomiting and unable to pass wind'],
    },
  },
  {
    id: 'apendicite',
    name: { pt: 'Apendicite', en: 'Appendicitis' },
    frequency: 'uncommon',
    symptoms: ['abdominal_pain', 'nausea', 'fever'],
    short: { pt: 'Dor que começa no umbigo e passa para o lado direito.', en: 'Pain that starts around the belly button and moves right.' },
    description: {
      pt: 'Inflamação do apêndice. A dor costuma começar à volta do umbigo e mudar para o lado direito em baixo. Precisa de avaliação médica.',
      en: 'Inflammation of the appendix. Pain usually starts around the belly button and moves to the lower right. Needs a medical assessment.',
    },
    recovery: { pt: 'Precisa de tratamento no hospital.', en: 'Needs treatment in hospital.' },
    homeCare: {
      pt: ['Não coma nem beba até ser visto', 'Não tome laxantes', 'Faça a triagem já'],
      en: ['Don’t eat or drink until you’re seen', 'Don’t take laxatives', 'Do the triage now'],
    },
    seekHelp: {
      pt: ['Dor no lado direito da barriga que piora', 'Dor ao andar ou tossir', 'Febre com dor de barriga'],
      en: ['Pain on the lower right that gets worse', 'Pain when walking or coughing', 'Fever with tummy pain'],
    },
  },
  {
    id: 'infecao_urinaria',
    name: { pt: 'Infeção urinária', en: 'Urinary tract infection' },
    frequency: 'common',
    symptoms: ['urinary', 'abdominal_pain', 'fever', 'back_pain'],
    short: { pt: 'Ardor ao urinar e vontade frequente de urinar.', en: 'Burning and needing to pee often.' },
    description: {
      pt: 'Infeção da bexiga (cistite), mais frequente nas mulheres. Causa ardor e vontade de urinar muitas vezes.',
      en: 'Infection of the bladder (cystitis), more common in women. Causes burning and needing to pee often.',
    },
    recovery: { pt: 'Melhora em 3 a 5 dias com tratamento.', en: 'Gets better in 3 to 5 days with treatment.' },
    homeCare: {
      pt: ['Beber muita água', 'Não adiar a ida à casa de banho', 'Paracetamol para o desconforto'],
      en: ['Drink plenty of water', 'Don’t hold it in', 'Paracetamol for the discomfort'],
    },
    seekHelp: {
      pt: ['Febre ou dor nas costas, de lado', 'Sangue na urina', 'Está grávida'],
      en: ['Fever or pain in your side or back', 'Blood in your urine', 'You are pregnant'],
    },
  },
  {
    id: 'lombalgia',
    name: { pt: 'Lombalgia', en: 'Lower back pain' },
    frequency: 'very_common',
    symptoms: ['back_pain'],
    short: { pt: 'Dor muscular na parte de baixo das costas.', en: 'Muscle pain in the lower back.' },
    description: {
      pt: 'Dor nas costas por esforço, má postura ou um movimento brusco. Quase sempre é muscular e passa sozinha.',
      en: 'Back pain from strain, posture or a sudden movement. It’s almost always muscular and goes away on its own.',
    },
    recovery: { pt: 'Costuma melhorar em 1 a 4 semanas.', en: 'Usually gets better in 1 to 4 weeks.' },
    homeCare: {
      pt: ['Manter-se ativo, sem esforços', 'Calor local', 'Paracetamol ou ibuprofeno'],
      en: ['Keep moving, without heavy lifting', 'Heat on the area', 'Paracetamol or ibuprofen'],
    },
    seekHelp: {
      pt: ['Dormência nas pernas ou entre as pernas', 'Perda de controlo da urina', 'Dor depois de uma queda'],
      en: ['Numbness in your legs or groin', 'Losing control of your bladder', 'Pain after a fall'],
    },
  },
  {
    id: 'entorse',
    name: { pt: 'Entorse', en: 'Sprain' },
    frequency: 'common',
    symptoms: ['sprain', 'joint_pain'],
    short: { pt: 'Lesão de um ligamento, com dor e inchaço.', en: 'Ligament injury with pain and swelling.' },
    description: {
      pt: 'Lesão de um ligamento depois de uma torção, muitas vezes no tornozelo ou no pulso.',
      en: 'A ligament injury after a twist, often of the ankle or wrist.',
    },
    recovery: { pt: 'Costuma melhorar em 2 a 6 semanas.', en: 'Usually gets better in 2 to 6 weeks.' },
    homeCare: {
      pt: ['Repouso da articulação', 'Gelo 15 minutos, várias vezes ao dia', 'Ligadura e perna elevada'],
      en: ['Rest the joint', 'Ice for 15 minutes, several times a day', 'Bandage and keep it raised'],
    },
    seekHelp: {
      pt: ['Não consegue apoiar o pé', 'Deformação visível', 'Dormência ou dedos frios'],
      en: ['You can’t put weight on it', 'Visible deformity', 'Numbness or cold fingers or toes'],
    },
  },
  {
    id: 'artrose',
    name: { pt: 'Artrose', en: 'Osteoarthritis' },
    frequency: 'common',
    symptoms: ['joint_pain', 'back_pain'],
    short: { pt: 'Desgaste das articulações, com dor ao movimento.', en: 'Joint wear causing pain on movement.' },
    description: {
      pt: 'Desgaste da cartilagem das articulações, mais frequente depois dos 50 anos, nos joelhos, ancas e mãos.',
      en: 'Wear of the joint cartilage, more common after 50, in the knees, hips and hands.',
    },
    recovery: { pt: 'É crónica, mas a dor pode ser controlada.', en: 'It’s long-term, but the pain can be managed.' },
    homeCare: {
      pt: ['Exercício suave, como caminhar ou nadar', 'Calor local', 'Analgésico nos dias de mais dor'],
      en: ['Gentle exercise such as walking or swimming', 'Heat on the joint', 'Pain relief on bad days'],
    },
    seekHelp: {
      pt: ['Articulação quente, vermelha e inchada', 'Febre com dor articular', 'Não consegue mexer a articulação'],
      en: ['A hot, red, swollen joint', 'Fever with joint pain', 'You can’t move the joint'],
    },
  },
  {
    id: 'dentaria',
    name: { pt: 'Cárie ou abcesso dentário', en: 'Tooth decay or abscess' },
    frequency: 'common',
    symptoms: ['toothache', 'facial_pain', 'fever'],
    short: { pt: 'Dor de dentes, por vezes com a cara inchada.', en: 'Toothache, sometimes with a swollen face.' },
    description: {
      pt: 'Infeção do dente ou da gengiva. Precisa de tratamento no dentista; os analgésicos só aliviam a dor.',
      en: 'Infection of the tooth or gum. Needs treatment by a dentist; painkillers only ease the pain.',
    },
    recovery: { pt: 'Só melhora com tratamento dentário.', en: 'Only gets better with dental treatment.' },
    homeCare: {
      pt: ['Marcar consulta no dentista', 'Analgésico para a dor', 'Bochechar com água morna e sal'],
      en: ['Book a dentist appointment', 'Pain relief medication', 'Rinse with warm salty water'],
    },
    seekHelp: {
      pt: ['Cara ou pescoço muito inchados', 'Dificuldade em abrir a boca ou engolir', 'Febre alta'],
      en: ['Very swollen face or neck', 'Trouble opening your mouth or swallowing', 'High fever'],
    },
  },
  {
    id: 'ansiedade',
    name: { pt: 'Ansiedade', en: 'Anxiety' },
    frequency: 'common',
    symptoms: ['anxiety', 'palpitations', 'insomnia', 'dizziness', 'fatigue'],
    short: { pt: 'Nervosismo, coração acelerado e dificuldade em dormir.', en: 'Nervousness, racing heart and trouble sleeping.' },
    description: {
      pt: 'Resposta do corpo ao stress, que pode causar palpitações, tonturas e insónia. É comum e tem tratamento.',
      en: 'The body’s response to stress, which can cause palpitations, dizziness and insomnia. It’s common and treatable.',
    },
    recovery: { pt: 'Melhora com apoio e técnicas de relaxamento.', en: 'Gets better with support and relaxation techniques.' },
    homeCare: {
      pt: ['Respiração lenta: inspirar 4 s, expirar 6 s', 'Exercício físico regular', 'Reduzir café e álcool', 'Falar com alguém de confiança'],
      en: ['Slow breathing: in for 4 s, out for 6 s', 'Regular exercise', 'Cut down on coffee and alcohol', 'Talk to someone you trust'],
    },
    seekHelp: {
      pt: ['Dor no peito: ligue 112', 'Pensamentos de se magoar: ligue 112', 'A ansiedade impede o dia a dia'],
      en: ['Chest pain: call 112', 'Thoughts of harming yourself: call 112', 'Anxiety stops you doing daily things'],
    },
  },
  {
    id: 'insonia',
    name: { pt: 'Insónia', en: 'Insomnia' },
    frequency: 'very_common',
    symptoms: ['insomnia', 'fatigue', 'anxiety'],
    short: { pt: 'Dificuldade em adormecer ou em manter o sono.', en: 'Trouble falling or staying asleep.' },
    description: {
      pt: 'Dificuldade em dormir que deixa cansaço durante o dia. Muitas vezes ligada ao stress ou a hábitos de sono.',
      en: 'Trouble sleeping that leaves you tired during the day. Often linked to stress or sleep habits.',
    },
    recovery: { pt: 'Melhora em semanas com bons hábitos de sono.', en: 'Gets better within weeks with good sleep habits.' },
    homeCare: {
      pt: ['Deitar e acordar sempre à mesma hora', 'Evitar ecrãs uma hora antes de dormir', 'Evitar café depois das 16 h'],
      en: ['Go to bed and get up at the same time', 'No screens for an hour before bed', 'No coffee after 4 pm'],
    },
    seekHelp: {
      pt: ['Dura mais de 3 meses', 'Adormece a conduzir ou a trabalhar', 'Ressona muito e para de respirar a dormir'],
      en: ['It lasts more than 3 months', 'You fall asleep driving or at work', 'Loud snoring with pauses in breathing'],
    },
  },
  {
    id: 'queimadura',
    name: { pt: 'Queimadura ligeira', en: 'Minor burn' },
    frequency: 'common',
    symptoms: ['burn'],
    short: { pt: 'Pele vermelha e dorida depois de contacto com calor.', en: 'Red, painful skin after contact with heat.' },
    description: {
      pt: 'Queimadura pequena e superficial, por exemplo de água a ferver ou de um forno.',
      en: 'A small, superficial burn, for example from boiling water or an oven.',
    },
    recovery: { pt: 'Costuma sarar em 1 a 2 semanas.', en: 'Usually heals in 1 to 2 weeks.' },
    homeCare: {
      pt: ['Água corrente fria durante 20 minutos', 'Não pôr gelo, manteiga nem pasta de dentes', 'Tapar com película aderente limpa'],
      en: ['Cool running water for 20 minutes', 'No ice, butter or toothpaste', 'Cover with clean cling film'],
    },
    seekHelp: {
      pt: ['Maior do que a palma da mão', 'Na cara, mãos, pés ou genitais', 'Pele branca ou preta, sem dor'],
      en: ['Larger than your palm', 'On the face, hands, feet or genitals', 'White or charred skin with no pain'],
    },
  },
  {
    id: 'ferida',
    name: { pt: 'Corte superficial', en: 'Minor cut' },
    frequency: 'very_common',
    symptoms: ['wound'],
    short: { pt: 'Corte ou arranhão pequeno, sem hemorragia forte.', en: 'A small cut or graze, without heavy bleeding.' },
    description: {
      pt: 'Ferida pequena na pele que pode ser tratada em casa se parar de sangrar com pressão.',
      en: 'A small wound that can be treated at home if it stops bleeding with pressure.',
    },
    recovery: { pt: 'Costuma sarar em 1 semana.', en: 'Usually heals within a week.' },
    homeCare: {
      pt: ['Pressionar com um pano limpo', 'Lavar com água e sabão', 'Tapar com um penso'],
      en: ['Press with a clean cloth', 'Wash with soap and water', 'Cover with a plaster'],
    },
    seekHelp: {
      pt: ['Não para de sangrar após 10 minutos', 'Ferida funda ou aberta', 'Vacina do tétano em atraso'],
      en: ['Still bleeding after 10 minutes', 'A deep or gaping wound', 'Tetanus vaccine not up to date'],
    },
  },
]

const frequencyRank = { very_common: 2, common: 1, uncommon: 0 }

export function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’`]/g, "'")
}

const numberWords = {
  um: 1, uma: 1, one: 1, a: 1, an: 1,
  dois: 2, duas: 2, two: 2, couple: 2,
  tres: 3, three: 3, alguns: 3, algumas: 3, few: 3,
  quatro: 4, four: 4,
  cinco: 5, five: 5,
  seis: 6, six: 6,
  sete: 7, seven: 7,
  oito: 8, eight: 8,
  nove: 9, nine: 9,
  dez: 10, ten: 10,
}

function amount(word) {
  if (/^\d+$/.test(word)) return Number(word)
  return numberWords[word]
}

// "há 3 dias", "desde ontem", "duas semanas", "since this morning"… → { days }
export function parseDuration(text) {
  const n = normalize(text)
  const unit = n.match(/\b(\d+|[a-z]+)\s+(dias?|days?|semanas?|weeks?|mes(es)?|months?|horas?|hours?)\b/)
  if (unit) {
    const value = amount(unit[1])
    if (value !== undefined) {
      if (/^(hora|hour)/.test(unit[2])) return { days: 0 }
      if (/^(semana|week)/.test(unit[2])) return { days: value * 7 }
      if (/^(mes|month)/.test(unit[2])) return { days: value * 30 }
      return { days: value }
    }
  }
  if (/(anteontem|day before yesterday)/.test(n)) return { days: 2 }
  if (/(ontem|yesterday|last night|ontem a noite)/.test(n)) return { days: 1 }
  if (/(semana passada|last week|uma semana|a week)/.test(n)) return { days: 7 }
  if (/(mes passado|last month)/.test(n)) return { days: 30 }
  if (/(hoje|today|esta manha|this morning|esta tarde|this afternoon|agora mesmo|just now|de repente|suddenly)/.test(n)) return { days: 0 }
  return null
}

// --- Matching ----------------------------------------------------------------------------

// Clauses, so "não tenho febre, mas dói-me a garganta" only negates the fever.
const CLAUSE_SPLIT = /[,.;:!?\n]|\s(?:mas|porem|contudo|embora|but|although|however|e|and)\s/

// Negation before the symptom, in the same clause.
const NEGATION = /\b(nao tenho|nao estou com|nao ha|nao sinto|sem(?! conseguir)|nenhum|nenhuma|don'?t have|do not have|haven'?t (got|had)|without|not feeling any)\b|\b(have|has|with|got)\s+no\s+(\w+\s+)?$|\bnao\s+((o|a|os|as|de|do|da)\s+)?$/

// Optimal string alignment distance, capped: used to forgive a single typo.
function closeEnough(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)])
  for (let j = 1; j <= b.length; j++) d[0][j] = j
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost)
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1)
    }
  }
  return d[a.length][b.length] <= 1
}

// Index where `key` appears in the clause, or -1.
function findKey(clause, key) {
  if (key instanceof RegExp) {
    const m = clause.match(key)
    return m ? m.index : -1
  }
  const k = normalize(key)
  const at = clause.indexOf(k)
  if (at !== -1 || k.length < 7 || /[^a-z]/.test(k)) return at
  // One typo allowed in long single words ("garganata", "diarrea").
  const re = /[a-z]+/g
  let m
  while ((m = re.exec(clause))) {
    if (m[0].length >= 6 && closeEnough(m[0], k)) return m.index
  }
  return -1
}

// "no fever" at the start of an English clause (Portuguese "no" means "in the": "no ouvido").
const NEGATION_EN = /^\s*no\s+$/
const looksEnglish = (n) => /\b(i|i'm|have|has|my|the|and|feel|it|is)\b/.test(n)

// 'yes' | 'negated' | null for one symptom in one clause.
function clauseMatch(clause, symptom, english = false) {
  if (symptom.unless?.test(clause)) return null
  let first = -1
  for (const key of symptom.keys) {
    const at = findKey(clause, key)
    if (at !== -1 && (first === -1 || at < first)) first = at
  }
  if (first === -1) return null
  const before = clause.slice(0, first)
  if (!symptom.noNegation && (NEGATION.test(before) || (english && NEGATION_EN.test(before)))) return 'negated'
  return 'yes'
}

// Turns free text into [{ id, duration }]. Symptoms the person says they don't have are left out.
function matchAll(text) {
  const n = normalize(text)
  const english = looksEnglish(n)
  const clauses = n.split(CLAUSE_SPLIT).filter(Boolean)
  return Object.keys(symptoms).map((id) => {
    const results = clauses.map((c) => clauseMatch(c, symptoms[id], english))
    return { id, found: results.includes('yes'), denied: !results.includes('yes') && results.includes('negated') }
  })
}

// Turns free text into [{ id, duration }]. Symptoms the person says they don't have are left out.
export function parseSymptoms(text) {
  const duration = parseDuration(text)
  return matchAll(text)
    .filter((r) => r.found)
    .map(({ id }) => ({ id, duration }))
}

// Symptoms the person explicitly denied ("não tenho febre").
export function deniedSymptoms(text) {
  return matchAll(text)
    .filter((r) => r.denied)
    .map((r) => r.id)
}

export function hasRedFlag(list) {
  return list.some(({ id }) => symptoms[id]?.redFlag)
}

// Most matching symptoms first; then the cause the symptoms explain best; then the most frequent.
export function rankCauses(list) {
  const ids = list.map((s) => s.id)
  return causes
    .map((cause) => ({ cause, matches: cause.symptoms.filter((s) => ids.includes(s)).length }))
    .filter((r) => r.matches > 0)
    .sort(
      (a, b) =>
        b.matches - a.matches ||
        b.matches / b.cause.symptoms.length - a.matches / a.cause.symptoms.length ||
        frequencyRank[b.cause.frequency] - frequencyRank[a.cause.frequency],
    )
    .slice(0, 3)
}

export function findCause(id) {
  return causes.find((c) => c.id === id)
}
