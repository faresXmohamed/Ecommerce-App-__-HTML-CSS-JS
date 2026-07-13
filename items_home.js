fetch("products.json")
  .then((response) => response.json())
  .then((data) => {
    const itemInCart =
    JSON.parse(window.localStorage.getItem("cardProduct")) || [];
    const itemInFav =
    JSON.parse(localStorage.getItem("favProducts")) || [];

    const myProductsDeals = document.getElementById("swiper_items_sale");
    const myProductsElectronics = document.getElementById(
      "swiper_items_electronics",
    );
    const myProductsAppliances = document.getElementById(
      "swiper_items_appliances",
    );
    const myProductsMobiles = document.getElementById("swiper_items_mobiles");
    data.forEach((product) => {
      let res = itemInCart.some((proLS) => proLS.id === product.id);
      let favRes = itemInFav.some((proLS) => proLS.id === product.id);
      if (product.old_price) {
        myProductsDeals.innerHTML += `
                        <div class="swiper-slide product">
                        <span class="sale_present">%${Math.round(((product.old_price - product.price) / product.old_price) * 100)}</span>
                        <div class="img_product">
                            <a href="#">
                                <img src=${product.img} alt="">
                            </a>
                        </div>
                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>
                        <p class="name_product"><a href="#">
                            ${product.name}
                        </a>
                        </p>
                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            <p class="old-price"><del>${product.old_price}</del></p>
                        </div>
                        <div class="icons">
                            <span class="btn_add_card ${res ? "active" : ""}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i>${res ? "item in cart" : "add to cart"}
                            </span>
                            <span class="icon-product-fav ${favRes ? "active" : ""}" data-id="${product.id}">
                                <i class="${favRes ? "fa-solid" : "fa-regular"} fa-heart"
                                style="${favRes ? "color:#ff0000;" : ""}">
                                </i>
                            </span>
                        </div> 
                    </div>
            `;
      }
      if (product.catetory === "electronics") {
        if (product.old_price) {
          myProductsElectronics.innerHTML += `
                                    <div class="swiper-slide product">
                            <span class="sale_present">%${Math.round(((product.old_price - product.price) / product.old_price) * 100)}</span>
                            <div class="img_product">
                                <a href="#">
                                    <img src=${product.img} alt="">
                                </a>
                            </div>
                            <div class="stars">
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                            </div>
                            <p class="name_product"><a href="#">
                                ${product.name}
                            </a>
                            </p>
                            <div class="price">
                                <p><span>$${product.price}</span></p>
                                <p class="old-price"><del>${product.old_price}</del></p>
                            </div>
                            <div class="icons">
                                <span class="btn_add_card ${res ? "active" : ""}" data-id="${product.id}">
                                    <i class="fa-solid fa-cart-shopping"></i>${res ? "item in cart" : "add to cart"}
                                </span>
                            <span class="icon-product-fav ${favRes ? "active" : ""}" data-id="${product.id}">
                                <i class="${favRes ? "fa-solid" : "fa-regular"} fa-heart"
                                style="${favRes ? "color:#ff0000;" : ""}">
                                </i>
                            </span>
                            </div> 
                        </div>
                `;
        } else {
          myProductsElectronics.innerHTML += `
                                <div class="swiper-slide product">
                        <div class="img_product">
                            <a href="#">
                                <img src=${product.img} alt="">
                            </a>
                        </div>
                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>
                        <p class="name_product"><a href="#">
                            ${product.name}
                        </a>
                        </p>
                        <div class="price">
                            <p><span>$${product.price}</span></p>
                        </div>
                        <div class="icons">
                            <span class="btn_add_card ${res ? "active" : ""}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i>${res ? "item in cart" : "add to cart"}
                            </span>
                            <span class="icon-product-fav ${favRes ? "active" : ""}" data-id="${product.id}">
                                <i class="${favRes ? "fa-solid" : "fa-regular"} fa-heart"
                                style="${favRes ? "color:#ff0000;" : ""}">
                                </i>
                            </span>
                        </div> 
                    </div>
            `;
        }
      }
      if (product.catetory === "appliances") {
        if (product.old_price) {
          myProductsAppliances.innerHTML += `
                                    <div class="swiper-slide product">
                            <span class="sale_present">%${Math.round(((product.old_price - product.price) / product.old_price) * 100)}</span>
                            <div class="img_product">
                                <a href="#">
                                    <img src=${product.img} alt="">
                                </a>
                            </div>
                            <div class="stars">
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                            </div>
                            <p class="name_product"><a href="#">
                                ${product.name}
                            </a>
                            </p>
                            <div class="price">
                                <p><span>$${product.price}</span></p>
                                <p class="old-price"><del>${product.old_price}</del></p>
                            </div>
                            <div class="icons">
                                <span class="btn_add_card ${res ? "active" : ""}" data-id="${product.id}">
                                    <i class="fa-solid fa-cart-shopping"></i>${res ? "item in cart" : "add to cart"}
                                </span>
                            <span class="icon-product-fav ${favRes ? "active" : ""}" data-id="${product.id}">
                                <i class="${favRes ? "fa-solid" : "fa-regular"} fa-heart"
                                style="${favRes ? "color:#ff0000;" : ""}">
                                </i>
                            </span>
                            </div> 
                        </div>
                `;
        } else {
          myProductsAppliances.innerHTML += `
                                <div class="swiper-slide product">
                        <div class="img_product">
                            <a href="#">
                                <img src=${product.img} alt="">
                            </a>
                        </div>
                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>
                        <p class="name_product"><a href="#">
                            ${product.name}
                        </a>
                        </p>
                        <div class="price">
                            <p><span>$${product.price}</span></p>
                        </div>
                        <div class="icons">
                            <span class="btn_add_card ${res ? "active" : ""}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i>${res ? "item in cart" : "add to cart"}
                            </span>
                            <span class="icon-product-fav ${favRes ? "active" : ""}" data-id="${product.id}">
                                <i class="${favRes ? "fa-solid" : "fa-regular"} fa-heart"
                                style="${favRes ? "color:#ff0000;" : ""}">
                                </i>
                            </span>
                        </div> 
                    </div>
            `;
        }
      }
      if (product.catetory === "mobiles") {
        if (product.old_price) {
          myProductsMobiles.innerHTML += `
                                    <div class="swiper-slide product">
                            <span class="sale_present">%${Math.round(((product.old_price - product.price) / product.old_price) * 100)}</span>
                            <div class="img_product">
                                <a href="#">
                                    <img src=${product.img} alt="">
                                </a>
                            </div>
                            <div class="stars">
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                            </div>
                            <p class="name_product"><a href="#">
                                ${product.name}
                            </a>
                            </p>
                            <div class="price">
                                <p><span>$${product.price}</span></p>
                                <p class="old-price"><del>${product.old_price}</del></p>
                            </div>
                            <div class="icons">
                                <span class="btn_add_card ${res ? "active" : ""}" data-id="${product.id}">
                                    <i class="fa-solid fa-cart-shopping"></i>${res ? "item in cart" : "add to cart"}
                                </span>
                                <span class="icon-product-fav ${favRes ? "active" : ""}" data-id="${product.id}">
                                    <i class="${favRes ? "fa-solid" : "fa-regular"} fa-heart"
                                    style="${favRes ? "color:#ff0000;" : ""}">
                                    </i>
                                </span>
                            </div> 
                        </div>
                `;
        } else {
          myProductsMobiles.innerHTML += `
                                <div class="swiper-slide product">
                        <div class="img_product">
                            <a href="#">
                                <img src=${product.img} alt="">
                            </a>
                        </div>
                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>
                        <p class="name_product"><a href="#">
                            ${product.name}
                        </a>
                        </p>
                        <div class="price">
                            <p><span>$${product.price}</span></p>
                        </div>
                        <div class="icons"> 
                            <span class="btn_add_card ${res ? "active" : ""}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i>${res ? "item in cart" : "add to cart"}
                            </span>
                            <span class="icon-product-fav ${favRes ? "active" : ""}" data-id="${product.id}">
                                <i class="${favRes ? "fa-solid" : "fa-regular"} fa-heart"
                                style="${favRes ? "color:#ff0000;" : ""}">
                                </i>
                            </span>
                        </div> 
                    </div>
            `;
        }
      }
    });
    displaySwiper();
    setTimeout(() => {
        if (typeof updateFavButtons === "function") {
            updateFavButtons();
        }
    }, 0);

  });
