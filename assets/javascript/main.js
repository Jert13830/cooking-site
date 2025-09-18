const recipeViewDialog = document.querySelector("#recipeViewDialog");

async function getRecipes() {
    const repsonse = await fetch("http://localhost:3000/recipes", {
        method: "GET",
    });

    const data = await repsonse.json();
   // console.log(data);
    return data;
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
  return recipe.ingredients.map(i => ({
    name: i.ingredient.name,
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


loopThroughRecipes();