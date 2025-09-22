const recipeViewDialog = document.querySelector("#recipeViewDialog");
const addRecipeDialog = document.querySelector("#addRecipeDialog");
const btnAddRecipe = document.querySelector("#btnAddRecipe");
const addFormDiv = document.querySelector("#addFormDiv");
const formDiv = document.querySelector("#formDiv");
const ingredientRow = document.querySelector("#ingredientRow");
const ingredientRows = document.querySelector("#ingredientRows");
const recipeForm = document.querySelector("#newRecipeForm");
const btnAddNewRecipe = document.querySelector("#btnAddNewRecipe");
const addIngredientDialog = document.querySelector("#addIngredientDialog");

/************************* DATABASE ************************************/
async function getRecipes() {
    const repsonse = await fetch("http://localhost:3000/recipes", {
        method: "GET",
    });

    const data = await repsonse.json();
  
    return data;
}

async function getIngredients() {
    const repsonse = await fetch("http://localhost:3000/ingredients", {
        method: "GET",
    });

    const data = await repsonse.json();
    return data;
}

async function createRecipe(newRecipe){

   try {
    const response = await fetch("http://localhost:3000/recipes", {
      method: "POST",
      headers: { "Content-Type": "application/json" }, // ✅ important
      body: JSON.stringify(newRecipe)
    });

    // Check if server responded successfully
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({})); // try to read error JSON if any
      throw new Error(`Server Error: ${response.status} ${response.statusText} - ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    console.log("Recipe created successfully:", data);
    return data; // return data to caller if needed
  } catch (err) {
    console.error("Failed to create recipe:", err.message);
    // Optionally rethrow so caller can handle it
    throw err;
  }
   
}

/************************* END DATABASE ****************************************/

function newIngredient(){
  addIngredientDialog.showModal();
}

async function addIngredient() {

  //Create the ingredient drop down select list
  const row = await createSelect();
  const ingredientList = document.createElement("div");
  ingredientList.id="ingredientList";
  ingredientList.appendChild(row);

  //Create the quantity input field
  const nbDiv = document.createElement("div");
  const nbInput = document.createElement("input");
  nbInput.id = "nbInput";
  nbInput.type ="number";
  nbDiv.appendChild(nbInput);

  //Create the unit drop down select list
  const quantityDiv = document.createElement("div");
  const quantitySelect = document.createElement("select");
  quantitySelect.id="quantitySelect";

  const option = document.createElement("option");

  option.value = "g";
  option.textContent = "g";
  quantitySelect.appendChild(option);

  const option1 = document.createElement("option");
  option1.value = "kg";
  option1.textContent = "kg";
  quantitySelect.appendChild(option1);

  const option2 = document.createElement("option");
  option2.value = "ml";
  option2.textContent = "ml";
  quantitySelect.appendChild(option2);

  const option3 = document.createElement("option");
  option3.value = "l";
  option3.textContent = "l";
  quantitySelect.appendChild(option3);

  const option4 = document.createElement("option");
  option4.textContent = "pcs";
  quantitySelect.appendChild(option4);

  quantityDiv.appendChild(quantitySelect);

  const ingredientRow = document.createElement("div");
  ingredientRow.id="ingredientRow";

  //put all 3 element in a row
  ingredientRow.appendChild(ingredientList);
  ingredientRow.appendChild(nbDiv);
  ingredientRow.appendChild(quantityDiv);

  //Add the row
  ingredientRows.appendChild(ingredientRow); 

}

async function createSelect() {
  const wrapper = document.createElement("div");
  wrapper.className = "ingredientRow";

  const select = document.createElement("select");

  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = "Select an ingredient...";
  select.appendChild(defaultOption);

  const ingredients = await getIngredients(); // async call

  ingredients.forEach(ingredient => {
    const option = document.createElement("option");
    option.value = ingredient._id;
    option.textContent = ingredient.name;
    select.appendChild(option);
  });

  const otherOption = document.createElement("option");
  otherOption.value = "other";
  otherOption.textContent = "Other (add new)";
  otherOption.onclick = newIngredient();
  select.appendChild(otherOption);

  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = "Enter new ingredient";
  input.style.display = "none";

  select.addEventListener("change", () => {
    input.style.display = select.value === "other" ? "inline-block" : "none";
    input.required = select.value === "other";
  });

  wrapper.appendChild(select);
  wrapper.appendChild(input);
  return wrapper;
}


//If Add recipe button is clicked
btnAddRecipe.addEventListener('click', function () {
    addRecipe();
    addIngredient();
});

function  addRecipe(){
     addRecipeDialog.showModal();

     
}


function viewRecipe(recipe){
    //Create the recipe viewer
    formDiv.innerHTML = ""; // Clear previous content

    recipeViewDialog.showModal();
    //this creates the structure

    const mainInfoDiv = document.createElement("div");
    const sideInfoDiv = document.createElement("div");
    document.querySelector("#formDiv").appendChild(mainInfoDiv);
    document.querySelector("#formDiv").appendChild(sideInfoDiv);

     // Recipe title
    const viewerRecipeTitle = document.createElement("h2");
    viewerRecipeTitle.textContent = recipe.title;
    mainInfoDiv.appendChild(viewerRecipeTitle); 

    //photo and ingredients
    const viewerPhotoDiv = document.createElement("div");
    viewerPhotoDiv.classList.add("viewerPhotoDiv");
    
    const viewerIngredients = document.createElement("div");

     // Create an image for the recipe
    const viewerItemImage = document.createElement("img");
    viewerItemImage.classList.add("viewerItemImage");
    
    viewerItemImage.src = "../assets/images/comingSoon.jpg"; 
    viewerPhotoDiv.appendChild(viewerItemImage); 


    const viewerIngredientsList= document.createElement("div");

    const viewerListOfIngredients = document.createElement("ul");

    const listOfIngredients = getRecipeIngredients(recipe);

    listOfIngredients.forEach(item => {
      
        const viewerIngredient = document.createElement("li");
        viewerIngredient.textContent = item.quantity + " " + item.unit  + " " + item.name;
        viewerListOfIngredients.appendChild(viewerIngredient);
    });


    viewerIngredients.appendChild(viewerListOfIngredients);

    const photoIngredientsDiv = document.createElement("div");
    

    //Add photo and ingredients to the main view
    photoIngredientsDiv.appendChild(viewerPhotoDiv);
    photoIngredientsDiv.appendChild(viewerIngredients);

    mainInfoDiv.appendChild(photoIngredientsDiv);

    //The instructions div
    const viewerInstructionsDiv = document.createElement("div");
    const viewerInstructions = document.createElement("p");

    viewerInstructions.textContent = recipe.instructions;
    mainInfoDiv.appendChild(viewerInstructions);


    // Time div
   const viewerSideInfo = document.createElement("div");    
   viewerSideInfo.classList.add("viewerSideInfo");
   sideInfoDiv.appendChild(viewerSideInfo); 

    // Prepartion time div
   const viewerPrepartionTimeDiv = document.createElement("div");    

   const viewerPrepTimeTitle = document.createElement("h3");
   viewerPrepTimeTitle.textContent = "Prepartion time :";    
   const viewerPrepTime = document.createElement("p");
   viewerPrepTime.textContent = recipe.preparationTime + "mins";    

   viewerPrepartionTimeDiv.appendChild(viewerPrepTimeTitle);
   viewerPrepartionTimeDiv.appendChild(viewerPrepTime);

   viewerSideInfo.appendChild(viewerPrepartionTimeDiv); 


    // Cook time div
   const viewerCookTimeDiv = document.createElement("div");    
   viewerCookTimeDiv.classList.add("viewerCookTimeDiv");

   const viewerCookTimeTitle = document.createElement("h3");
   viewerCookTimeTitle.textContent = "Cooking time :";    
   const viewerCookTime = document.createElement("p");
   viewerCookTime.textContent = recipe.cookingTime + "mins";    

   viewerCookTimeDiv.appendChild(viewerCookTimeTitle);
   viewerCookTimeDiv.appendChild(viewerCookTime);

   viewerSideInfo.appendChild(viewerCookTimeDiv); 

      // Difficulty div
   const viewerDifficultyDiv = document.createElement("div");    
   viewerDifficultyDiv.classList.add("viewerDifficultyDiv");

   const viewerDifficultyTitle = document.createElement("h3");
   viewerDifficultyTitle.textContent = "Difficulty :";    
   const level = document.createElement("p");
   level.textContent = recipe.difficulty;    

   viewerDifficultyDiv.appendChild(viewerDifficultyTitle);
   viewerDifficultyDiv.appendChild(level);

   viewerSideInfo.appendChild(viewerDifficultyDiv); 

      // Category div

  const viewerCategoryDiv = document.createElement("div");    
   viewerCategoryDiv.classList.add("viewerCatergoryDiv");

   const viewerCatergoryTitle = document.createElement("h3");
   viewerCatergoryTitle.textContent = "Category :";    
   const cat = document.createElement("p");
   cat.textContent = recipe.category;    

   viewerCategoryDiv.appendChild(viewerCatergoryTitle);
   viewerCategoryDiv.appendChild(cat);

   viewerSideInfo.appendChild(viewerCategoryDiv); 

     // Serves div
   const viewerServesDiv = document.createElement("div");    
   viewerServesDiv.classList.add("viewerServesDiv");

   const viewerServesTitle = document.createElement("h3");
   viewerServesTitle.textContent = "Serves :";    
   const viewerServes = document.createElement("p");
   viewerServes.textContent = recipe.serves;    

   viewerServesDiv.appendChild(viewerServesTitle);
   viewerServesDiv.appendChild(viewerServes);

   viewerSideInfo.appendChild(viewerServesDiv);

}

function getRecipeIngredients(recipe) {
  /* 
  return recipe.ingredients.map(i => ({
    name: i.ingredient.name,
    quantity: i.quantity,
    unit: i.unit
  }));*/

  // First, build a quick lookup for ingredientDetails by _id:
const ingredientLookup = recipe.ingredientDetails.reduce((acc, item) => {
  acc[item._id] = item;
  return acc;
}, {});

// Then, map over the ingredients array and merge name + quantity:
const mappedIngredients = recipe.ingredients.map(item => {
  const details = ingredientLookup[item.ingredient];
  return {
    name: details ? details.name : "Unknown",
    quantity: item.quantity,
    unit: item.unit
  };
});


return recipe.ingredients.map(i => ({
  name: recipe.ingredientDetails.find(d => d._id === i.ingredient)?.name || "Unknown",
  quantity: i.quantity,
  unit: i.unit
}));
}


 function displayRecipe(recipe) {
    // Create a list item for recipe
    const listItem = document.createElement("li");
    listItem.classList.add("mainPageLi");
     listItem.classList.add("slide");
    // Add the list item to the list
    document.querySelector("#recipeList").appendChild(listItem);

    //If the recipe is clicked on, open it in the viewer
    listItem.addEventListener('click', function () {
        viewRecipe(recipe);
    });

    // Create an image for the recipe
    const itemImage = document.createElement("img");
    itemImage.classList.add("itemImage");
    itemImage.src = "../assets/images/comingSoon.jpg"; 
    listItem.appendChild(itemImage); 

    // Recipe title
    const recipeTitle = document.createElement("h2");
    recipeTitle.textContent = recipe.title;
    listItem.appendChild(recipeTitle); 

    // Details DIV
    const detailsDiv = document.createElement("div");    
    detailsDiv.classList.add("detailsDiv");
    listItem.appendChild(detailsDiv); 

    // Time div
    const timeDiv = document.createElement("div");    
    timeDiv.classList.add("timeDiv");
    detailsDiv.appendChild(timeDiv); 

    // Info div
    const infoDiv = document.createElement("div");    
    infoDiv.classList.add("infoDiv");
    detailsDiv.appendChild(infoDiv); 

     // Prepartion time div
    const prepartionTimeDiv = document.createElement("div");    
    prepartionTimeDiv.classList.add("prepartionTimeDiv");

    const prepTimeTitle = document.createElement("h3");
    prepTimeTitle.textContent = "Prepartion time :";    
    const prepTime = document.createElement("p");
    prepTime.textContent = recipe.preparationTime + "mins";    

    prepartionTimeDiv.appendChild(prepTimeTitle);
    prepartionTimeDiv.appendChild(prepTime);

    timeDiv.appendChild(prepartionTimeDiv); 

     // Cook time div
    const cookTimeDiv = document.createElement("div");    
    cookTimeDiv.classList.add("cookTimeDiv");

    const cookTimeTitle = document.createElement("h3");
    cookTimeTitle.textContent = "Cooking time :";    
    const cookTime = document.createElement("p");
    cookTime.textContent = recipe.cookingTime + "mins";    

    cookTimeDiv.appendChild(cookTimeTitle);
    cookTimeDiv.appendChild(cookTime);

    timeDiv.appendChild(cookTimeDiv); 

    // Other info

     // Difficulty div
    const difficultyDiv = document.createElement("div");    
    difficultyDiv.classList.add("prepartionTimeDiv");

    const difficultyTitle = document.createElement("h3");
    difficultyTitle.textContent = "Difficulty :";    
    const level = document.createElement("p");
    level.textContent = recipe.difficulty;    

    difficultyDiv.appendChild(difficultyTitle);
    difficultyDiv.appendChild(level);

    infoDiv.appendChild(difficultyDiv); 

     // Serves div
    const servesDiv = document.createElement("div");    
    servesDiv.classList.add("cookTimeDiv");

    const servesTitle = document.createElement("h3");
    servesTitle.textContent = "Serves :";    
    const serves = document.createElement("p");
    serves.textContent = recipe.serves;    

    servesDiv.appendChild(servesTitle);
    servesDiv.appendChild(serves);

    infoDiv.appendChild(servesDiv); 
    

}

async function loopThroughRecipes(){
    const recipes = await getRecipes();

    //clear the recipes list
    document.querySelector("#recipeList").textContent = "";
   
    //For each recipes in the list, display the recipe
    recipes.forEach(recipe => {
            displayRecipe(recipe);
    });

}


btnAddNewRecipe.addEventListener("click", () => {
   
    const title = document.querySelector("#addTitle").value;
    const instructions = document.querySelector("#addInstructions").value;
    const preparationTime =  document.querySelector("#addPrepTime").value;
    const cookingTime =  document.querySelector("#addCookingTime").value;
    const difficulty =  document.querySelector("#difficultySelect").value;
    const category =  document.querySelector("#categorySelect").value;
    const serves =  document.querySelector("#addServe").value;
    let ingredients = [];

    const rows = document.querySelectorAll("#ingredientRow");

    rows.forEach((row, index) => {
    const selects = row.querySelectorAll("select");
    const numberInput = row.querySelector("input[type='number']");

    if (selects[0].value !== ""){
          ingredients.push({
            ingredient: selects[0].value,
            quantity: numberInput.value,
            unit: selects[1].value
          });
    }
  });    

     createRecipe ({title,ingredients,instructions,preparationTime,cookingTime,difficulty,category,serves});
     loopThroughRecipes();

});

loopThroughRecipes();