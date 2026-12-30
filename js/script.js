// Foodie demo website - simple jQuery interactions

// Sample food data. You can edit names, categories, prices and emojis here.
var foodItems = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Pizza",
    price: 249,
    image: "images/margherita-pizza.svg",
    description: "Classic cheese, tomato and fresh basil.",
  },
  {
    id: 2,
    name: "Farmhouse Pizza",
    category: "Pizza",
    price: 329,
    image: "images/farmhouse-pizza.svg",
    description: "Loaded with fresh and colourful vegetables.",
  },
  {
    id: 3,
    name: "Classic Veg Burger",
    category: "Burger",
    price: 149,
    image: "images/classic-veg-burger.svg",
    description: "Crispy patty with lettuce and our special sauce.",
  },
  {
    id: 4,
    name: "Cheese Burger",
    category: "Burger",
    price: 189,
    image: "images/cheese-burger.svg",
    description: "A delicious burger with a cheesy centre.",
  },
  {
    id: 5,
    name: "Grilled Sandwich",
    category: "Sandwich",
    price: 129,
    image: "images/grilled-sandwich.svg",
    description: "Toasted bread with a fresh vegetable filling.",
  },
  {
    id: 6,
    name: "Paneer Sandwich",
    category: "Sandwich",
    price: 159,
    image: "images/paneer-sandwich.svg",
    description: "Soft paneer, herbs and crunchy vegetables.",
  },
  {
    id: 7,
    name: "White Sauce Pasta",
    category: "Pasta",
    price: 219,
    image: "images/white-sauce-pasta.svg",
    description: "Creamy pasta with herbs and vegetables.",
  },
  {
    id: 8,
    name: "Red Sauce Pasta",
    category: "Pasta",
    price: 199,
    image: "images/red-sauce-pasta.svg",
    description: "Tomato sauce pasta with a little extra flavour.",
  },
  {
    id: 9,
    name: "Veg Biryani",
    category: "Biryani",
    price: 229,
    image: "images/veg-biryani.svg",
    description: "Fragrant rice with spices and vegetables.",
  },
  {
    id: 10,
    name: "Paneer Biryani",
    category: "Biryani",
    price: 259,
    image: "images/paneer-biryani.svg",
    description: "Aromatic biryani with soft paneer pieces.",
  },
  {
    id: 11,
    name: "Chocolate Cake",
    category: "Desserts",
    price: 119,
    image: "images/chocolate-cake.svg",
    description: "A soft and rich chocolate treat.",
  },
  {
    id: 12,
    name: "Gulab Jamun",
    category: "Desserts",
    price: 89,
    image: "images/gulab-jamun.svg",
    description: "A sweet classic served as a dessert.",
  },
  {
    id: 13,
    name: "Cold Coffee",
    category: "Beverages",
    price: 99,
    image: "images/cold-coffee.svg",
    description: "Chilled coffee for a refreshing break.",
  },
  {
    id: 14,
    name: "Fresh Lime Soda",
    category: "Beverages",
    price: 69,
    image: "images/fresh-lime-soda.svg",
    description: "A fizzy, citrusy and refreshing drink.",
  },
];

$(document).ready(function () {
  // Open and close the mobile navigation.
  $(".menu-toggle").click(function () {
    $(".main-nav").toggleClass("open");
  });

  updateCartCount();
  showHomeFood();
  showMenuFood();
  showCartItems();
  showCheckoutItems();
  readMenuCategory();

  // Filter menu by category.
  $(".filter-btn").click(function () {
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");
    showMenuFood();
  });

  // Search food by name.
  $("#food-search").on("input", function () {
    showMenuFood();
  });

  // Add food to cart.
  $(document).on("click", ".add-btn", function () {
    var foodId = Number($(this).attr("data-id"));
    addToCart(foodId);
    $(this).html(
      'Added <img class="inline-icon" src="images/check.svg" alt="">',
    );
    var button = $(this);
    setTimeout(function () {
      button.html(
        'Add to cart <img class="inline-icon" src="images/plus.svg" alt="">',
      );
    }, 900);
  });

  // Change item quantity in the cart.
  $(document).on("click", ".quantity-minus", function () {
    changeQuantity(Number($(this).attr("data-id")), -1);
  });
  $(document).on("click", ".quantity-plus", function () {
    changeQuantity(Number($(this).attr("data-id")), 1);
  });
  $(document).on("click", ".remove-btn", function () {
    removeFromCart(Number($(this).attr("data-id")));
  });

  // Contact form: show a simple front-end success message.
  $("#contact-form").submit(function (event) {
    event.preventDefault();
    $("#contact-feedback").slideDown();
    this.reset();
  });

  // Checkout form: show a demo order confirmation.
  $("#checkout-form").submit(function (event) {
    event.preventDefault();
    var cart = getCart();
    if (cart.length === 0) {
      alert("Your cart is empty. Please add food before checkout.");
      return;
    }
    var customerName = $("#customer-name").val();
    $("#success-message").text(
      "Thanks, " +
        customerName +
        "! Your demo order has been placed successfully.",
    );
    $("#checkout-form").hide();
    $(".checkout-layout .summary-card").hide();
    $("#order-success").slideDown();
    localStorage.removeItem("foodieCart");
    updateCartCount();
  });
});

