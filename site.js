const files = [
  ['Berthe','Humaine · Bagarreuse','La salle de savate de votre père est le dernier endroit où les Effacés peuvent encore dormir. Un promoteur a acheté les murs. Son offre pour vous faire partir porte votre propre signature.','Je suis ton bouclier','Quand un allié à Très courte portée va subir des dégâts, cochez un Stress pour vous interposer et devenir la cible de l’attaque. Vous pouvez alors cocher autant de cases d’Armure que vous le souhaitez pour ces dégâts.','Championne de savate à Belleville','Qui, dans l’équipe, vous a déjà vue perdre un combat truqué ?'],
  ['Adèle','Elfe · Roublarde','Vous photographiez les Effacés sur pellicule. Sur la planche de ce matin, la même femme apparaît sous six visages. Le septième est le vôtre.','Habile déguisement','En quelques minutes, cochez un Stress pour que votre essaim reproduise un visage humanoïde que vous visualisez clairement. Vous avez l’avantage aux jets de Présence pour échapper aux soupçons. Placez autant de jetons que votre trait d’Incantation sur la carte. Chaque action en consomme un. Le masque tombe à la fin de l’action qui consomme le dernier jeton.','Photographe judiciaire','À qui avez-vous promis de ne jamais emprunter ses traits ?'],
  ['Dimanche','Clank · Gardien','Vous avez été conçu pour évacuer les voyageurs lors des crues. Depuis l’Effacement, chaque dimanche à l’aube, une voix vous ordonne de sauver quelqu’un dans une station condamnée.','Un corps de secours','À la création, choisissez l’Expérience qui correspond le mieux à votre fonction d’origine. Votre première aptitude de Clank lui donne un bonus permanent de +1. Votre seconde aptitude permet de choisir une action de repos long à la place d’une action de repos court.','Secouriste du métro','Qui vous a donné le droit de désobéir ?']
]
const voices = [
  [
    'Emmanuel Macron',
    'Aucune modification visible',
    'Pourquoi une Trame européenne ?',
    'Si le maire de Saint-Denis doit attendre le réveil de la Californie pour délivrer un acte de naissance, de quelle souveraineté parlons-nous ? Je propose à nos partenaires allemands de bâtir ensemble un réseau européen de secours pour l’état civil.',
    'Demain, la mairie de Saint-Denis rendra leur nom à cent Effacés devant les caméras. Six vous demandent de les retirer de la liste avant la cérémonie.'
  ],
  [
    'Elon Musk',
    'Implant auditif de Clank',
    'Votre réseau accepterait les téléphones des Effacés ?',
    'Le satellite reçoit le SOS. Ensuite, on interroge trois serveurs pour savoir si l’expéditeur existe. On a réussi à mettre en orbite un truc qui demande ses papiers à quelqu’un qui se noie. Supprimons cette étape.',
    'Un satellite relaie enfin les appels en attente. Sur le canal Saint-Martin, un éclusier vous fait écouter sa propre voix qui appelle au secours. Le message est daté de demain. Il veut que vous fassiez la tournée avec lui.'
  ],
  [
    'Aya Nakamura',
    'Ascendance elfe',
    'Vous avez laissé une faute dans le refrain ?',
    'En studio, je cherchais la mélodie. J’ai chanté un mot qui existait pas, il tombait pile au bon endroit. La Trame me l’a corrigé. Vous avez entendu Bercy hier ? Tout le monde a fait la faute avec moi.',
    'À Saint-Denis, une choriste effacée vous confie la bande du concert. Sur ce mot, sa voix revient. Elle veut faire entendre la bande au producteur avant qu’il ne signe avec sa doublure.'
  ],
  [
    'Kylian Mbappé',
    'Aucune modification visible',
    'À Bondy, qu’est-ce que les jeunes veulent apprendre de vous ?',
    'J’avais préparé une séance sur les appels en profondeur. Une fille m’a demandé comment on négocie un contrat quand on a seize ans. On a passé l’après-midi dessus. La prochaine fois, c’est elle qui fait le programme.',
    'Cette joueuse a vendu sa frappe à une académie de la Trame. Depuis, elle rate tous ses tirs. Elle vous engage pour récupérer le seul exemplaire du contrat, dans la loge d’un recruteur.'
  ],
  [
    'Marion Cotillard',
    'Enfant des marées',
    'Vous avez plongé dans la Seine après le passage des essaims dépollueurs. Qu’avez-vous vu ?',
    'On voyait le fond depuis le pont Neuf. C’était magnifique. Et puis j’ai cherché les petits poissons qui se mettent à l’abri entre les pierres. J’ai nagé jusqu’à la pointe de l’île sans en voir un seul.',
    'Une biologiste a retrouvé les alevins vivants, enfermés dans des billes de verre. Elle vous attend sous le pont Neuf avec une épuisette. Le prochain essaim arrive à l’aube.'
  ],
  [
    'Cédric Villani',
    'Aucune modification visible',
    'Peut-on rendre chaque souvenir à son propriétaire par le calcul ?',
    'Prenez deux souvenirs et deux personnes. Vous pouvez chercher la répartition qui exige le moins de corrections. C’est un joli problème de transport optimal. Maintenant, quel prix donnez-vous à un Noël passé chez la mauvaise grand-mère ?',
    'Place de la Contrescarpe, deux sœurs vous attendent avec une photo de Noël. Toutes deux se souviennent de l’avoir prise. Sur le cliché, on les voit côte à côte. Retrouvez qui tenait l’appareil.'
  ],
  [
    'Thomas Pesquet',
    'Aucune modification visible',
    'Qu’est-ce qui vous a frappé sur vos photos de Paris ?',
    'La nuit, je dois suivre Paris avec l’objectif pour avoir une image nette. En voyant les traînées de lumière, je me suis dit que j’avais raté le coup. Puis j’ai agrandi la photo. Les voitures étaient nettes. C’étaient les ponts qui bougeaient.',
    'Sur les clichés, le pont Marie a remonté la Seine de cinquante mètres. Une batelière vous propose de sonder le fleuve à cet endroit. Depuis hier, sa coque y racle quelque chose.'
  ],
  [
    'Angèle',
    'Ailes de Fée',
    'D’où vient la rythmique du morceau ?',
    'J’avais posé mon ordi sur le piano, à Bruxelles. À chaque accord, mes ailes tapaient contre l’abat-jour. J’ai mis ça en boucle. Maintenant, sur scène, il faut que je me balade avec une lampe.',
    'Au Zénith, quelqu’un répond au rythme de la lampe depuis les cintres. La régisseuse reconnaît le code de sa sœur disparue et vous tend trois badges de technicien.'
  ],
  [
    'Omar Sy',
    'Œil artificiel',
    'Vous avez coupé la reconnaissance faciale à la première, à Trappes ?',
    'Dans la salle, j’entends un rire, je sais déjà qui c’est. Et là, mon œil m’affiche “inconnu”. J’ai raté la moitié du film à essayer de faire rire les copains pour voir qui d’autre on avait perdu.',
    'Le projectionniste du Grenier à Sel a gardé le son de la salle. Des familles veulent l’écouter pour retrouver leurs proches. Un des rieurs vous supplie de couper son passage.'
  ],
  [
    'Léa Seydoux',
    'Voix synthétique',
    'Ça change quoi, de jouer avec une voix de synthèse ?',
    'Sur un plateau de capture, on enregistre même le mouvement de vos paupières. J’ai demandé à réécouter la scène où je dois dire “je t’aime”. Ma voix l’avait dit tout de suite. Moi, j’avais mis un temps fou à me décider.',
    'Une comédienne vous demande de retrouver les secondes coupées à la fin de sa dernière prise, dans un studio de Montreuil. C’est là qu’elle a refusé qu’on prête sa voix à d’autres.'
  ],
  [
    'Zinédine Zidane',
    'Aucune modification visible',
    'Vous laisseriez les gamins télécharger votre roulette ?',
    'Bien sûr. Au foot à cinq, tu fais ta roulette, tu passes le premier, le deuxième est déjà là. Moi, ce que j’aime, c’est quand le petit me dit après le match : “Zizou, là, t’aurais dû la donner.”',
    'À la Goutte-d’Or, la grille du terrain ne s’ouvre plus qu’aux abonnés de la Trame. Les gamins vous demandent de retrouver l’ancien gardien avant la finale. Il a toujours la clé.'
  ],
  [
    'Audrey Tautou',
    'Cornes d’Infernis',
    'Pourquoi vous me prenez en photo ?',
    'Vous allez repartir avec mon portrait. J’aime bien garder le vôtre. Attendez, vous pourriez vous remettre de profil ? Je crois que je vous ai déjà photographié. C’était il y a vingt ans. Vous aviez déjà ce pansement.',
    'La rédaction vous confie deux planches-contacts prises à vingt ans d’intervalle. Retrouvez le journaliste qui figure sur les deux. Au journal, personne ne se souvient de l’avoir embauché.'
  ]
]
const news = [
  ['23:17 · Île de la Cité','Un dragon de lumière survole Notre-Dame','seine','Les bouquinistes avaient fini de bâcher leurs boîtes quand des milliers de points lumineux sont sortis du fleuve. À chaque battement d’ailes, un prénom s’est allumé sur les téléphones du quai.','Une coursière a suivi la créature jusqu’au pont Marie. Elle a gardé le dernier prénom pour elle. Elle veut vous le dire en face.'],
  ['22:04 · Bir-Hakeim','Un loup-garou réclame son dernier salaire','metro','Le dernier livreur de la tournée a posé son sac devant le siège de sa coopérative. L’application comptabilise bien ses kilomètres mais refuse de lui verser sa paie depuis sa première métamorphose.','Ses collègues ont voté la grève. On cherche une équipe pour retrouver le médecin qui lui avait promis que le traitement serait réversible.'],
  ['20:36 · Belleville','Une boulangerie retrouve douze familles','paris','La patronne a noté pendant trente ans les commandes de chaque foyer du passage. Ce matin, douze familles rayées des fichiers ont pu reconstituer une partie de leur histoire grâce à son carnet.','Sur la dernière page, une main inconnue a commandé deux pains pour demain et signé de votre ancien nom.']
]
const one = selector => document.querySelector(selector)
const all = selector => document.querySelectorAll(selector)
const mod = (n,length) => (n + length) % length
const num = n => String(n).padStart(2,'0')
const icon = '<svg aria-hidden="true"><use href="#arrow"/></svg>'
const portrait = i => '<i style="background-position:'+ (i%4*100/3)+'% '+Math.floor(i/4)*50+'%"></i>'
one('.portraits').innerHTML = voices.map(([name],i) =>
  '<button data-voice="'+i+'">'+portrait(i)+'<span>'+name+'</span>'+icon+'</button>').join('')

