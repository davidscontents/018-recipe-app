const recipes = [["Spaghetti Carbonara", "Ingredients: Spaghetti, eggs, Parmesan cheese, bacon (or pancetta), black pepper."],
                 ["Salsa Chicken (Slow Cooker)", "Ingredients: Chicken breasts, chicken broth, taco seasoning, salsa."],
                 ["Easy Garlic Butter Shrimp", "Ingredients: Shrimp (peeled and deveined), fresh garlic, butter, lemon juice, salt, pepper."],
                 ["Pesto Tortellini Bake", "Ingredients: Packaged cheese tortellini, prosciutto (optional), prepared pesto, shredded mozzarella."],
                 ["Simple Omelette", "Ingredients: Eggs, butter, salt, pepper."],
                 ["Quick Quesadillas", "Ingredients: Tortillas, cheese, various fillings (e.g., pre-cooked chicken, corn, black beans, salsa)."],
                 ["No-Bake Peanut Butter Cookies", "Ingredients: White sugar, butter, milk, cocoa powder, quick-cooking oats, peanut butter, vanilla extract."],
                 ["Chicken and Broccoli Stir-Fry", "Ingredients: Diced chicken breast, broccoli florets, vegetable oil, soy sauce, optional sesame oil."],
                 ["Basic Vinaigrette Salad Dressing", "Ingredients: Olive oil, Dijon mustard, apple cider vinegar (or other vinegar), salt, pepper."],
                 ["Peanut Butter Fudge", "Ingredients: Peanut butter, butter, vanilla extract, confectioners' sugar."]
                ];

const menu = document.querySelectorAll("li");
const recipeBox = document.querySelector(".recipe");

for (let i=0; i<recipes.length; i++) {
    menu[i].addEventListener("click", function() {
        if (this === menu[i]) {
            let name = document.createElement("h2");
            let recipe = document.createElement("p");
           
            recipeBox.appendChild(name);
            recipeBox.appendChild(recipe);
            
            document.querySelector(".recipe h2").innerHTML = recipes[i][0];
            document.querySelector(".recipe p").innerHTML = recipes[i][1];
        }
    });
}

document.querySelector("#close").addEventListener("click", function() {
    document.querySelector(".recipe h2").innerHTML = "";
    document.querySelector(".recipe p").innerHTML = "";
});