// Show a few food cards on the home page.
function showHomeFood() {
  if ($("#home-food-list").length === 0) return;
  var popularIds = [1, 3, 7, 11];
  var html = "";
  for (var i = 0; i < popularIds.length; i++) {
    var food = findFood(popularIds[i]);
    html += createFoodCard(food);
  }
  $("#home-food-list").html(html);
}

// Show menu cards. The selected category and search text are both used.
function showMenuFood() {
  if ($("#menu-food-list").length === 0) return;
  var category = $(".filter-btn.active").attr("data-category") || "All";
  var searchText = ($("#food-search").val() || "").toLowerCase();
  var html = "";
  var found = 0;

  for (var i = 0; i < foodItems.length; i++) {
    var food = foodItems[i];
    var matchesCategory = category === "All" || food.category === category;
    var matchesSearch = food.name.toLowerCase().indexOf(searchText) !== -1;
    if (matchesCategory && matchesSearch) {
      html += createFoodCard(food);
      found++;
    }
  }
  $("#menu-food-list").html(html);
  $("#no-food-message").toggle(found === 0);
}

// Create one food card.
function createFoodCard(food) {
  return (
    '<article class="food-card">' +
    '<div class="food-picture"><span class="food-category">' +
    food.category +
    '</span><img src="' +
    food.image +
    '" alt="' +
    food.name +
    '"></div>' +
    '<div class="food-info"><h3>' +
    food.name +
    "</h3>" +
    '<p class="food-description">' +
    food.description +
    "</p>" +
    '<div class="food-bottom"><span class="food-price">₹' +
    food.price +
    "</span>" +
    '<button class="add-btn" data-id="' +
    food.id +
    '">Add to cart <img class="inline-icon" src="images/plus.svg" alt=""></button></div></div></article>'
  );
}

// Find a food item using its ID.
function findFood(foodId) {
  for (var i = 0; i < foodItems.length; i++) {
    if (foodItems[i].id === foodId) return foodItems[i];
  }
  return null;
}

// Read cart data from the browser.
function getCart() {
  var savedCart = localStorage.getItem("foodieCart");
  return savedCart ? JSON.parse(savedCart) : [];
}

// Save cart data in the browser.
function saveCart(cart) {
  localStorage.setItem("foodieCart", JSON.stringify(cart));
  updateCartCount();
}

// Add one item to the cart.
function addToCart(foodId) {
  var cart = getCart();
  var itemFound = false;
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === foodId) {
      cart[i].quantity++;
      itemFound = true;
    }
  }
  if (!itemFound) {
    cart.push({ id: foodId, quantity: 1 });
  }
  saveCart(cart);
}

// Change quantity by +1 or -1.
function changeQuantity(foodId, amount) {
  var cart = getCart();
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === foodId) {
      cart[i].quantity += amount;
      if (cart[i].quantity < 1) cart.splice(i, 1);
      break;
    }
  }
  saveCart(cart);
  showCartItems();
  showCheckoutItems();
}

// Remove an item completely.
function removeFromCart(foodId) {
  var cart = getCart();
  var newCart = [];
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id !== foodId) newCart.push(cart[i]);
  }
  saveCart(newCart);
  showCartItems();
  showCheckoutItems();
}

