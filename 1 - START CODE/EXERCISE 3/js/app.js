const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

//
// Get a random color among the list of available colors
//
function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

//
// Create a new card
//
function createCard() {
 
  const color = randomColor();
  // 1 - Random color for card
  const card = document.createElement("div");
  card.className = "card";
  card.style.backgroundColor = color;
  card.style.padding = "15px";
  card.style.margin = "10px";
  card.style.borderRadius = "5px";
  card.style.color = color === "black" ? "white" : "black";
  // 2 - Set card text
  const cardText = document.createElement("div");
  cardText.textContent = "Card Text";
  card.appendChild(cardText);

  // 3 - Set card footer
  const cardFooter = document.createElement("div");
  cardFooter.className = "card-footer";
  card.appendChild(cardFooter);

  //  4 - Manage footer buttonas
  const btnDelete = document.createElement("button");
  btnDelete.textContent = "Delete";

  // 5 - Add card to containers 
  document.getElementById("container").appendChild(card);
  
}


//--------------------------------------------------
// Code Start
//--------------------------------------------------

const btnCreate = document.querySelector('#create');
btnCreate.addEventListener('click', createCard);


