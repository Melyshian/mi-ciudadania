// Datos de los 50 estados de EE. UU. vigentes el 18 de diciembre de 2026:
// capital, gobernador(a) actual y los 2 senadores federales actuales de cada estado.
// Son los titulares EN diciembre de 2026 (después de las elecciones de noviembre
// de 2026, pero antes de las tomas de posesión de enero de 2027).
//
// Fuentes consultadas el 18 de diciembre de 2026:
// - Senadores: U.S. Senate, lista oficial de senadores del 119.º Congreso
//   https://www.senate.gov/senators/index.htm
// - Gobernadores: National Governors Association (NGA), gobernadores actuales
//   https://www.nga.org/governors/
// - Capitales: Ballotpedia, "List of capitals in the United States"
//   https://ballotpedia.org/List_of_capitals_in_the_United_States
//
// AVISO: varios cargos cambian en enero de 2027, cuando asumen los ganadores
// de las elecciones de noviembre de 2026 (senadores el 3 de enero de 2027 y
// gobernadores en las fechas de toma de posesión de cada estado). Hay que
// revisar y actualizar esta lista en enero de 2027.
//
// Cómo actualizar: busca el estado en la lista de abajo y edita el nombre
// entre comillas. Por ejemplo, para cambiar un gobernador, reemplaza el
// texto que va después de gobernador: por el nombre nuevo, siempre entre
// comillas dobles. No borres las comas ni las llaves.
window.ESTADOS = [
  { codigo: "AL", nombre: "Alabama", capital: "Montgomery", gobernador: "Kay Ivey", senadores: ["Katie Boyd Britt", "Tommy Tuberville"] },
  { codigo: "AK", nombre: "Alaska", capital: "Juneau", gobernador: "Jonathan Kreiss-Tomkins", senadores: ["Lisa Murkowski", "Dan Sullivan"] },
  { codigo: "AZ", nombre: "Arizona", capital: "Phoenix", gobernador: "Katie Hobbs", senadores: ["Ruben Gallego", "Mark Kelly"] },
  { codigo: "AR", nombre: "Arkansas", capital: "Little Rock", gobernador: "Sarah Huckabee Sanders", senadores: ["John Boozman", "Tom Cotton"] },
  { codigo: "CA", nombre: "California", capital: "Sacramento", gobernador: "Gavin Newsom", senadores: ["Alex Padilla", "Adam B. Schiff"] },
  { codigo: "CO", nombre: "Colorado", capital: "Denver", gobernador: "Jared Polis", senadores: ["Michael F. Bennet", "John W. Hickenlooper"] },
  { codigo: "CT", nombre: "Connecticut", capital: "Hartford", gobernador: "Ned Lamont", senadores: ["Richard Blumenthal", "Christopher Murphy"] },
  { codigo: "DE", nombre: "Delaware", capital: "Dover", gobernador: "Matt Meyer", senadores: ["Lisa Blunt Rochester", "Christopher A. Coons"] },
  { codigo: "FL", nombre: "Florida", capital: "Tallahassee", gobernador: "Ron DeSantis", senadores: ["Ashley Moody", "Rick Scott"] },
  { codigo: "GA", nombre: "Georgia", capital: "Atlanta", gobernador: "Brian Kemp", senadores: ["Jon Ossoff", "Raphael G. Warnock"] },
  { codigo: "HI", nombre: "Hawaii", capital: "Honolulu", gobernador: "Josh Green", senadores: ["Mazie K. Hirono", "Brian Schatz"] },
  { codigo: "ID", nombre: "Idaho", capital: "Boise", gobernador: "Brad Little", senadores: ["Mike Crapo", "James E. Risch"] },
  { codigo: "IL", nombre: "Illinois", capital: "Springfield", gobernador: "JB Pritzker", senadores: ["Tammy Duckworth", "Richard J. Durbin"] },
  { codigo: "IN", nombre: "Indiana", capital: "Indianapolis", gobernador: "Mike Braun", senadores: ["Jim Banks", "Todd Young"] },
  { codigo: "IA", nombre: "Iowa", capital: "Des Moines", gobernador: "Kim Reynolds", senadores: ["Joni Ernst", "Chuck Grassley"] },
  { codigo: "KS", nombre: "Kansas", capital: "Topeka", gobernador: "Laura Kelly", senadores: ["Roger Marshall", "Jerry Moran"] },
  { codigo: "KY", nombre: "Kentucky", capital: "Frankfort", gobernador: "Andy Beshear", senadores: ["Mitch McConnell", "Rand Paul"] },
  { codigo: "LA", nombre: "Louisiana", capital: "Baton Rouge", gobernador: "Jeff Landry", senadores: ["Bill Cassidy", "John Kennedy"] },
  { codigo: "ME", nombre: "Maine", capital: "Augusta", gobernador: "Janet Mills", senadores: ["Susan M. Collins", "Angus S. King Jr."] },
  { codigo: "MD", nombre: "Maryland", capital: "Annapolis", gobernador: "Wes Moore", senadores: ["Angela D. Alsobrooks", "Chris Van Hollen"] },
  { codigo: "MA", nombre: "Massachusetts", capital: "Boston", gobernador: "Maura Healey", senadores: ["Edward J. Markey", "Elizabeth Warren"] },
  { codigo: "MI", nombre: "Michigan", capital: "Lansing", gobernador: "Gretchen Whitmer", senadores: ["Gary C. Peters", "Elissa Slotkin"] },
  { codigo: "MN", nombre: "Minnesota", capital: "St. Paul", gobernador: "Tim Walz", senadores: ["Amy Klobuchar", "Tina Smith"] },
  { codigo: "MS", nombre: "Mississippi", capital: "Jackson", gobernador: "Tate Reeves", senadores: ["Cindy Hyde-Smith", "Roger F. Wicker"] },
  { codigo: "MO", nombre: "Missouri", capital: "Jefferson City", gobernador: "Mike Kehoe", senadores: ["Josh Hawley", "Eric Schmitt"] },
  { codigo: "MT", nombre: "Montana", capital: "Helena", gobernador: "Greg Gianforte", senadores: ["Steve Daines", "Tim Sheehy"] },
  { codigo: "NE", nombre: "Nebraska", capital: "Lincoln", gobernador: "Jim Pillen", senadores: ["Deb Fischer", "Pete Ricketts"] },
  { codigo: "NV", nombre: "Nevada", capital: "Carson City", gobernador: "Joe Lombardo", senadores: ["Catherine Cortez Masto", "Jacky Rosen"] },
  { codigo: "NH", nombre: "New Hampshire", capital: "Concord", gobernador: "Kelly Ayotte", senadores: ["Margaret Wood Hassan", "Jeanne Shaheen"] },
  { codigo: "NJ", nombre: "New Jersey", capital: "Trenton", gobernador: "Mikie Sherrill", senadores: ["Cory A. Booker", "Andy Kim"] },
  { codigo: "NM", nombre: "New Mexico", capital: "Santa Fe", gobernador: "Michelle Lujan Grisham", senadores: ["Martin Heinrich", "Ben Ray Luján"] },
  { codigo: "NY", nombre: "New York", capital: "Albany", gobernador: "Kathy Hochul", senadores: ["Kirsten E. Gillibrand", "Charles E. Schumer"] },
  { codigo: "NC", nombre: "North Carolina", capital: "Raleigh", gobernador: "Josh Stein", senadores: ["Ted Budd", "Thom Tillis"] },
  { codigo: "ND", nombre: "North Dakota", capital: "Bismarck", gobernador: "Kelly Armstrong", senadores: ["Kevin Cramer", "John Hoeven"] },
  { codigo: "OH", nombre: "Ohio", capital: "Columbus", gobernador: "Mike DeWine", senadores: ["Sherrod Brown", "Bernie Moreno"] },
  { codigo: "OK", nombre: "Oklahoma", capital: "Oklahoma City", gobernador: "Kevin Stitt", senadores: ["Kevin Hern", "James Lankford"] },
  { codigo: "OR", nombre: "Oregon", capital: "Salem", gobernador: "Tina Kotek", senadores: ["Jeff Merkley", "Ron Wyden"] },
  { codigo: "PA", nombre: "Pennsylvania", capital: "Harrisburg", gobernador: "Josh Shapiro", senadores: ["John Fetterman", "David McCormick"] },
  { codigo: "RI", nombre: "Rhode Island", capital: "Providence", gobernador: "Dan McKee", senadores: ["Jack Reed", "Sheldon Whitehouse"] },
  { codigo: "SC", nombre: "South Carolina", capital: "Columbia", gobernador: "Henry McMaster", senadores: ["Darline Graham", "Tim Scott"] },
  { codigo: "SD", nombre: "South Dakota", capital: "Pierre", gobernador: "Larry Rhoden", senadores: ["Mike Rounds", "John Thune"] },
  { codigo: "TN", nombre: "Tennessee", capital: "Nashville", gobernador: "Bill Lee", senadores: ["Marsha Blackburn", "Bill Hagerty"] },
  { codigo: "TX", nombre: "Texas", capital: "Austin", gobernador: "Greg Abbott", senadores: ["John Cornyn", "Ted Cruz"] },
  { codigo: "UT", nombre: "Utah", capital: "Salt Lake City", gobernador: "Spencer Cox", senadores: ["John R. Curtis", "Mike Lee"] },
  { codigo: "VT", nombre: "Vermont", capital: "Montpelier", gobernador: "Phil Scott", senadores: ["Bernard Sanders", "Peter Welch"] },
  { codigo: "VA", nombre: "Virginia", capital: "Richmond", gobernador: "Abigail Spanberger", senadores: ["Tim Kaine", "Mark R. Warner"] },
  { codigo: "WA", nombre: "Washington", capital: "Olympia", gobernador: "Bob Ferguson", senadores: ["Maria Cantwell", "Patty Murray"] },
  { codigo: "WV", nombre: "West Virginia", capital: "Charleston", gobernador: "Patrick Morrisey", senadores: ["Shelley Moore Capito", "James C. Justice"] },
  { codigo: "WI", nombre: "Wisconsin", capital: "Madison", gobernador: "Tony Evers", senadores: ["Tammy Baldwin", "Ron Johnson"] },
  { codigo: "WY", nombre: "Wyoming", capital: "Cheyenne", gobernador: "Mark Gordon", senadores: ["John Barrasso", "Cynthia M. Lummis"] }
];
