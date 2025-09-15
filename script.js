function getRandomInt(max) {
  return Math.floor(Math.random() * max)
}

let nbrSecret = getRandomInt(101)

// créer des fonctions et les appeler

function findNumber() {


let userNumberText = document.getElementById("userNumber")
let btnValidation = document.getElementById("btnValidation")
  console.log(nbrSecret)

  
userNumberText.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    btnValidation.click()
  }
})
btnValidation.addEventListener("click", () => {
let userNumber = parseInt(userNumberText.value)

    let nbreTape = document.querySelector(".nbreTape")
    nbreTape.innerHTML = `${userNumber}`

// le nombre secret est plus grand
  if (userNumber < nbrSecret && userNumber >=0){
    let gifPlus = document.getElementById("plus")
    let gifMoins = document.getElementById("moins")
    gifPlus.classList.remove("hidden")
    if(gifMoins) {
      gifMoins.classList.add("hidden")
    }

    let malin = document.getElementById("malin")
      if("malin") {
        malin.classList.add("hidden")
      }
    userNumberText.value =""
    userNumberText.focus()


// le nombre secret est plus petit
  } if (userNumber > nbrSecret && userNumber<=100) {
    let gifMoins = document.getElementById("moins")
    let gifPlus = document.getElementById("plus")
    gifMoins.classList.remove("hidden")
    if(gifPlus) {
      gifPlus.classList.add("hidden")
    }

      let malin = document.getElementById("malin")
      if("malin") {
        malin.classList.add("hidden")
      }
    userNumberText.value =""
    userNumberText.focus()
    
// le nombre n'est pas dans la zone de recherche
    } if (userNumber<0 || userNumber>100) {
      console.log("On a dit entre 0 et 100 gros malin !")
      let malin = document.getElementById("malin")
      malin.classList.remove("hidden")
      userNumberText.value =""
    userNumberText.focus()
    

   // Le nombre correspond 
   } if (userNumber === nbrSecret) {
      let gifMoins = document.getElementById("moins")
      let gifPlus = document.getElementById("plus")
      let gifBravo = document.getElementById("bravo")
      let nbreTape = document.querySelector(".nbreTape")
        nbreTape.remove()
      
      gifBravo.classList.remove("hidden")
      if(gifPlus) {
      gifPlus.classList.add("hidden")
      } if(gifMoins) {
      gifMoins.classList.add("hidden")
      }

btnValidation.disabled= true
userNumberText.value =""
let affichageNbre = document.getElementById("nbreAdeviner")
affichageNbre.textContent = nbrSecret

setTimeout(() => {
  // Synthétiser sur css
  btnValidation.textContent = "↻ Rejouer ? 😁"
  btnValidation.style.backgroundColor = "#520b48"
  btnValidation.style.color = "white"
  btnValidation.style.fontWeight = "bold"
  btnValidation.disabled = false;
}, 5000)

btnValidation.addEventListener("click",() => {
  location.reload()
})

    }

})
  }

  

 


findNumber()