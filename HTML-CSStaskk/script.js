const addItemsButton = document.querySelector(".Add-item-button");
const Bgoverlay = document.querySelector(".overlay");
const productsdiv = document.getElementById("productsdiv");
const closeBtn = document.querySelector(".close");
const form = document.getElementById("productForm");
const grid = document.querySelector(".grid-icon");
const flex = document.querySelector(".flex-icon");
const prodName = document.querySelector("#productName");
const prodDesc = document.querySelector("#productDescription");
const prodPrice = document.querySelector("#productPrice");
const prodImage = document.querySelector("#productImage");
const prodCategory = document.querySelector("#productCategory");
const flexbtn = document.querySelector(".flex-view-btn");
const gridbtn = document.querySelector(".grid-view-btn");
const authbtn = document.querySelector("#authbtn");
const currRole = localStorage.getItem("loginRole");
const cardsContainer = document.querySelector(".cards-container");
flexbtn.addEventListener("click", () => {
  cardsContainer.classList.remove("grid-view");
  cardsContainer.classList.add("flex-view");
});

gridbtn.addEventListener("click", () => {
  cardsContainer.classList.remove("flex-view");
  cardsContainer.classList.add("grid-view");
});
if (currRole) {
  authbtn.textContent = "Logout";

  authbtn.addEventListener("click", () => {
    localStorage.removeItem("loginRole");
    window.location.href = "login.html";
  });
} else {
  authbtn.textContent = "Login";
  authbtn.addEventListener("click", () => {
    window.location.href = "login.html";
  });
}
const isAdmin = window.location.pathname.includes("index.html");
if (addItemsButton && isAdmin) {
  addItemsButton.addEventListener("click", () => {
    Bgoverlay.classList.remove("hidden");
    productsdiv.classList.remove("hidden");
  });
}

if (closeBtn) {
  closeBtn.addEventListener("click", () => {
    productsdiv.classList.add("hidden");
    Bgoverlay.classList.add("hidden");
    form.reset();
  });
}

if (Bgoverlay) {
  Bgoverlay.addEventListener("click", () => {
    Bgoverlay.classList.add("hidden");
    productsdiv.classList.add("hidden");
    form.reset();
  });
}

let products = JSON.parse(localStorage.getItem("products")) || [];
products.forEach((prod) => displayProduct(prod));

if (form && isAdmin) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const item = {
      id: Date.now().toString(),
      name: prodName.value,
      desc: prodDesc.value,
      price: prodPrice.value,
      image: prodImage.value,
      category: prodCategory.value,
    };

    products.push(item);
    localStorage.setItem("products", JSON.stringify(products));
    displayProduct(item);

    form.reset();
    productsdiv.classList.add("hidden");
    Bgoverlay.classList.add("hidden");
  });
}

function displayProduct(prod) {
  const proddiv = document.createElement("div");
  proddiv.className = "item-card";

  proddiv.innerHTML = `
    <a href="details.html?id=${prod.id}">
      <img src="${prod.image}" alt="${prod.name}" class="product-image"/>
      <h3>${prod.name}</h3>
      <p>${prod.desc}</p>
      <p><strong>Price:</strong> ₹${prod.price}/-</p>
      <p><strong class="categoryOfProduct">${prod.category}</strong></p>
    </a>
   ${
     isAdmin
       ? `<button class="delete-btn" data-id="${prod.id}" title="Delete Product">
           <i class="fas fa-trash"></i>
         </button>`
       : ""
   }
  `;

  const section = document.getElementById(`${prod.category}Section`);
  if (section) section.appendChild(proddiv);

  if (isAdmin) {
    const deleteBtn = proddiv.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation(); // prevent redirect
      e.preventDefault(); // prevent redirect
      if (confirm("Are You sure.?")) {
        deleteProduct(prod.id, proddiv);
      }
    });
  }
}

function deleteProduct(id, cardElement) {
  let products = JSON.parse(localStorage.getItem("products")) || [];
  products = products.filter((p) => p.id !== id);
  localStorage.setItem("products", JSON.stringify(products));

  cardElement.remove();
}

const section = document.getElementById(`${prod.category}Section`);
if (section) {
  section.appendChild(proddiv);
}

window.addEventListener("DOMContentLoaded", () => {
  const flexIcon = document.querySelector(".flex-icon");
  const gridIcon = document.querySelector(".grid-icon");
  const cardsContainer = document.querySelector(".cards-container");

  // Default: Flex view
  cardsContainer.classList.add("flex-view");

  flexIcon.addEventListener("click", () => {
    cardsContainer.classList.remove("grid-view");
    cardsContainer.classList.add("flex-view");
  });

  gridIcon.addEventListener("click", () => {
    cardsContainer.classList.remove("flex-view");
    cardsContainer.classList.add("grid-view");
  });
});
