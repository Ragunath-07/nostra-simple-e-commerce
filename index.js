var sidenav = document.getElementById("side-nav")
var menuicon = document.getElementById("menu-icon")
var closenav = document.getElementById("close-nav")
var offer = document.getElementById("offer-section")
var closeoffer = document.getElementById("close-offer")

menuicon.addEventListener("click", function () {
    sidenav.style.left = 0
})

closenav.addEventListener("click",function(){
    sidenav.style.left = "-50%"
})

closeoffer.addEventListener("click",function(){
    offer.style.display = "none"
})
