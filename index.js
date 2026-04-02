// Step 1: Global Scope Variables
var burgers = ["Hamburger", "Cheeseburger"];
var featuredDrink = "Strawberry Milkshake";

// Step 2: Function
function addBurger() {
  // Function-scoped variable
  var newBurger = "Flatburger";
  // Add newBurger to burgers array
  burgers.push(newBurger);
}

// Step 3: Block Scope
if (true) {
  // Block-scoped variable
  let anotherNewBurger = "Maple Bacon Burger";
  // Add anotherNewBurger to burgers array
  burgers.push(anotherNewBurger);

  // Function to change featuredDrink
  function changeFeaturedDrink() {
    featuredDrink = "The JavaShake";
  }
}

// Call the function to add a new burger
addBurger();

// Call the function to change the featured drink
changeFeaturedDrink();

// Log the burgers array and featured drink to the console
console.log("Burgers:", burgers);
console.log("Featured Drink:", featuredDrink);