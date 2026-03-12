(() => {

const recipes = [
{
id:1,
title:"Spaghetti Carbonara",
time:25,
difficulty:"easy",
description:"Classic creamy pasta.",
ingredients:["spaghetti","egg","cheese","pepper"],
steps:["Boil pasta","Mix sauce","Combine"],
category:"pasta"
},

{
id:2,
title:"Chicken Tikka Masala",
time:45,
difficulty:"medium",
description:"Indian curry dish.",
ingredients:["chicken","tomato","spices"],
steps:["Cook chicken","Prepare sauce","Combine"],
category:"curry"
},

{
id:3,
title:"Greek Salad",
time:15,
difficulty:"easy",
description:"Fresh vegetable salad.",
ingredients:["tomato","cucumber","feta"],
steps:["Chop vegetables","Mix","Serve"],
category:"salad"
},

{
id:4,
title:"Beef Wellington",
time:120,
difficulty:"hard",
description:"Beef wrapped in pastry.",
ingredients:["beef","mushroom","pastry"],
steps:["Prepare beef","Wrap","Bake"],
category:"meat"
}
];

let currentFilter = "all";
let currentSort = "none";
let searchQuery = "";

let favorites =
JSON.parse(localStorage.getItem("recipeFavorites")) || [];

const recipeContainer = document.querySelector("#recipe-container");
const filterButtons = document.querySelectorAll("[data-filter]");
const sortButtons = document.querySelectorAll("[data-sort]");
const searchInput = document.querySelector("#search-input");
const clearSearch = document.querySelector("#clear-search");
const recipeCounter = document.querySelector("#recipe-counter");

const createRecipeCard = (recipe) => {

const isFavorite = favorites.includes(recipe.id);

return `
<div class="recipe-card">

<h3>${recipe.title}</h3>

<button
class="favorite-btn ${isFavorite ? "favorite":""}"
data-recipe-id="${recipe.id}"
>
♥
</button>

<p>${recipe.description}</p>

<div class="recipe-meta">
⏱️ ${recipe.time} min | ${recipe.difficulty}
</div>

</div>
`;

};

const renderRecipes = (list) => {

recipeContainer.innerHTML =
list.map(createRecipeCard).join("");

};

const applySearch = (recipes, query) => {

if(!query) return recipes;

const q = query.toLowerCase();

return recipes.filter(recipe => {

const titleMatch =
recipe.title.toLowerCase().includes(q);

const ingredientMatch =
recipe.ingredients.some(i =>
i.toLowerCase().includes(q)
);

return titleMatch || ingredientMatch;

});

};

const applyFilter = (recipes, filter) => {

switch(filter){

case "easy":
return recipes.filter(r => r.difficulty==="easy");

case "medium":
return recipes.filter(r => r.difficulty==="medium");

case "hard":
return recipes.filter(r => r.difficulty==="hard");

case "quick":
return recipes.filter(r => r.time<=30);

case "favorites":
return recipes.filter(r =>
favorites.includes(r.id)
);

default:
return recipes;

}

};

const applySort = (recipes, sort) => {

const copy = [...recipes];

switch(sort){

case "name":
return copy.sort((a,b)=>
a.title.localeCompare(b.title)
);

case "time":
return copy.sort((a,b)=>
a.time - b.time
);

default:
return copy;

}

};

const updateCounter = (visible,total) => {

recipeCounter.textContent =
`Showing ${visible} of ${total} recipes`;

};

const updateDisplay = () => {

let result = recipes;

result = applySearch(result, searchQuery);
result = applyFilter(result, currentFilter);
result = applySort(result, currentSort);

updateCounter(result.length, recipes.length);

renderRecipes(result);

};

const toggleFavorite = (id) => {

if(favorites.includes(id)){

favorites =
favorites.filter(f => f !== id);

}else{

favorites.push(id);

}

localStorage.setItem(
"recipeFavorites",
JSON.stringify(favorites)
);

updateDisplay();

};

recipeContainer.addEventListener("click", (e)=>{

if(e.target.classList.contains("favorite-btn")){

const id =
Number(e.target.dataset.recipeId);

toggleFavorite(id);

}

});

filterButtons.forEach(btn=>{

btn.addEventListener("click", ()=>{

currentFilter = btn.dataset.filter;

updateDisplay();

});

});

sortButtons.forEach(btn=>{

btn.addEventListener("click", ()=>{

currentSort = btn.dataset.sort;

updateDisplay();

});

});

let debounceTimer;

searchInput.addEventListener("input", ()=>{

clearTimeout(debounceTimer);

debounceTimer = setTimeout(()=>{

searchQuery = searchInput.value;

updateDisplay();

},300);

});

clearSearch.addEventListener("click", ()=>{

searchInput.value = "";
searchQuery = "";
updateDisplay();

});

updateDisplay();

})();