const stops = [
  [one('.station p').textContent, one('.station span').textContent],
  ['Votre studio donne sur la cour d’un atelier de réparation de Clanks. Malik vous fait payer le loyer en heures de soudure. Ce soir, sur son établi, une main mécanique vous salue dans la langue des signes.', 'Réparatrice de prothèses à Ménilmontant'],
  ['Dans votre immeuble, chacun veille une nuit par mois sur les archives des morts. La gardienne, Rose, vous tend un casque. Une famille veut entendre la voix de sa mère. Elle chante encore dans la Trame.', 'Archiviste des voix du Père Lachaise'],
  ['Vous partagez une colocation avec six coursiers. Jo garde toujours un vélo prêt dans l’entrée. Cette nuit, on vous demande de livrer une enveloppe à votre propre adresse, trois ans plus tôt.', 'Coursier de nuit dans l’Est parisien']
]
all('.line button').forEach((button,index) => {
  button.onclick = () => {
    all('.line button').forEach(item => item.setAttribute('aria-pressed', item === button))
    one('.station p').textContent = stops[index][0]
    one('.station span').textContent = stops[index][1]
  }
})

const burger = one('.burger')
function menu(open) {
  burger.setAttribute('aria-expanded',open)
  one('nav').classList.toggle('open',open)
}
burger.onclick = () => menu(!one('nav').classList.contains('open'))
document.addEventListener('click',e => { if (!burger.contains(e.target)) menu(false) })
const links = [...all('nav a')]
function locate() {
  const active = links.filter(a => one(a.hash).getBoundingClientRect().top <= innerHeight * .32).pop() || links[0]
  links.forEach(a => a === active ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'))
}
window.addEventListener('scroll',locate,{passive:true})
locate()

const reader = one('#reader')
const scenes = all('.scene')
const autoplay = one('#autoplay')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
let scene = 0, visible = false, paused = reducedMotion.matches
// La fin du remplissage déclenche le changement, sans minuterie séparée.
const timer = one('.timer i').animate(
  [{transform:'scaleX(0)'}, {transform:'scaleX(1)'}],
  {duration:7000, fill:'both'}
)
function syncTimer() {
  if (paused || !visible || document.hidden || reader.open) timer.pause()
  else timer.play()
}
function setPaused(value) {
  paused = value
  const label = paused ? 'Lancer le défilement automatique' : 'Suspendre le défilement automatique'
  autoplay.classList.toggle('paused',paused)
  autoplay.setAttribute('aria-label',label)
  autoplay.title = label
  one('#location').setAttribute('aria-live',paused ? 'polite' : 'off')
  syncTimer()
}
function changeScene(step) {
  scenes[scene].setAttribute('aria-hidden','true')
  scene = mod(scene + step, scenes.length)
  scenes[scene].removeAttribute('aria-hidden')
  one('#location').textContent = scenes[scene].dataset.place
  one('#number').textContent = num(scene+1)
  timer.currentTime = 0
  syncTimer()
}
timer.onfinish = () => changeScene(1)
all('[data-step]').forEach(b=>b.onclick=()=>changeScene(+b.dataset.step))
autoplay.onclick = () => setPaused(!paused)
setPaused(paused)
reducedMotion.addEventListener('change',e=>{ if (e.matches) setPaused(true) })
document.addEventListener('visibilitychange',syncTimer)
reader.addEventListener('close',syncTimer)
new IntersectionObserver(([entry])=>{
  visible = entry.isIntersecting
  syncTimer()
}).observe(one('.hero'))

const body = one('#body')
const groups = {file:files,voice:voices,journal:news,art:scenes}
const labels = {file:'Les Irréguliers',voice:'Entretien de fiction · Paris 20XX',journal:'Le Souffle de Paris · 14 août 20XX',art:'Paris 20XX',guide:'Daggerheart · Guide du joueur',credits:'Paris 20XX'}
let section, page
function show(type, index=0) {
  section = type
  page = index
  reader.dataset.type = type
  one('#label').textContent = labels[type]
  const count = groups[type]?.length
  one('.pages').hidden = !count
  if (count) one('.pages span').textContent = num(page+1)+' / '+num(count)
  if (type === 'file') {
    const [name,role,bio,card,rules,xp,question] = files[page]
    body.innerHTML = '<div class="dossier"><div class="headshot" style="background-position:'+page*50+'% 10%"></div><div><h2 id="titre">'+name+'</h2><b>'+role+'</b></div></div><p>'+bio+'</p><blockquote>'+question+'</blockquote><h3>'+card+'</h3><p>'+rules+'</p><p><b>Expérience suggérée</b> · '+xp+'</p>'
  } else if (type === 'voice') {
    const [name,change,question,quote,mission] = voices[page]
    body.innerHTML = '<div class="dossier">'+portrait(page)+'<div><h2 id="titre">'+name+'</h2><b>'+change+'</b></div></div><p>'+question+'</p><blockquote>«&nbsp;'+quote+'&nbsp;»</blockquote><h3>Sur le terrain</h3><p>'+mission+'</p>'
  } else if (type === 'journal') {
    const [stamp,title,pic,report,hook] = news[page]
    body.innerHTML = '<img class="articleImg" src="images/'+pic+'.webp" alt=""><b>'+stamp+'</b><h2 id="titre">'+title+'</h2><p>'+report+'</p><p>'+hook+'</p>'
  } else if (type === 'art') {
    const image = scenes[page]
    one('#label').textContent = image.dataset.place
    body.innerHTML = '<img id="titre" src="'+image.src+'" alt="'+image.alt+'">'
  } else body.replaceChildren(one('#'+type).content.cloneNode(true))
  if (!reader.open) {
    reader.showModal()
    syncTimer()
  }
  body.scrollTop = 0
}
all('[data-open]').forEach(b => b.onclick=()=>show(b.dataset.open,b.dataset.open==='art'?scene:Number(b.dataset.news||0)))
all('[data-file]').forEach(b=>b.onclick=()=>show('file',+b.dataset.file))
all('[data-voice]').forEach(b=>b.onclick=()=>show('voice',+b.dataset.voice))
function flip(dir) {
  if (groups[section]) show(section,mod(page+dir,groups[section].length))
}
all('[data-page]').forEach(b=>b.onclick=()=>flip(+b.dataset.page))
one('#close').onclick=()=>reader.close()
reader.onclick = e => {
  if (e.target !== reader) return
  const box = reader.getBoundingClientRect()
  if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) reader.close()
}
document.addEventListener('keydown',e=>{
  if (reader.open && e.key==='ArrowRight') flip(1)
  if (reader.open && e.key==='ArrowLeft') flip(-1)
  if (e.key==='Escape' && one('nav').classList.contains('open')) {menu(false);burger.focus()}
})
