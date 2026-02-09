export const authors = [
  { id:"a1", name:"Ursula K. Le Guin" },
  { id:"a2", name:"J.K.Rowling" },
  { id:"a3", name:"Isaac Asimov" },
  { id:"a4", name:"Octavia E. Butler" },
  { id:"a5", name:"Haruki Murakami" },
  { id:"a6", name:"Agatha Christie" },
  { id:"a7", name:"George Orwell" },
  { id:"a8", name:"Madeline Miller" }
];

export const quotes = [
  { text:"It is good to have an end to journey toward; but it is the journey that matters, in the end.", author:"Ursula K. Le Guin" },
  { text:"The trouble with having an open mind is that people will insist on coming along and trying to put things in it.", author:"J.K.Rowling" },
  { text:"Violence is the last refuge of the incompetent.", author:"Isaac Asimov" },
  { text:"Kindness eases change. Love quiets fear.", author:"Octavia E. Butler" },
  { text:"Whatever it is you're seeking won't come in the form you're expecting.", author:"Haruki Murakami" }
];

// lengthLabel: short < 250 pages, medium 250–450, long > 450
export const books = [
  {
    id:"b1", title:"The Left Hand of Darkness", author:"Ursula K. Le Guin", genre:"science-fiction",
    pages:304, cover:"./image/book-1.jpg",
    synopsis:"A landmark exploration of gender and society on the icy planet Gethen.",
    prequels:[], sequels:["The Dispossessed"],
    reviews:[
      { user:"Kavi", rating:5, comment:"Deeply humane and mind-expanding." },
      { user:"Ishara", rating:4, comment:"Unique worldbuilding." }
    ]
  },
  {
    id:"b2", title:"Harry Potter", author:"J.K. Rowling", genre:"fantasy",
    pages:400, cover:"./image/book-2.jpg",
    synopsis:"In Discworld, belief itself shapes reality; a satire on religion and power.",
    prequels:["Pyramids"], sequels:["Hogfather"],
    reviews:[{ user:"Ruwan", rating:5, comment:"Hilarious and profound." }]
  },
  {
    id:"b3", title:"Foundation", author:"Isaac Asimov", genre:"science-fiction",
    pages:255, cover:"./image/book-3.jpg",
    synopsis:"Psychohistory predicts the fall of an empire and a plan to shorten the dark age.",
    prequels:["Prelude to Foundation"], sequels:["Foundation and Empire","Second Foundation"],
    reviews:[{ user:"Nimali", rating:4, comment:"Classic ideas." }]
  },
  {
    id:"b4", title:"Kindred", author:"Octavia E. Butler", genre:"historical",
    pages:288, cover:"./image/book-4.jpg",
    synopsis:"A modern Black woman is pulled back to a pre-Civil War plantation.",
    prequels:[], sequels:[],
    reviews:[{ user:"Jason", rating:5, comment:"Powerful and urgent." }]
  },
  {
    id:"b5", title:"Norwegian Wood", author:"Haruki Murakami", genre:"literary",
    pages:296, cover:"./image/book-5.jpg",
    synopsis:"A nostalgic story of love and loss set in 1960s Tokyo.",
    prequels:[], sequels:[],
    reviews:[{ user:"Anu", rating:4, comment:"Melancholic and beautiful." }]
  },
  {
    id:"b6", title:"Murder on the Orient Express", author:"Agatha Christie", genre:"mystery",
    pages:256, cover:"./image/book-6.jpg",
    synopsis:"Hercule Poirot must solve a locked‑room murder aboard a train.",
    prequels:[], sequels:["Death on the Nile"],
    reviews:[{ user:"Shehan", rating:5, comment:"Clever twist." }]
  },
  {
    id:"b7", title:"The Song of Achilles", author:"Madeline Miller", genre:"mythology",
    pages:416, cover:"./image/book-7.jpg",
    synopsis:"A lyrical retelling of Achilles and Patroclus.",
    prequels:[], sequels:[],
    reviews:[{ user:"Savi", rating:4, comment:"Gorgeous prose." }]
  },
  {
    id:"b8", title:"1984", author:"George Orwell", genre:"dystopian",
    pages:328, cover:"./image/book-8.jpg",
    synopsis:"A chilling vision of surveillance and control.",
    prequels:[], sequels:[],
    reviews:[{ user:"Mali", rating:5, comment:"Still relevant." }]
  },
  {
    id:"b9", title:"The Dispossessed", author:"Ursula K. Le Guin", genre:"science-fiction",
    pages:400, cover:"./image/book-9.jpg",
    synopsis:"A physicist bridges two contrasting societies in a tale of anarchism and utopia.",
    prequels:["The Left Hand of Darkness"], sequels:[],
    reviews:[{ user:"Niro", rating:4, comment:"Philosophical." }]
  },
  {
    id:"b10", title:"The Silmarillion", author:"J.R.R. Tolkien", genre:"fantasy",
    pages:480, cover:"./image/book-10.jpg",
    synopsis:"Epic myths of Middle‑earth’s First Age.",
    prequels:[], sequels:["The Lord of the Rings"],
    reviews:[{ user:"Ranga", rating:4, comment:"Dense but rewarding." }]
  }
].map(b => ({...b, length: b.pages < 250 ? "short" : (b.pages <= 450 ? "medium" : "long")}));