let catgNavList = document.querySelector(
  ".category-nav .category-btn .category-list",
);
let cartMenu = document.querySelector(".cart-menu");
let favMenu = document.querySelector(".fav-menu");
let productTotalPrice = 0;
let cartItem = [];
if (window.localStorage.getItem("cardProduct")) {
  cartItem = JSON.parse(window.localStorage.getItem("cardProduct"));
  renderCart();
} else {
  cartItem = [];
}

let favItems = [];
if (window.localStorage.getItem("favProducts")) {
    favItems = JSON.parse(window.localStorage.getItem("favProducts"));
    renderFav();
    updateFavButtons();
} else {
    favItems = [];
}

function openCatgList() {
  catgNavList.classList.toggle("active");
}
function openCartMenu(e) {
  e.preventDefault();
  cartMenu.classList.toggle("active");
}
function openFavMenu(e) {
    e.preventDefault();
    favMenu.classList.toggle("active");
}

fetch("products.json")
  .then((response) => response.json())
  .then((data) => {
    const btnsAddCard = document.querySelectorAll(".btn_add_card");
    btnsAddCard.forEach((btnAddCard) => {
      btnAddCard.addEventListener("click", (e) => {
        const idItem = e.currentTarget.getAttribute("data-id");
        data.forEach((product) => {
          if (product.id == idItem) {
            //add to local storge
            addCartToLS(product);
            //update menu Cart
            renderCart();
            //select active btnAddCard
            const matchingBTN = document.querySelectorAll(
              `.btn_add_card[data-id="${idItem}"]`,
            );
            matchingBTN.forEach((activeBtn) => {
              activeBtn.classList.add("active");
              activeBtn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> item in cart`;
            });
          }
        });
      });
    });
  });
fetch("products.json")
  .then((response) => response.json())
  .then((data) => {
    const btnsAddCard = document.querySelectorAll(".icon-product-fav");
btnsAddCard.forEach((btnAddCard) => {

    btnAddCard.addEventListener("click", (e) => {

        const idItem = +e.currentTarget.dataset.id;

        const product = data.find(item => item.id == idItem);

        const exist = favItems.find(item => item.id == idItem);

        if (exist) {

            favItems = favItems.filter(item => item.id != idItem);

        } else {

            favItems.push(product);

        }

        localStorage.setItem(
            "favProducts",
            JSON.stringify(favItems)
        );

        renderFav();

        updateFavButtons();

    });

});
  });

function addCartToLS(product) {
  if (!cartItem.some((prod) => prod.id == product.id)) {
    cartItem.push({ ...product, quantity: 1 });
    window.localStorage.setItem("cardProduct", JSON.stringify(cartItem));
  }
}
function addFavToLS(product) {
    if (!favItems.some((prod) => prod.id == product.id)) {
        favItems.push(product);
        localStorage.setItem(
            "favProducts",
            JSON.stringify(favItems)
        );
    }
    renderFav();
}

function addCartToLSLike(product) {
  if (!favItems.some((prod) => prod.id == product.id)) {
    favItems.push({ ...product, quantity: 1 });
    window.localStorage.setItem("favProducts", JSON.stringify(favItems));
  }
}
function renderCart() {
  var total_count = 0;
  const menuCart = document.getElementById("itemsCart");
  const checkOutCart = document.getElementById("checkOutCart");

  menuCart.innerHTML = "";
  if (location.href.includes("checkOut")) checkOutCart.innerHTML = "";
  cartItem.forEach((product) => {
    menuCart.innerHTML += `
                <div class="item">
                    <div class="img-item">
                        <img src="${product.img}">
                    </div>
                    <div class="title-salary">
                        <div class="title">
                            ${product.name}
                        </div>
                        <div class="salary">$<span>${+product.price * +product.quantity}</span></div>
                        <div class="the-num">
                            <button class="sub" data-id="${product.id}">-</button>
                            <div class="number">${product.quantity}</div>
                            <button class="plus" data-id="${product.id}">+</button>
                        </div>
                    </div>
                    <div class="del" data-id="${product.id}">
                        <i class="fa-solid fa-trash-can"></i>
                    </div>
                </div>
        `;

    if (checkOutCart) {
      total_count += product.quantity;
      let items = document.getElementById("items");
      let totalPrice_Pro = document.getElementById("total_Price");
      let countItems = document.getElementById("count_items");

      items.value = "";
      totalPrice_Pro.value = "";
      countItems.value = "";
      items.value += `${product.name}   -----   price:${+product.price * +product.quantity}   -----   count:${product.quantity} \n`;

      totalPrice_Pro.value = +totalSalartAll();
      countItems.value = total_count;
      // console.log(totalPrice_Pro.value)
    }

    if (location.href.includes("checkOut")) {
      checkOutCart.innerHTML += `
                    <div class="product-item">
                        <div class="img-item">
                            <img src="${product.img}">
                        </div>
                        <div class="title-salary">
                            <div class="title">
                                ${product.name}
                            </div>
                            <div class="salary">$<span>${+product.price * +product.quantity}</span></div>
                            <div class="the-num">
                                <button class="sub" data-id="${product.id}">-</button>
                                <div class="number">${product.quantity}</div>
                                <button class="plus" data-id="${product.id}">+</button>
                            </div>
                        </div>
                        <div class="del" data-id="${product.id}">
                            <i class="fa-solid fa-trash-can"></i>
                        </div>
                    </div>
            `;
    }
  });
  delBTN();
  let numItemCart = document.querySelector(".cart-menu .num-items .num span");
  let numItemCartHeader = document.querySelector(
    "header .container .top .header-icons a:last-child .count",
  );
  numItemCart.innerHTML = `${cartItem.length}`;
  numItemCartHeader.innerHTML = `${cartItem.length}`;
  // + - and total price
  plusAndSub();
  //total salary all product
  totalSalartAll();
}
function renderFav() {

    const favContainer = document.getElementById("itemsFav");

    if (!favContainer) return;

    favContainer.innerHTML = "";

    favItems.forEach((product) => {

        favContainer.innerHTML += `
            <div class="item">

                <div class="img-item">
                    <img src="${product.img}">
                </div>

                <div class="title-salary">

                    <div class="title">
                        ${product.name}
                    </div>

                    <div class="salary">
                        $<span>${product.price}</span>
                    </div>

                </div>

                <div class="del fav-del" data-id="${product.id}">
                    <i class="fa-solid fa-trash-can"></i>
                </div>

            </div>
        `;

    });

    document.querySelector(".count-fav").innerHTML = favItems.length;

    const favNum = document.querySelector(".fav-menu .num span");

    if (favNum) {
        favNum.innerHTML = favItems.length;
    }

    deleteFav();

}
function updateFavButtons() {

    const hearts = document.querySelectorAll(".icon-product-fav");

    hearts.forEach((heart) => {

        const id = +heart.dataset.id;

        const exist = favItems.some(item => item.id == id);

        if (exist) {

            heart.classList.add("active");

            heart.innerHTML =
                `<i class="fa-solid fa-heart" style="color:#ff0000;"></i>`;

        } else {

            heart.classList.remove("active");

            heart.innerHTML =
                `<i class="fa-regular fa-heart"></i>`;

        }

    });

}
function deleteFav() {

    const btnDelete = document.querySelectorAll(".fav-del");

    btnDelete.forEach((btn) => {

        btn.onclick = function () {

            const id = this.dataset.id;

            favItems = favItems.filter((item) => item.id != id);

            localStorage.setItem(
                "favProducts",
                JSON.stringify(favItems)
            );

            renderFav();

            const hearts = document.querySelectorAll(
                `.icon-product-fav[data-id="${id}"]`
            );

            hearts.forEach((heart) => {

                heart.classList.remove("active");

                heart.innerHTML =
                    `<i class="fa-regular fa-heart"></i>`;

            });

        };

    });

}


function delBTN() {
  const delItemCart = document.querySelectorAll(".del");
  delItemCart.forEach((del) => {
    del.addEventListener("click", (_) => {
      del.parentElement.remove();
      cartItem = cartItem.filter((item) => {
        return !(item.id == del.getAttribute("data-id"));
      });
      window.localStorage.setItem("cardProduct", JSON.stringify(cartItem));
      let numItemCart = document.querySelector(
        ".cart-menu .num-items .num span",
      );
      let numItemCartHeader = document.querySelector(
        "header .container .top .header-icons a:last-child .count",
      );
      numItemCart.innerHTML = `${cartItem.length}`;
      numItemCartHeader.innerHTML = `${cartItem.length}`;
      const matchingBTN = document.querySelectorAll(`.btn_add_card[data-id]`);
      matchingBTN.forEach((btn) => {
        if (btn.getAttribute("data-id") == del.getAttribute("data-id")) {
          btn.classList.remove("active");
          btn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> add to cart`;
        }
      });
      totalSalartAll();
      if (location.href.includes("checkOut")) {
        renderCart();
      }
    });
  });
}

function plusAndSub() {
  const subBTN = document.querySelectorAll(".the-num button.sub");
  const plusBTN = document.querySelectorAll(".the-num button.plus");
  subBTN.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const idEle = btn.getAttribute("data-id");
      cartItem.forEach((pro) => {
        if (pro.id == idEle) {
          if (pro.quantity > 1) {
            pro.quantity--;
            window.localStorage.setItem(
              "cardProduct",
              JSON.stringify(cartItem),
            );
            btn.nextElementSibling.innerHTML = `${pro.quantity}`;
            btn.parentElement.previousElementSibling.firstElementChild.innerHTML = `${pro.quantity * pro.price}`;
            totalSalartAll();
            if (location.href.includes("checkOut")) {
              renderCart();
            }
          }
        }
      });
    });
  });
  plusBTN.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const idEle = btn.getAttribute("data-id");
      cartItem.forEach((pro) => {
        if (pro.id == idEle) {
          pro.quantity++;
          window.localStorage.setItem("cardProduct", JSON.stringify(cartItem));
          btn.previousElementSibling.innerHTML = `${pro.quantity}`;
          btn.parentElement.previousElementSibling.firstElementChild.innerHTML = `${pro.quantity * pro.price}`;
          totalSalartAll();
          if (location.href.includes("checkOut")) {
            renderCart();
          }
        }
      });
    });
  });
}
function totalSalartAll() {
  const salaryContainer = document.querySelector(
    ".cart-menu .footer-menu .total-salary .total",
  );
  const salaryProducts = document.querySelectorAll(
    ".cart-menu .items .item .title-salary .salary span",
  );
  let totalPrice = 0;
  salaryProducts.forEach((price) => {
    totalPrice += +price.innerHTML;
  });
  salaryContainer.innerHTML = `$ ${totalPrice}`;
  if (location.href.includes("checkOut")) {
    const salaryContainerCheckOut = document.querySelector(
      ".price-total .subtotal span #subtotal",
    );
    const salaryShoppingContainerCheckOut = document.querySelector(
      ".price-total .shopping span #shopping",
    );
    const salaryTotalContainerCheckOut = document.querySelector(
      ".price-total .total span #total",
    );
    salaryContainerCheckOut.innerHTML = ` ${totalPrice}`;
    if (JSON.parse(window.localStorage.getItem("cardProduct")).length) {
      salaryShoppingContainerCheckOut.innerHTML = 20;
    } else {
      salaryShoppingContainerCheckOut.innerHTML = 0;
    }
    salaryTotalContainerCheckOut.innerHTML = `${totalPrice + +salaryShoppingContainerCheckOut.innerHTML}`;
    return totalPrice + +salaryShoppingContainerCheckOut.innerHTML;
  }
}
function switchNavMenu() {
  document
    .querySelector("header .container .bottom nav .home-nav")
    .classList.toggle("active");
}
