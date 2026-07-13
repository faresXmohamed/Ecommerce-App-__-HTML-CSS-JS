function displaySwiper(){// Initialize Swiper
var swiper = new Swiper(".slide-swp", {
    pagination: {
        el: ".swiper-pagination",
        dynamicBullets: true,
        clickable:"true",
    },
    autoplay:{
        delay:2500
    },
    effect: 'creative',
    creativeEffect: {
        prev: {
            // will set `translateZ(-400px)` on previous slides
            translate: [0, 0, -400],
        },
        next: {
            // will set `translateX(100%)` on next slides
            translate: ['100%', 0, 0],
        },
    },
    loop:true,
});
//swiper slide product
var swiper = new Swiper(".slider-product", {
    slidesPerView:5,
    spaceBetween:20,
    autoplay:{
        delay:2500
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    loop:true,
    breakpoints:{
        1200:{
            slidesPerView:5,
            spaceBetween:20
        },
        1000:{
            slidesPerView:4,
            spaceBetween:20
        },
        700:{
            slidesPerView:3,
            spaceBetween:15
        },
        0:{
            slidesPerView:2,
            spaceBetween:5
        }
    }
});}