// Update the number displayed beside Cart in the navigation.
function updateCartCount() {
  var cart = getCart();
  var count = 0;
  for (var i = 0; i < cart.length; i++) count += cart[i].quantity;
  $(".cart-count").text(count);
}

// Calculate the cart subtotal.
function getSubtotal(cart) {
  var subtotal = 0;
  for (var i = 0; i < cart.length; i++) {
    var food = findFood(cart[i].id);
    if (food) subtotal += food.price * cart[i].quantity;
  }
  return subtotal;
}

// Display cart items on the cart page.
function showCartItems() {
  if ($("#cart-items").length === 0) return;
  var cart = getCart();
  var html = "";
  if (cart.length === 0) {
    html =
      '<div class="empty-cart"><img class="empty-cart-icon" src="images/cart.svg" alt=""><h3>Your cart is empty</h3><p>Looks like you have not added anything yet.</p><a class="btn btn-primary" href="menu.html">Browse menu</a></div>';
  } else {
    for (var i = 0; i < cart.length; i++) {
      var food = findFood(cart[i].id);
      if (!food) continue;
      html +=
        '<div class="cart-row"><div class="cart-thumb"><img src="' +
        food.image +
        '" alt="' +
        food.name +
        '"></div>' +
        '<div class="cart-product"><strong>' +
        food.name +
        "</strong><small>₹" +
        food.price +
        " each</small><br>" +
        '<button class="remove-btn" data-id="' +
        food.id +
        '">Remove</button></div>' +
        '<div class="quantity-control"><button class="quantity-minus" data-id="' +
        food.id +
        '" aria-label="Decrease quantity"><img src="images/minus.svg" alt=""></button><span>' +
        cart[i].quantity +
        '</span><button class="quantity-plus" data-id="' +
        food.id +
        '" aria-label="Increase quantity"><img src="images/plus.svg" alt=""></button></div>' +
        '<div class="cart-row-price">₹' +
        food.price * cart[i].quantity +
        "</div></div>";
    }
  }
  $("#cart-items").html(html);
  var subtotal = getSubtotal(cart);
  var delivery = subtotal === 0 || subtotal >= 499 ? 0 : 30;
  $("#cart-subtotal").text("₹" + subtotal);
  $("#cart-delivery").text(delivery === 0 ? "FREE" : "₹" + delivery);
  $("#cart-total").text("₹" + (subtotal + delivery));
  $("#checkout-link").toggleClass("disabled-link", cart.length === 0);
  if (cart.length === 0)
    $("#checkout-link").attr("href", "menu.html").text("Browse menu");
  else
    $("#checkout-link")
      .attr("href", "checkout.html")
      .html(
        'Continue to checkout <img class="inline-icon" src="images/arrow-right.svg" alt="">',
      );
}

// Display the order summary on the checkout page.
function showCheckoutItems() {
  if ($("#checkout-items").length === 0) return;
  var cart = getCart();
  var html = "";
  for (var i = 0; i < cart.length; i++) {
    var food = findFood(cart[i].id);
    if (food)
      html +=
        '<div class="checkout-item"><span>' +
        food.name +
        " × " +
        cart[i].quantity +
        "</span><span>₹" +
        food.price * cart[i].quantity +
        "</span></div>";
  }
  if (cart.length === 0)
    html =
      '<p class="small-note">Your cart is empty. <a class="text-link" href="menu.html">Browse the menu</a>.</p>';
  var subtotal = getSubtotal(cart);
  var delivery = subtotal === 0 || subtotal >= 499 ? 0 : 30;
  $("#checkout-items").html(html);
  $("#checkout-total").text("₹" + (subtotal + delivery));
  if (cart.length === 0)
    $("#checkout-form button[type=submit]").prop("disabled", true);
}

// If the menu page is opened from a category tile on the home page, select that category.
function readMenuCategory() {
  if ($("#menu-food-list").length === 0) return;
  var query = window.location.search;
  if (query.indexOf("category=") !== -1) {
    var category = decodeURIComponent(
      query.split("category=")[1].split("&")[0],
    );
    $(".filter-btn").each(function () {
      if ($(this).attr("data-category") === category) $(this).trigger("click");
    });
  }
}
