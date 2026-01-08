window.onload = function () {
  loadAllRecipes();
  updateCounts();
};


// Load all recipes
function loadAllRecipes() {
  const cached = localStorage.getItem("allMeals");

  if (cached) {
    displayRecipes(JSON.parse(cached));
    return;
  }

  fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")
    .then(res => res.json())
    .then(data => {
      localStorage.setItem("allMeals", JSON.stringify(data.meals));
      displayRecipes(data.meals);
    });
}


// Search recipes
function searchRecipes() {
  const q = document.getElementById("searchInput").value.trim();

  if (q === "") {
    loadAllRecipes();
    return;
  }

  fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${q}`)
    .then(res => res.json())
    .then(data => displayRecipes(data.meals));
}

// Display recipes
function displayRecipes(meals) {

  document.getElementById("loader").style.display = "none";

  const container = document.getElementById("recipes");
  container.innerHTML = "";

  if (!meals) {
    container.innerHTML = "<p>No recipes found</p>";
    return;
  }

  meals.slice(0,12).forEach(meal => {
    const price = Math.floor(Math.random() * 200) + 100;

    container.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card h-100">
          <img src="${meal.strMealThumb}" class="card-img-top" loading="lazy">
          <div class="card-body">
            <h5>${meal.strMeal}</h5>
            <p>₹${price}</p>

            <button class="btn btn-primary btn-sm"
              onclick="openRecipe('${meal.idMeal}', ${price})">
              View Recipe
            </button>

            <button class="btn btn-warning btn-sm"
              onclick="addToFavorites('${meal.idMeal}')">
              ⭐ Favorite
            </button>

            <button class="btn btn-success btn-sm"
              onclick="addToCart('${meal.idMeal}','${meal.strMeal}',${price})">
              🛒 Add to Cart
            </button>
          </div>
        </div>
      </div>
    `;
  });
}

// Open recipe 
function openRecipe(id, price) {
  // Save price so recipe.html can read it
  localStorage.setItem("selectedRecipePrice", price);

  // Open recipe in SAME tab
  window.location.href = `recipe.html?id=${id}`;
}



// Favorites
function addToFavorites(id) {
  let fav = JSON.parse(localStorage.getItem("favorites")) || [];

  if (!fav.find(item => item.id === id)) {
    fav.push({ id });
    localStorage.setItem("favorites", JSON.stringify(fav));
    updateCounts();
  }
}

function clearFavorites() {
  localStorage.removeItem("favorites");
  updateCounts();
  location.reload();
}




// Cart
function addToCart(id, name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({ id, name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCounts();
}

function clearCart() {
  localStorage.removeItem("cart");
  updateCounts();
  location.reload();
}



//count update
function updateCounts() {
  const fav = JSON.parse(localStorage.getItem("favorites")) || [];
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const favCount = document.getElementById("favCount");
  const cartCount = document.getElementById("cartCount");

  if (favCount) favCount.innerText = fav.length;
  if (cartCount) cartCount.innerText = cart.length;
}


