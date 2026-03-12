(() => {

console.log("RecipeApp initializing...");

// ------------------ DATA ------------------

const recipes = [

{
id:1,
title:"Spaghetti Carbonara",
time:25,
difficulty:"easy",
description:"Classic creamy pasta dish.",
category:"pasta",
ingredients:["Spaghetti","Eggs","Pancetta","Parmesan","Black Pepper"],
steps:[
"Boil pasta",
{
text:"Prepare sauce",
substeps:[
"Beat eggs",
"Add cheese",
"Mix pepper"
]
},
"Combine pasta and sauce",
"Serve immediately"
]
},

{
id:2,
title:"Chicken Tikka Masala",
time:45,
difficulty:"medium",
description:"Creamy spiced tomato curry.",
category:"curry",
ingredients:["Chicken","Yogurt","Tomato","Garlic","Spices"],
steps:[
"Marinate chicken",
"Cook chicken",
{
text:"Prepare sauce",
substeps:[
"Cook onions",
"Add tomato",
"Add spices"
]
},
"Combine chicken with sauce"
]
},

{
id:3,
title:"Greek Salad",
time:15,
difficulty:"easy",
description:"Fresh salad with feta and olives.",
category:"salad",
ingredients:["Tomato","Cucumber","Feta","Olives","Olive Oil"],
steps:[
"Chop vegetables",
"Add olives and feta",
"Toss with olive oil",
"Serve fresh"
]
},

{
id:4,
title:"Beef Wellington",
time:120,
difficulty:"hard",
description:"Tender beef wrapped in pastry.",
category:"meat",
ingredients:["Beef","Mushrooms","Puff Pastry","Egg","Garlic"],
steps:[
"Prepare mushroom duxelles",
"Wrap beef in pastry",
"Bake in oven",
"Rest and slice"
]
},

{
id:5,
title:"Vegetable Stir Fry",
time:20,
difficulty:"easy",
description:"Quick mixed vegetable stir fry.",
category:"vegetarian",
ingredients:["Broccoli","Carrots","Soy Sauce","Garlic","Ginger"],
steps:[
"Heat wok",
"Add vegetables",
"Stir fry quickly",
"Add sauce",
"Serve hot"
]
},

{
id:6,
title:"Pad Thai",
time:30,
difficulty:"medium",
description:"Thai stir fried noodles.",
category:"noodles",
ingredients:["Rice Noodles","Shrimp","Egg","Peanuts","Tamarind"],
steps:[
"Cook noodles",
"Stir fry shrimp",
"Add eggs",
"Combine with sauce",
"Top with peanuts"
]
},

{
id:7,
title:"Margherita Pizza",
time:60,
difficulty:"medium",
description:"Classic Italian pizza.",
category:"pizza",
ingredients:["Pizza Dough","Tomato","Mozzarella","Basil"],
steps:[
"Prepare dough",
"Spread tomato sauce",
"Add cheese",
"Bake pizza",
"Garnish with basil"
]
},

{
id:8,
title:"Homemade Croissants",
time:180,
difficulty:"hard",
description:"Flaky French pastry.",
category:"baking",
ingredients:["Flour","Butter","Yeast","Milk","Sugar"],
steps:[
"Prepare dough",
"Layer butter",
"Fold dough repeatedly",
"Bake until golden"
]
}

];

// ------------------ STATE ------------------

let currentFilter="all";
let currentSort="none";

const recipeContainer=document.querySelector("#recipe-container");
const filterButtons=document.querySelectorAll("[data-filter]");
const sortButtons=document.querySelectorAll("[data-sort]");

// ------------------ RECURSION ------------------

const renderSteps=(steps,level=0)=>{

let html="<ul>";

steps.forEach(step=>{

if(typeof step==="string"){

html+=`<li>${step}</li>`;

}else{

html+=`<li>${step.text}`;
html+=renderSteps(step.substeps,level+1);
html+="</li>";

}

});

html+="</ul>";

return html;

};

// ------------------ CARD TEMPLATE ------------------

const createRecipeCard=(recipe)=>{

return`

<div class="recipe-card" data-id="${recipe.id}">

<h3>${recipe.title}</h3>

<div class="recipe-meta">
<span>⏱️ ${recipe.time} min</span>
<span class="difficulty ${recipe.difficulty}">
${recipe.difficulty}
</span>
</div>

<p>${recipe.description}</p>

<button class="toggle-btn"
data-toggle="steps"
data-recipe-id="${recipe.id}">
Show Steps
</button>

<button class="toggle-btn"
data-toggle="ingredients"
data-recipe-id="${recipe.id}">
Show Ingredients
</button>

<div class="steps-container"
data-recipe-id="${recipe.id}">
${renderSteps(recipe.steps)}
</div>

<div class="ingredients-container"
data-recipe-id="${recipe.id}">
<ul>
${recipe.ingredients.map(i=>`<li>${i}</li>`).join("")}
</ul>
</div>

</div>
`;

};

// ------------------ FILTER ------------------

const applyFilter=(recipes,filter)=>{

switch(filter){

case"easy":
return recipes.filter(r=>r.difficulty==="easy");

case"medium":
return recipes.filter(r=>r.difficulty==="medium");

case"hard":
return recipes.filter(r=>r.difficulty==="hard");

case"quick":
return recipes.filter(r=>r.time<=30);

default:
return recipes;

}

};

// ------------------ SORT ------------------

const applySort=(recipes,sort)=>{

const copy=[...recipes];

switch(sort){

case"name":
return copy.sort((a,b)=>a.title.localeCompare(b.title));

case"time":
return copy.sort((a,b)=>a.time-b.time);

default:
return copy;

}

};

// ------------------ RENDER ------------------

const renderRecipes=(list)=>{

recipeContainer.innerHTML=list
.map(createRecipeCard)
.join("");

};

const updateDisplay=()=>{

let result=recipes;

result=applyFilter(result,currentFilter);
result=applySort(result,currentSort);

renderRecipes(result);

};

// ------------------ BUTTON STATE ------------------

const updateActiveButtons=()=>{

filterButtons.forEach(btn=>{
btn.classList.toggle(
"active",
btn.dataset.filter===currentFilter
);
});

sortButtons.forEach(btn=>{
btn.classList.toggle(
"active",
btn.dataset.sort===currentSort
);
});

};

// ------------------ EVENT DELEGATION ------------------

const handleToggleClick=(e)=>{

if(!e.target.classList.contains("toggle-btn")) return;

const recipeId=e.target.dataset.recipeId;
const toggleType=e.target.dataset.toggle;

const container=document.querySelector(
`.${toggleType}-container[data-recipe-id="${recipeId}"]`
);

container.classList.toggle("visible");

e.target.textContent=
container.classList.contains("visible")
? `Hide ${toggleType}`
: `Show ${toggleType}`;

};

// ------------------ EVENT LISTENERS ------------------

filterButtons.forEach(btn=>{
btn.addEventListener("click",()=>{
currentFilter=btn.dataset.filter;
updateActiveButtons();
updateDisplay();
});
});

sortButtons.forEach(btn=>{
btn.addEventListener("click",()=>{
currentSort=btn.dataset.sort;
updateActiveButtons();
updateDisplay();
});
});

recipeContainer.addEventListener("click",handleToggleClick);

// ------------------ INIT ------------------

const init=()=>{

updateDisplay();

console.log("RecipeApp ready!");

};

init();

})();