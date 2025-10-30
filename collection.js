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

// Selecting Collection functionality

var search = document.getElementById("search")
var collectioncontainer = document.getElementById("collection-container")
var productlist = collectioncontainer.querySelectorAll("div")

search.addEventListener("keyup",function(){
    var enteredvalue = event.target.value.toUpperCase()

    for(count = 0 ; count<productlist.length ; count++)
    {
        var productname = productlist[count].querySelector("h1").textContent

        if(productname.toUpperCase().indexOf(enteredvalue)<0)
        {
            productlist[count].style.display = "none"
        }
        else{
            productlist[count].style.display = "block" 
        }
    }
})