// Mi Ciudadanía 💖 — Preguntas oficiales de cívica USCIS 2025 (lista M-1778)
// Datos al 18 de diciembre de 2026. Fuente: uscis.gov/citizenship
// CÓMO ACTUALIZAR: cuando cambie un cargo federal (ej. enero de 2027),
// edita solo el nombre entre comillas en CARGOS_FEDERALES y guarda.
// Las respuestas que dependen del estado (capital, gobernador, senador)
// salen de estados.js según el estado elegido arriba en la página.
// Cada pregunta lleva UNA respuesta corta para memorizar; USCIS acepta
// también otras respuestas correctas de su lista oficial.
window.CARGOS_FEDERALES = {
  presidente: "Donald J. Trump",
  vicepresidente: "JD Vance",
  speaker: "Mike Johnson",
  chiefJustice: "John Roberts"
};
// tipo: la respuesta se completa sola (estado elegido o cargo federal).
window.PREGUNTAS = [
 {
  "n": 1,
  "q": "What is the form of government of the United States?",
  "a": "Republic",
  "alt": ["Federal republic", "Constitution-based federal republic"]
 },
 {
  "n": 2,
  "q": "What is the supreme law of the land?",
  "a": "U.S. Constitution",
  "alt": ["Constitution", "The Constitution"]
 },
 {
  "n": 3,
  "q": "Name one thing the U.S. Constitution does.",
  "a": "Forms the government",
  "alt": ["Defines the government", "Protects basic rights"]
 },
 {
  "n": 4,
  "q": "The U.S. Constitution starts with the words “We the People.” What does “We the People” mean?",
  "a": "Self-government"
 },
 {
  "n": 5,
  "q": "How are changes made to the U.S. Constitution?",
  "a": "Amendments",
  "alt": ["Amendment", "The amendment process"]
 },
 {
  "n": 6,
  "q": "What does the Bill of Rights protect?",
  "a": "Basic rights",
  "alt": ["The basic rights of Americans", "The rights of Americans"]
 },
 {
  "n": 7,
  "q": "How many amendments does the U.S. Constitution have?",
  "a": "27",
  "alt": ["Twenty-seven"]
 },
 {
  "n": 8,
  "q": "Why is the Declaration of Independence important?",
  "a": "It says America is free from British control"
 },
 {
  "n": 9,
  "q": "What founding document said the American colonies were free from Britain?",
  "a": "Declaration of Independence"
 },
 {
  "n": 10,
  "q": "Name two important ideas from the Declaration of Independence and the U.S. Constitution.",
  "a": "Equality"
 },
 {
  "n": 11,
  "q": "The words “Life, Liberty, and the pursuit of Happiness” are in what founding document?",
  "a": "Declaration of Independence"
 },
 {
  "n": 12,
  "q": "What is the economic system of the United States?",
  "a": "Capitalism"
 },
 {
  "n": 13,
  "q": "What is the rule of law?",
  "a": "Everyone must follow the law",
  "alt": ["Everyone follows the law", "No one is above the law"]
 },
 {
  "n": 14,
  "q": "Many documents influenced the U.S. Constitution. Name one.",
  "a": "Declaration of Independence"
 },
 {
  "n": 15,
  "q": "There are three branches of government. Why?",
  "a": "Checks and balances",
  "alt": ["So one part does not become too powerful"]
 },
 {
  "n": 16,
  "q": "Name the three branches of government.",
  "a": "Legislative, executive, and judicial",
  "alt": ["Legislative executive judicial"]
 },
 {
  "n": 17,
  "q": "The President of the United States is in charge of which branch of government?",
  "a": "Executive branch"
 },
 {
  "n": 18,
  "q": "What part of the federal government writes laws?",
  "a": "Congress",
  "alt": ["U.S. Congress"]
 },
 {
  "n": 19,
  "q": "What are the two parts of the U.S. Congress?",
  "a": "Senate and House",
  "alt": ["Senate and House of Representatives", "The Senate and the House"]
 },
 {
  "n": 20,
  "q": "Name one power of the U.S. Congress.",
  "a": "Writes laws"
 },
 {
  "n": 21,
  "q": "How many U.S. senators are there?",
  "a": "100",
  "alt": ["One hundred"]
 },
 {
  "n": 22,
  "q": "How long is a term for a U.S. senator?",
  "a": "6 years",
  "alt": ["Six years", "Six"]
 },
 {
  "n": 23,
  "q": "Who is one of your state's U.S. senators now?",
  "tipo": "senador"
 },
 {
  "n": 24,
  "q": "How many voting members are in the House of Representatives?",
  "a": "435",
  "alt": ["Four hundred thirty-five"]
 },
 {
  "n": 25,
  "q": "How long is a term for a member of the House of Representatives?",
  "a": "2 years",
  "alt": ["Two years", "Two"]
 },
 {
  "n": 26,
  "q": "Why do U.S. representatives serve shorter terms than U.S. senators?",
  "a": "To more closely follow public opinion",
  "alt": ["To follow public opinion"]
 },
 {
  "n": 27,
  "q": "How many senators does each state have?",
  "a": "2",
  "alt": ["Two"]
 },
 {
  "n": 28,
  "q": "Why does each state have two senators?",
  "a": "Equal representation"
 },
 {
  "n": 29,
  "q": "Name your U.S. representative.",
  "tipo": "representante"
 },
 {
  "n": 30,
  "q": "What is the name of the Speaker of the House of Representatives now?",
  "tipo": "speaker"
 },
 {
  "n": 31,
  "q": "Who does a U.S. senator represent?",
  "a": "Citizens of their state",
  "alt": ["People of their state"]
 },
 {
  "n": 32,
  "q": "Who elects U.S. senators?",
  "a": "Citizens from their state",
  "alt": ["People from their state"]
 },
 {
  "n": 33,
  "q": "Who does a member of the House of Representatives represent?",
  "a": "Citizens in their district",
  "alt": ["People in their district"]
 },
 {
  "n": 34,
  "q": "Who elects members of the House of Representatives?",
  "a": "Citizens from their district",
  "alt": ["People from their district"]
 },
 {
  "n": 35,
  "q": "Some states have more representatives than other states. Why?",
  "a": "Because of the state's population",
  "alt": ["State population"]
 },
 {
  "n": 36,
  "q": "The President of the United States is elected for how many years?",
  "a": "4 years",
  "alt": ["Four years", "Four"]
 },
 {
  "n": 37,
  "q": "The President of the United States can serve only two terms. Why?",
  "a": "22nd Amendment",
  "alt": ["Because of the 22nd Amendment", "Twenty-second Amendment"]
 },
 {
  "n": 38,
  "q": "What is the name of the President of the United States now?",
  "tipo": "presidente"
 },
 {
  "n": 39,
  "q": "What is the name of the Vice President of the United States now?",
  "tipo": "vicepresidente"
 },
 {
  "n": 40,
  "q": "If the president can no longer serve, who becomes president?",
  "a": "Vice President",
  "alt": ["The Vice President"]
 },
 {
  "n": 41,
  "q": "Name one power of the president.",
  "a": "Signs bills",
  "alt": ["Signs bills into law"]
 },
 {
  "n": 42,
  "q": "Who is Commander in Chief of the U.S. military?",
  "a": "The President"
 },
 {
  "n": 43,
  "q": "Who signs bills to become laws?",
  "a": "The President"
 },
 {
  "n": 44,
  "q": "Who vetoes bills?",
  "a": "The President"
 },
 {
  "n": 45,
  "q": "Who appoints federal judges?",
  "a": "The President"
 },
 {
  "n": 46,
  "q": "The executive branch has many parts. Name one.",
  "a": "President",
  "alt": ["The President"]
 },
 {
  "n": 47,
  "q": "What does the President's Cabinet do?",
  "a": "Advises the President"
 },
 {
  "n": 48,
  "q": "What are two Cabinet-level positions?",
  "a": "Attorney General"
 },
 {
  "n": 49,
  "q": "Why is the Electoral College important?",
  "a": "It decides who is elected president",
  "alt": ["Elects the president", "It elects the president", "Electoral College"]
 },
 {
  "n": 50,
  "q": "What is one part of the judicial branch?",
  "a": "Supreme Court",
  "alt": ["U.S. Supreme Court"]
 },
 {
  "n": 51,
  "q": "What does the judicial branch do?",
  "a": "Reviews laws"
 },
 {
  "n": 52,
  "q": "What is the highest court in the United States?",
  "a": "Supreme Court",
  "alt": ["U.S. Supreme Court"]
 },
 {
  "n": 53,
  "q": "How many seats are on the Supreme Court?",
  "a": "9",
  "alt": ["Nine"]
 },
 {
  "n": 54,
  "q": "How many Supreme Court justices are usually needed to decide a case?",
  "a": "5",
  "alt": ["Five"]
 },
 {
  "n": 55,
  "q": "How long do Supreme Court justices serve?",
  "a": "Life",
  "alt": ["For life", "Until they retire"]
 },
 {
  "n": 56,
  "q": "Supreme Court justices serve for life. Why?",
  "a": "To be independent"
 },
 {
  "n": 57,
  "q": "Who is the Chief Justice of the United States now?",
  "tipo": "chiefJustice"
 },
 {
  "n": 58,
  "q": "Name one power that is only for the federal government.",
  "a": "Print paper money",
  "alt": ["Print money", "Coin money"]
 },
 {
  "n": 59,
  "q": "Name one power that is only for the states.",
  "a": "Education",
  "alt": ["Provide schooling and education", "Provide education"]
 },
 {
  "n": 60,
  "q": "What is the purpose of the 10th Amendment?",
  "a": "Powers not given to the federal government belong to the states or to the people",
  "alt": ["The states or the people"]
 },
 {
  "n": 61,
  "q": "Who is the governor of your state now?",
  "tipo": "gobernador"
 },
 {
  "n": 62,
  "q": "What is the capital of your state?",
  "tipo": "capital"
 },
 {
  "n": 63,
  "q": "There are four amendments to the U.S. Constitution about who can vote. Describe one of them.",
  "a": "18 and older",
  "alt": ["Citizens eighteen and older ", "Citizens 18 and older", "Eighteen and older"]
 },
 {
  "n": 64,
  "q": "Who can vote in federal elections, run for federal office, and serve on a jury in the United States?",
  "a": "Citizens",
  "alt": ["U.S. citizens"]
 },
 {
  "n": 65,
  "q": "What are three rights of everyone living in the United States?",
  "a": "Freedom of speech",
  "alt": ["Freedom of expression", "Free speech"]
 },
 {
  "n": 66,
  "q": "What do we show loyalty to when we say the Pledge of Allegiance?",
  "a": "USA",
  "alt": ["The United States", "US", "America"]
 },
 {
  "n": 67,
  "q": "Name two promises that new citizens make in the Oath of Allegiance.",
  "a": "Give up loyalty to other countries"
 },
 {
  "n": 68,
  "q": "How can people become United States citizens?",
  "a": "Born in the United States",
  "alt": ["Be born in the United States, under the conditions set by the 14th Amendment"]
 },
 {
  "n": 69,
  "q": "What are two examples of civic participation in the United States?",
  "a": "Vote",
  "alt": ["Voting"]
 },
 {
  "n": 70,
  "q": "What is one way Americans can serve their country?",
  "a": "Vote",
  "alt": ["Voting"]
 },
 {
  "n": 71,
  "q": "Why is it important to pay federal taxes?",
  "a": "Required by law"
 },
 {
  "n": 72,
  "q": "It is important for all men age 18 through 25 to register for the Selective Service. Name one reason why.",
  "a": "Required by law"
 },
 {
  "n": 73,
  "q": "The colonists came to America for many reasons. Name one.",
  "a": "Freedom",
  "alt": ["Liberty"]
 },
 {
  "n": 74,
  "q": "Who lived in America before the Europeans arrived?",
  "a": "Native Americans",
  "alt": ["American Indians", "American Indian"]
 },
 {
  "n": 75,
  "q": "What group of people was taken and sold as slaves?",
  "a": "Africans",
  "alt": ["Enslaved Africans", "African slaves"]
 },
 {
  "n": 76,
  "q": "What war did the Americans fight to win independence from Britain?",
  "a": "American Revolution",
  "alt": ["Revolutionary War"]
 },
 {
  "n": 77,
  "q": "Name one reason why the Americans declared independence from Britain.",
  "a": "High taxes"
 },
 {
  "n": 78,
  "q": "Who wrote the Declaration of Independence?",
  "a": "Thomas Jefferson",
  "alt": ["Jefferson"]
 },
 {
  "n": 79,
  "q": "When was the Declaration of Independence adopted?",
  "a": "July 4, 1776",
  "alt": ["July fourth 1776", "4th of July 1776"]
 },
 {
  "n": 80,
  "q": "The American Revolution had many important events. Name one.",
  "a": "Bunker Hill"
 },
 {
  "n": 81,
  "q": "There were 13 original states. Name five.",
  "a": "New Hampshire"
 },
 {
  "n": 82,
  "q": "What founding document was written in 1787?",
  "a": "U.S. Constitution",
  "alt": ["Constitution", "The Constitution"]
 },
 {
  "n": 83,
  "q": "The Federalist Papers supported the passage of the U.S. Constitution. Name one of the writers.",
  "a": "James Madison",
  "alt": ["Madison"]
 },
 {
  "n": 84,
  "q": "Why were the Federalist Papers important?",
  "a": "They helped people understand the U.S. Constitution",
  "alt": ["Explained the Constitution"]
 },
 {
  "n": 85,
  "q": "Benjamin Franklin is famous for many things. Name one.",
  "a": "Free public libraries",
  "alt": ["Founded the first free public libraries"]
 },
 {
  "n": 86,
  "q": "George Washington is famous for many things. Name one.",
  "a": "Father of Our Country"
 },
 {
  "n": 87,
  "q": "Thomas Jefferson is famous for many things. Name one.",
  "a": "Writer of the Declaration of Independence"
 },
 {
  "n": 88,
  "q": "James Madison is famous for many things. Name one.",
  "a": "Father of the Constitution"
 },
 {
  "n": 89,
  "q": "Alexander Hamilton is famous for many things. Name one.",
  "a": "First Secretary of the Treasury"
 },
 {
  "n": 90,
  "q": "What territory did the United States buy from France in 1803?",
  "a": "Louisiana",
  "alt": ["Louisiana Territory"]
 },
 {
  "n": 91,
  "q": "Name one war fought by the United States in the 1800s.",
  "a": "War of 1812"
 },
 {
  "n": 92,
  "q": "Name the U.S. war between the North and the South.",
  "a": "Civil War",
  "alt": ["The Civil War"]
 },
 {
  "n": 93,
  "q": "The Civil War had many important events. Name one.",
  "a": "Fort Sumter"
 },
 {
  "n": 94,
  "q": "Abraham Lincoln is famous for many things. Name one.",
  "a": "Freed the slaves"
 },
 {
  "n": 95,
  "q": "What did the Emancipation Proclamation do?",
  "a": "Freed the slaves"
 },
 {
  "n": 96,
  "q": "What U.S. war ended slavery?",
  "a": "Civil War",
  "alt": ["The Civil War"]
 },
 {
  "n": 97,
  "q": "What amendment says all persons born or naturalized in the United States,",
  "a": "14th Amendment",
  "alt": ["Fourteenth Amendment"]
 },
 {
  "n": 98,
  "q": "When did all men get the right to vote?",
  "a": "After the Civil War"
 },
 {
  "n": 99,
  "q": "Name one leader of the women's rights movement in the 1800s.",
  "a": "Susan B. Anthony"
 },
 {
  "n": 100,
  "q": "Name one war fought by the United States in the 1900s.",
  "a": "World War I",
  "alt": ["WWI", "First World War"]
 },
 {
  "n": 101,
  "q": "Why did the United States enter World War I?",
  "a": "Because Germany attacked U.S. ships"
 },
 {
  "n": 102,
  "q": "When did all women get the right to vote?",
  "a": "1920",
  "alt": ["Nineteen twenty"]
 },
 {
  "n": 103,
  "q": "What was the Great Depression?",
  "a": "Longest economic recession in modern history",
  "alt": ["Long economic recession"]
 },
 {
  "n": 104,
  "q": "When did the Great Depression start?",
  "a": "The Great Crash"
 },
 {
  "n": 105,
  "q": "Who was president during the Great Depression and World War II?",
  "a": "Franklin Roosevelt",
  "alt": ["Roosevelt", "Franklin D. Roosevelt", "FDR"]
 },
 {
  "n": 106,
  "q": "Why did the United States enter World War II?",
  "a": "Pearl Harbor"
 },
 {
  "n": 107,
  "q": "Dwight Eisenhower is famous for many things. Name one.",
  "a": "General during World War II",
  "alt": ["General in World War II"]
 },
 {
  "n": 108,
  "q": "Who was the United States' main rival during the Cold War?",
  "a": "Soviet Union",
  "alt": ["The Soviet Union", "USSR"]
 },
 {
  "n": 109,
  "q": "During the Cold War, what was one main concern of the United States?",
  "a": "Communism"
 },
 {
  "n": 110,
  "q": "Why did the United States enter the Korean War?",
  "a": "To stop the spread of communism",
  "alt": ["Stop communism"]
 },
 {
  "n": 111,
  "q": "Why did the United States enter the Vietnam War?",
  "a": "To stop the spread of communism",
  "alt": ["Stop communism"]
 },
 {
  "n": 112,
  "q": "What did the civil rights movement do?",
  "a": "End racial discrimination",
  "alt": ["Fought to end racial discrimination"]
 },
 {
  "n": 113,
  "q": "Martin Luther King, Jr. is famous for many things. Name one.",
  "a": "Civil rights",
  "alt": ["Fought for civil rights"]
 },
 {
  "n": 114,
  "q": "Why did the United States enter the Persian Gulf War?",
  "a": "To force the Iraqi military from Kuwait",
  "alt": ["Force Iraq from Kuwait"]
 },
 {
  "n": 115,
  "q": "What major event happened on September 11, 2001 in the United States?",
  "a": "Terrorists attacked the United States",
  "alt": ["Terrorist attack"]
 },
 {
  "n": 116,
  "q": "Name one U.S. military conflict after the September 11, 2001 attacks.",
  "a": "War on Terror"
 },
 {
  "n": 117,
  "q": "Name one American Indian tribe in the United States.",
  "a": "Apache"
 },
 {
  "n": 118,
  "q": "Name one example of an American innovation.",
  "a": "Light bulb"
 },
 {
  "n": 119,
  "q": "What is the capital of the United States?",
  "a": "Washington, D.C.",
  "alt": ["Washington, D.C", "Washington DC", "District of Columbia"]
 },
 {
  "n": 120,
  "q": "Where is the Statue of Liberty?",
  "a": "New York City",
  "alt": ["New York", "NYC"]
 },
 {
  "n": 121,
  "q": "Why does the flag have 13 stripes?",
  "a": "13 original colonies",
  "alt": ["13 colonies", "Thirteen original colonies", "Thirteen colonies"]
 },
 {
  "n": 122,
  "q": "Why does the flag have 50 stars?",
  "a": "One star for each state",
  "alt": ["One for each state", "One star for each state in the Union", "50 stars"]
 },
 {
  "n": 123,
  "q": "What is the name of the national anthem?",
  "a": "The Star-Spangled Banner",
  "alt": ["Star-Spangled Banner", "The national anthem"]
 },
 {
  "n": 124,
  "q": "The Nation's first motto was “E Pluribus Unum.” What does that mean?",
  "a": "Out of many, one",
  "alt": ["E pluribus unum"]
 },
 {
  "n": 125,
  "q": "What is Independence Day?",
  "a": "A holiday to celebrate U.S. independence",
  "alt": ["Celebrates U.S. independence"]
 },
 {
  "n": 126,
  "q": "Name three national U.S. holidays.",
  "a": "New Year's Day"
 },
 {
  "n": 127,
  "q": "What is Memorial Day?",
  "a": "A holiday to honor soldiers who died in military service",
  "alt": ["Honors fallen soldiers"]
 },
 {
  "n": 128,
  "q": "What is Veterans Day?",
  "a": "A holiday to honor people in the U.S. military",
  "alt": ["Honors the military"]
 }
];
