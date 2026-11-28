// Mind Atlas v0.3 — new civilizations, story endings, sources, big questions, idea web
(function(){
const E=window.EMPIRES, S=window.STORIES;

/* ---------- New civilizations (beyond the classic seven) ---------- */
E.push(
 {id:"mali", day:null, path:"world", name:"The Mali Empire", dates:"c. 1235 – 1600", year:1300, color:"#c9a227",
  match:{name:/^Mali$/}, center:[-6,15], zoom:3.4,
  hook:"A West African empire so rich in gold that one king's pilgrimage crashed the price of gold in Cairo.",
  quiz:[
   {q:"Who founded the Mali Empire, according to the epic told by griots?",o:["Mansa Musa","Sundiata Keita","Askia Muhammad","Sunni Ali"],a:1,why:"Sundiata Keita, around 1235, after defeating Sumanguru of Sosso."},
   {q:"What two goods powered trade across the Sahara?",o:["Silk and tea","Gold and salt","Spices and wine","Furs and amber"],a:1,why:"West African gold was traded for Saharan salt, carried by camel caravans."},
   {q:"What happened when Mansa Musa passed through Cairo in 1324?",o:["He was imprisoned","He spent and gave away so much gold that its value fell","He converted to Christianity","He married the sultan's daughter"],a:1,why:"The Arab writer al-Umari reported that gold lost value in Cairo for years."},
   {q:"Which city became a great centre of Islamic learning under Mali and Songhai?",o:["Timbuktu","Marrakesh","Lagos","Zanzibar"],a:0,why:"Timbuktu, famous for its mosques and manuscripts."},
   {q:"Who defeated the Songhai successors of Mali in 1591?",o:["Portugal","The Ottomans","A Moroccan army with firearms","Britain"],a:2,why:"At Tondibi, Moroccan musketeers beat a much larger Songhai army."}]},
 {id:"inca", day:null, path:"world", name:"The Inca Empire", dates:"c. 1438 – 1572", year:1500, color:"#b5523b",
  match:{name:/Inca Empire/}, center:[-72,-14], zoom:3.2,
  hook:"The largest empire in the Americas, run without wheels, money or writing — and conquered by 168 Spaniards.",
  quiz:[
   {q:"Which Inca ruler turned a small kingdom into an empire from 1438?",o:["Atahualpa","Pachacuti","Huáscar","Manco Inca"],a:1,why:"Pachacuti, 'he who shakes the earth', also probably built Machu Picchu."},
   {q:"How did the Incas keep records without writing?",o:["Clay tablets","Khipu: knotted strings","Painted animal skins","Notched sticks only"],a:1,why:"Khipu cords recorded numbers — and possibly more — with knots and colours."},
   {q:"What was the mit'a?",o:["A temple","A labour tax paid in work","A type of potato","A runner"],a:1,why:"Instead of money, families owed the state a share of work."},
   {q:"What killed the emperor Huayna Capac and triggered a civil war, before Pizarro arrived?",o:["An earthquake","Smallpox brought from Europe","A Spanish army","Famine"],a:1,why:"The disease travelled ahead of the Spaniards, around 1527."},
   {q:"What did Atahualpa offer Pizarro for his freedom?",o:["His throne","A room filled with gold, and twice with silver","Machu Picchu","His army"],a:1,why:"The ransom was paid — and he was executed anyway in 1533."}]}
);

S.mali = [
{t:"The lion king of the epic", y:1235, m:{y:1300,c:[-8,13],z:4}, p:[
"Much of what we know about Mali's founding comes not from written chronicles but from griots — hereditary bards who have sung the epic of Sundiata for some seven centuries. The epic is part history, part legend, and it says so openly.",
"In the story, Sundiata Keita was born a prince of the Mande people who could not walk as a child, mocked by the court. One day, the griots sing, he pulled himself up on an iron bar so heavy that it bent. Exiled by a jealous rival, he came back as a warrior.",
"What is historical is the turning point: around 1235, at the battle of Kirina, Sundiata defeated Sumanguru, king of the Sosso, who had taken over the region. The Mande clans gathered and made Sundiata mansa — king of kings. The Mali Empire was born on the upper Niger."]},
{t:"Gold for salt", y:1300, m:{y:1300,c:[-5,17],z:3}, p:[
"Mali sat on top of a treasure. To its south lay the goldfields of Bambuk and Bure, among the richest in the medieval world. To its north lay the Sahara — and in the Sahara, salt, mined in slabs at places like Taghaza. People in the hot Sahel needed salt to survive; merchants in North Africa and Europe craved gold.",
"Camel caravans of thousands of animals crossed the desert for weeks to make the exchange. Mali controlled the trading towns where it happened, and taxed it all. Islam travelled with the merchants, and Mali's kings became Muslims while keeping many of the old Mande traditions.",
"At its height, Mali stretched from the Atlantic coast deep into the Sahel — larger than Western Europe, by some estimates."]},
{t:"The pilgrimage that shook Cairo", y:1324, m:{y:1300,c:[10,20],z:1.8}, p:[
"In 1324, Mansa Musa set out on pilgrimage to Mecca. Arab writers describe a procession of thousands of people and camel-loads of gold. The numbers vary from writer to writer, but all agree on one thing: nobody had seen anything like it.",
"In Cairo, Musa spent and gave away so much gold that, according to the Arab historian al-Umari, its value there stayed depressed for years. He reportedly ended up borrowing money for the journey home.",
"Europe noticed. In 1375, a Catalan map of the known world showed a crowned African king on a throne in the middle of the Sahara, holding a golden nugget: Mansa Musa. Musa also told Cairo officials that his predecessor had sent ships into the Atlantic and never returned — a story historians still debate."]},
{t:"Timbuktu, city of books", y:1352, m:{y:1400,c:[-3,16],z:4}, p:[
"Mansa Musa came home with scholars and an architect, and built mosques, including the Djinguereber mosque in Timbuktu, still standing in mud brick today. Timbuktu grew into a city of scholars, where manuscripts on law, astronomy, medicine and poetry were copied, traded and treasured.",
"In 1352 the great traveller Ibn Battuta visited Mali. He grumbled about the gifts he received, but noted how safe the roads were and how seriously people took their prayers and their children's education.",
"Centuries later, in 2012, armed jihadists occupied Timbuktu and burned some of its manuscripts. Local librarians, led by Abdel Kader Haidara, had already smuggled hundreds of thousands of them out — in rice sacks and on canoes — to safety in Bamako."]},
{t:"Songhai, and the guns of 1591", y:1591, m:{y:1530,c:[-2,16],z:3}, p:[
"Empires built on trade are vulnerable to quarrels over succession. In the 1400s Mali weakened, and one of its former provinces, Songhai, rose on the middle Niger. Its king Sunni Ali took Timbuktu in 1468; his successor Askia Muhammad built an empire even larger than Mali's.",
"Then, in 1591, a Moroccan army crossed the Sahara with something West Africa had rarely faced: firearms. At Tondibi, a few thousand musketeers beat a far larger Songhai army. The empire broke apart.",
"Meanwhile, Portuguese ships trading along the Atlantic coast were drawing gold away from the desert routes. The Sahara was no longer the centre of the world's trade."]},
{t:"What Mali left", y:1960, m:{y:1300,c:[-6,15],z:3.4}, p:[
"When the French colony of Soudan became independent in 1960, it chose the name of the old empire: Mali. The epic of Sundiata is still sung by griots, and the mud-brick mosques of Timbuktu are World Heritage sites.",
"The lesson of Mali: the medieval world was already globalised — and Africa sat at the heart of it, supplying much of the gold that circulated around the Mediterranean."]}
];

S.inca = [
{t:"The boy who saved Cusco", y:1438, m:{y:1500,c:[-72,-14],z:4.5}, p:[
"Early in the 15th century, the Incas were one small kingdom among many in the high valleys of the Andes, ruling from the town of Cusco. Then a rival people, the Chanca, marched on the city. The old king fled.",
"One of his sons stayed and fought. Inca tradition says that during the battle, the stones of the field rose up as warriors to fight at his side. Whatever happened, the Chanca were defeated, and the prince took power around 1438 under a new name: Pachacuti, \"he who shakes the earth\" or \"turns the world around\".",
"He rebuilt Cusco in fitted stone so precise that a knife blade cannot slip between the blocks, and, archaeologists believe, built Machu Picchu as a royal estate in the clouds."]},
{t:"The land of the four quarters", y:1500, m:{y:1500,c:[-72,-15],z:2.6}, p:[
"Pachacuti, his son Topa Inca and his grandson Huayna Capac conquered at astonishing speed. In less than a century the empire stretched about 4,000 kilometres, from today's Ecuador to central Chile, with perhaps ten million people. The Incas called it Tawantinsuyu: the four parts together.",
"They ruled the Andes, one of the hardest landscapes on Earth. They carved mountainsides into terraces, freeze-dried potatoes in the cold night air to store them for years, and filled thousands of storehouses with food, cloth and weapons.",
"Conquered peoples who submitted kept their local leaders. Those who rebelled could be moved, whole villages at a time, to the other end of the empire."]},
{t:"An empire without money", y:1500, m:{y:1500,c:[-72,-15],z:2.6}, p:[
"The Inca Empire is one of history's great puzzles. It had no wheel for transport, no iron, no markets with money, and no writing as we know it. And yet it worked.",
"Instead of taxes in coin, families paid in work — the mit'a: so many days in the fields, on the roads, in the army. Instead of writing, officials used khipu: cords of coloured strings with knots that recorded numbers and, perhaps, more; we still cannot fully read them.",
"Tying it all together was the Qhapaq Ñan, a road network of tens of thousands of kilometres, with suspension bridges of woven grass over gorges. Relay runners called chasquis carried messages, sprinting from station to station."]},
{t:"The sickness that came first", y:1527, m:{y:1500,c:[-76,-5],z:3}, p:[
"The Spaniards' deadliest weapon arrived before they did. Smallpox, brought to the Americas by Europeans, spread from people to people down the continent. Around 1527 it killed the emperor Huayna Capac — and probably his chosen heir.",
"Two of his sons, Huáscar in Cusco and Atahualpa in the north, fought a brutal civil war for the throne. Atahualpa won. He was on his way to take possession of his empire when he heard that strange bearded men had landed on the coast."]},
{t:"Cajamarca, 1532", y:1532, m:{y:1530,c:[-78,-7],z:4}, p:[
"Francisco Pizarro had about 168 men, a few dozen horses and some guns. Atahualpa had tens of thousands of soldiers. He agreed to meet the strangers in the square of Cajamarca, arriving carried on a litter, with thousands of unarmed attendants.",
"The Spaniards attacked from hiding. Horses, guns and steel caused panic; thousands were killed, and Atahualpa was taken prisoner. To buy his freedom, he offered to fill a large room with gold once, and twice with silver. The ransom was delivered. In 1533 the Spaniards executed him anyway.",
"Inca resistance continued for decades from the jungle stronghold of Vilcabamba, until the last Inca ruler, Túpac Amaru, was captured and executed in Cusco in 1572."]},
{t:"What the Incas left", y:1911, m:{y:1500,c:[-72,-14],z:3.2}, p:[
"Quechua, the language of the empire, is still spoken by millions of people in the Andes. The world eats the potato the Andes domesticated. And Machu Picchu, never found by the Spaniards, was brought to world attention in 1911 by the American explorer Hiram Bingham — guided by local farmers who had always known it was there.",
"The lesson of the Incas: a society can be highly organised without money or writing — and the most powerful empire can collapse in a few years when disease, civil war and invaders strike at once."]}
];

/* ---------- Story endings ---------- */
window.EXTRAS = {
 egypt:{today:"Egypt is the first great example of a state built on a river. Today the Nile still feeds over 100 million Egyptians, and a giant new dam upstream in Ethiopia has become one of Africa's most sensitive political disputes. Whoever controls the water still holds power.",
  question:"Would you accept a god-king if he guaranteed that you would never go hungry?",
  thread:[["persia","The empire that conquered Egypt in 525 BC"],["rome","Cleopatra's last gamble against Rome"],["plato","A Greek who admired Egypt's wisdom"]],
  legend:["Slaves building the pyramids: contradicted by archaeology (paid crews with their own town).","Herodotus' description of Egypt mixes observation with hearsay."],
  sources:["Toby Wilkinson, The Rise and Fall of Ancient Egypt (2010)","Herodotus, Histories, Book II","The Met, Heilbrunn Timeline of Art History: Egyptian art essays"]},
 persia:{today:"Every multi-ethnic state since — from Rome to modern federations — faces Cyrus's question: how do you hold together peoples with different gods and languages? Persia's answer, tolerance plus strong administration, remains one of the most successful ever tried.",
  question:"Is it better to rule people by fear, or by letting them keep what matters to them?",
  thread:[["egypt","Persia conquers the land of the pharaohs"],["socrates","The Athens that survived Persia's invasion"],["caliphates","Persia falls again — to the Arab conquests"]],
  legend:["Cyrus's survival as a baby is a founder's legend told by Herodotus.","Ancient army sizes (especially Xerxes') are wildly exaggerated in Greek sources."],
  sources:["Tom Holland, Persian Fire (2005)","Lloyd Llewellyn-Jones, Persians: The Age of the Great Kings (2022)","Herodotus, Histories"]},
 rome:{today:"Words like senate, republic, citizen, dictator and veto are Roman. So are the foundations of French civil law. Rome also left a warning that the authors of the US Constitution read closely: a republic can turn into a one-man regime while keeping all its outward forms.",
  question:"Can a republic become a dictatorship without anyone noticing?",
  thread:[["marcus","The philosopher on Rome's throne"],["augustine","The man who explained the fall of Rome"],["caliphates","Who took over Rome's eastern provinces"]],
  legend:["Romulus, Remus and the she-wolf are myth; so is the exact date 753 BC.","Caesar's words at the Rubicon are reported by later historians, not recorded at the time."],
  sources:["Mary Beard, SPQR (2015)","Peter Heather, The Fall of the Roman Empire (2005)","Suetonius, The Twelve Caesars"]},
 china:{today:"The idea that a government must earn its legitimacy through results — prosperity, order, protection from disaster — is the Mandate of Heaven in modern clothes. It still shapes how China's leaders justify their rule, and how many Chinese people judge them.",
  question:"Should a government be judged by how it is chosen, or by what it delivers?",
  thread:[["confucius","The teacher behind 2,000 years of Chinese government"],["mongols","The steppe empire that conquered China"],["british","The Opium Wars"]],
  legend:["The burying alive of scholars by the First Emperor comes from later, hostile historians; it may be exaggerated.","Marco Polo's account of China is debated in its details."],
  sources:["Michael Wood, The Story of China (2020)","Valerie Hansen, The Open Empire (2000)"]},
 caliphates:{today:"The words algebra, algorithm, alchemy, zero and coffee came through Arabic. When you hear that science was 'reborn' in Renaissance Europe, remember that much of it was kept alive — and pushed forward — in Baghdad, Cairo and Córdoba.",
  question:"Why do some societies become centres of knowledge, and then lose that role?",
  thread:[["ibnrushd","The Córdoba judge who brought Aristotle back to Europe"],["aristotle","The Greek thinker the translators saved"],["mongols","The sack of Baghdad in 1258"]],
  legend:["The Tigris 'running black with ink' in 1258 is a chroniclers' image, not a measured fact.","The story of Chinese prisoners teaching papermaking after Talas is traditional."],
  sources:["Hugh Kennedy, When Baghdad Ruled the Muslim World (2004)","Jim Al-Khalili, The House of Wisdom (2010)"]},
 mongols:{today:"The Mongols connected Europe and Asia by land for the first time — a medieval globalisation, with the same double edge as ours: trade and ideas travelled fast, and so did a pandemic. Their empire also shaped the borders and identities of Russia, China and Central Asia today.",
  question:"Is connecting the world worth the risks it brings?",
  thread:[["china","Kublai Khan's Yuan dynasty"],["caliphates","The fall of Baghdad"],["dostoevsky","A Russia shaped by two centuries of Mongol rule"]],
  legend:["The killing of witnesses at Genghis Khan's funeral is a legend.","The catapulting of plague corpses at Caffa rests on a single chronicle."],
  sources:["Jack Weatherford, Genghis Khan and the Making of the Modern World (2004)","The Secret History of the Mongols (13th century)"]},
 british:{today:"English as the world's language, the Commonwealth, borders in Africa and the Middle East, the partition of India and Pakistan, debates about museum collections and reparations: the British Empire is less a closed chapter than a set of questions still being argued.",
  question:"Can a country that defends liberty at home justify ruling others abroad?",
  thread:[["china","How the Opium Wars ended an empire"],["dostoevsky","The Crystal Palace he despised"],["mali","An African empire before European colonisation"]],
  legend:["'The empire on which the sun never sets' is a slogan, not a measurement — but it was literally true geographically."],
  sources:["John Darwin, Unfinished Empire (2012)","Shashi Tharoor, Inglorious Empire (2017)","Niall Ferguson, Empire (2003)"]},
 mali:{today:"Mali shows that the medieval world was already connected — and that Africa was at its centre, not on its edge. Its manuscripts and griot epics are also a reminder that history is kept in many forms, not only in written chronicles.",
  question:"If a people's history is kept in songs rather than books, is it less true?",
  thread:[["caliphates","The Islamic world Mali traded and prayed with"],["british","How European empires later carved up Africa"],["inca","Another great empire unknown to most textbooks"]],
  legend:["Sundiata's childhood and miracles come from the oral epic, not from documents.","The size of Mansa Musa's caravan varies greatly between Arab sources."],
  sources:["D. T. Niane, Sundiata: An Epic of Old Mali","Michael Gomez, African Dominion (2018)","Nehemia Levtzion, Ancient Ghana and Mali (1973)"]},
 inca:{today:"The Inca road system is a UNESCO World Heritage site across six countries, Quechua is an official language in Peru and Bolivia, and the potato feeds billions. The conquest also shows how disease, more than weapons, decided the fate of the Americas.",
  question:"Can a society be advanced without writing or money?",
  thread:[["mongols","Another empire that rose in a single lifetime"],["rome","Roads as the backbone of an empire"],["mali","An empire built on gold"]],
  legend:["The stones turning into warriors for Pachacuti is Inca tradition.","Population figures for the empire are estimates, ranging widely."],
  sources:["Kim MacQuarrie, The Last Days of the Incas (2007)","Terence N. D'Altroy, The Incas (2002)"]},
 socrates:{today:"Every time a teacher answers a question with a question, or a journalist presses a politician to define a word, Socrates is in the room.",sources:["Plato, Apology, Crito and Phaedo","Stanford Encyclopedia of Philosophy: 'Socrates'"]},
 plato:{today:"Social media feeds, propaganda, the films The Matrix and The Truman Show: the cave is still the best image we have for living among shadows.",sources:["Plato, The Republic, Book VII","Stanford Encyclopedia of Philosophy: 'Plato'"]},
 aristotle:{today:"Modern psychology's research on habits and well-being keeps rediscovering Aristotle: character is built by repeated actions, and happiness is a way of living, not a feeling.",sources:["Aristotle, Nicomachean Ethics","Jonathan Barnes, Aristotle: A Very Short Introduction"]},
 confucius:{today:"The importance of education, exams and respect for elders across East Asia owes a great deal to Confucius — as do debates about how much a society should value harmony over individual dissent.",sources:["Confucius, The Analects","Stanford Encyclopedia of Philosophy: 'Confucius'"]},
 marcus:{today:"Cognitive behavioural therapy, one of the most widely used psychological therapies, was partly inspired by the Stoic idea Marcus wrote down every night: it is our judgments about events that disturb us.",sources:["Marcus Aurelius, Meditations (tr. Gregory Hays)","Donald Robertson, How to Think Like a Roman Emperor (2019)"]},
 augustine:{today:"The modern memoir, the idea of an inner self you can examine, and Western debates about free will and responsibility all run through Augustine.",sources:["Augustine, Confessions","Peter Brown, Augustine of Hippo: A Biography"]},
 ibnrushd:{today:"Debates about whether science and religion can coexist are as alive today as in 12th-century Córdoba. Ibn Rushd's answer — truth cannot contradict truth — is still a reference point.",sources:["Majid Fakhry, Averroes: His Life, Works and Influence (2001)","Stanford Encyclopedia of Philosophy: 'Ibn Rushd'"]},
 kierkegaard:{today:"Whenever someone says 'you have to find your own path', or talks about anxiety as part of freedom, they are speaking Kierkegaard.",sources:["Clare Carlisle, Philosopher of the Heart (2019)","Stanford Encyclopedia of Philosophy: 'Søren Kierkegaard'"]},
 dostoevsky:{today:"Would people trade freedom for comfort and security? The Grand Inquisitor's question is asked again with every debate about surveillance, algorithms and strong leaders.",sources:["Joseph Frank, Dostoevsky: A Writer in His Time (2009)","Dostoevsky, The Brothers Karamazov (tr. Pevear & Volokhonsky)"]},
 nietzsche:{today:"If no authority can tell us what is good, where do our values come from? Nietzsche's question sits under modern debates about meaning, self-creation and the 'post-truth' world.",sources:["Sue Prideaux, I Am Dynamite! (2018)","Stanford Encyclopedia of Philosophy: 'Friedrich Nietzsche'"]},
 camus:{today:"Camus's answer to a meaningless universe — not despair, but revolt, solidarity and joy in the present — is why The Plague became a bestseller again during the Covid-19 pandemic.",sources:["Robert Zaretsky, A Life Worth Living (2013)","Olivier Todd, Albert Camus: A Life","Stanford Encyclopedia of Philosophy: 'Albert Camus'"]}
};

/* ---------- Timeline challenges ---------- */
window.TIMELINES = {
 egypt:[[-3100,"Narmer unites the Two Lands"],[-2560,"The Great Pyramid is built"],[-1274,"Battle of Kadesh"],[-332,"Alexander enters Egypt"],[-30,"Death of Cleopatra"]],
 persia:[[-550,"Cyrus defeats the Medes"],[-539,"Babylon falls to Cyrus"],[-490,"Battle of Marathon"],[-480,"Xerxes burns Athens"],[-330,"Persepolis burns"]],
 rome:[[-509,"The Republic is founded"],[-216,"Cannae"],[-44,"Caesar is assassinated"],[313,"Christians win freedom of worship"],[476,"The last western emperor is deposed"]],
 china:[[-221,"Qin unifies China"],[-138,"Zhang Qian sets out west"],[690,"Wu Zetian rules as emperor"],[1405,"Zheng He's first voyage"],[1912,"The last emperor abdicates"]],
 caliphates:[[622,"The Hijra to Medina"],[711,"Tariq crosses into Spain"],[762,"Baghdad is founded"],[1099,"Crusaders take Jerusalem"],[1258,"The Mongols sack Baghdad"]],
 mongols:[[1206,"Temüjin becomes Genghis Khan"],[1227,"Genghis Khan dies"],[1241,"Battles of Legnica and Mohi"],[1279,"Kublai completes the conquest of China"],[1368,"The Yuan are driven out"]],
 british:[[1588,"The Spanish Armada"],[1757,"Plassey"],[1783,"The American colonies are lost"],[1851,"The Great Exhibition"],[1947,"Indian independence"]],
 mali:[[1235,"Kirina: Sundiata's victory"],[1324,"Mansa Musa's pilgrimage"],[1352,"Ibn Battuta visits Mali"],[1468,"Songhai takes Timbuktu"],[1591,"Battle of Tondibi"]],
 inca:[[1438,"Pachacuti takes power"],[1527,"Huayna Capac dies of smallpox"],[1532,"Cajamarca"],[1533,"Atahualpa is executed"],[1572,"The last Inca is executed"]]
};

/* ---------- Minds: big questions & idea web ---------- */
window.BIG_QUESTIONS = [
 {q:"Does life have a meaning?", ids:["kierkegaard","dostoevsky","nietzsche","camus"], blurb:"Four answers to the same silence: faith as a leap, love and freedom, values we create, and revolt."},
 {q:"What is a good life?", ids:["socrates","aristotle","confucius","marcus"], blurb:"Examine yourself, practise virtue, honour your relationships, master your judgments."},
 {q:"What can we really know?", ids:["socrates","plato","ibnrushd"], blurb:"From 'I know that I know nothing' to the world of Forms and the harmony of faith and reason."},
 {q:"Why do we do evil?", ids:["augustine","dostoevsky","nietzsche"], blurb:"A divided will, a freedom too heavy to carry, or a morality that needs rethinking?"},
 {q:"Faith or reason?", ids:["ibnrushd","augustine","kierkegaard"], blurb:"Two paths to one truth, faith seeking understanding, or a leap beyond all reason."}
];
window.IDEA_LINKS = [
 ["socrates","plato","influence","Teacher and student: Plato made Socrates the hero of almost all his dialogues."],
 ["plato","aristotle","influence","Twenty years as Plato's student — then a deep disagreement: the Forms are in things, not above them."],
 ["aristotle","ibnrushd","influence","Ibn Rushd spent decades explaining Aristotle and defending philosophy against its critics."],
 ["plato","augustine","influence","Augustine read Platonist philosophers before his conversion; they shaped his idea of God and the soul."],
 ["kierkegaard","camus","influence","Camus admired Kierkegaard's honesty about the absurd but called his leap of faith 'philosophical suicide'."],
 ["dostoevsky","nietzsche","influence","Nietzsche discovered Dostoevsky in 1887 and called him the only psychologist he had learned from."],
 ["dostoevsky","camus","influence","Camus wrote about Ivan Karamazov in his essays and adapted Demons for the stage in 1959."],
 ["nietzsche","camus","influence","Both start from the death of God. Nietzsche answers with new values; Camus with revolt and solidarity."],
 ["confucius","socrates","theme","Never in contact: near-contemporaries at two ends of Asia, both teaching through conversation and writing nothing."],
 ["kierkegaard","dostoevsky","theme","They never read each other, yet both put freedom, anxiety and faith at the centre of human life."],
 ["augustine","dostoevsky","theme","Both explore the divided will — why we desire what we know is wrong."],
 ["marcus","camus","theme","Thematic link: accepting what we cannot control, and still acting well."]
];
})();
window.EVENTS.push([1235,"Sundiata founds the Mali Empire"],[1324,"Mansa Musa's pilgrimage to Mecca"],[1438,"Pachacuti begins Inca expansion"],[1468,"Songhai takes Timbuktu"],[1532,"Pizarro captures Atahualpa at Cajamarca"],[1591,"Moroccan army defeats Songhai at Tondibi"]);
window.EVENTS.sort(function(a,b){return a[0]-b[0];});
