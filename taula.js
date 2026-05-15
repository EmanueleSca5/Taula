let desc2 = document.querySelector(".desc2");
let desc1 = document.querySelector(".desc1")
let next = document.querySelector(".next")
let prev = document.querySelector(".prev")
let nav = document.querySelector(".nav-cst")
let dropdown = document.querySelector(".dropdown")
let navCollapse = document.querySelector(".nav-collapse")



window.addEventListener("scroll", ()=>{
  if(window.scrollY > 240 ){
    nav.style.transform = "translateY(-1000px)"
  }else{
    nav.style.transform = "translateY(0px)"
  }
})


let check = true

next.addEventListener("click",()=>{
    if(check == true){
      desc1.classList.add("hidden");
      desc2.classList.add("next-page")
      check = false;
    }
})

prev.addEventListener("click", ()=>{
  if(check == false){
      desc1.classList.remove("hidden");
      desc2.classList.remove("next-page")
      check = true;
  }
})

dropdown.addEventListener("click", ()=>{
  navCollapse.classList.toggle("appear");
  document.body.classList.toggle("no-scroll")
})











let swiper = new Swiper('.swiper', {
  // Configurazione base
  loop: true, // Ricomincia da capo alla fine
  
  // Autoplay
  autoplay: {
    delay: 3000, // 3000ms = 3 secondi
    disableOnInteraction: false // Continua a scorrere anche se l'utente lo tocca
  }}) 