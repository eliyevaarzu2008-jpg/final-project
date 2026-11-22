const menuOpen = document.querySelector('#menu-open');
const menuClose = document.querySelector('#menu-close');

menuOpen. addEventListener("click",() => { 
    document.body.classList.toggle("show-mobile-menu");
});

menuClose.addEventListener("click", () =>{
    document.body.classList.remove("show-mobile-menu");
});
menuClose.addEventListener("click",() => menuOpen.click());