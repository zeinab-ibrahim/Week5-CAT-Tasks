// Get Slider Items | Array.form [ES6 Feature]
var sliderItems = Array.from(document.querySelectorAll(".slider-container img"))

// Get Number Of Slides
var slidesCount = sliderItems.length

// Set Current Slide
var currentSlide = 1;

// Slide Number Element
var slideNumberElement = document.getElementById("slide-number")

// Previous and Next Buttons
var nextButton = document.getElementById("next") 
var prevButton = document.getElementById("prev")

// Handle Click on Previous and Next Buttons
//مينفعش استخدم الاقواس وانا بنادي الفانكشن لان كدا هبقي بقول يتنفذ فورا
nextButton.onclick = nextSlide 
prevButton.onclick = prevSlide

// Create The Main UL Element
var paginationElement = document.createElement("ul")

// Set ID On Created Ul Element
paginationElement.setAttribute("id", "pagination-ul")

// Create List Items Based On Slides Count
for (var i = 1; i <= slidesCount; i++) {

  // Create The LI
  var paginationItem = document.createElement("li")

  // Set Custom Attribute 
  paginationItem.setAttribute("data-index", i)

  // Set Item Content
  //هحط جواه تيكست اللي هو عبارة عن الرقم اللي بييجي من التكرار
  paginationItem.appendChild(document.createTextNode(i))

  // Append Items to The Main Ul List
  //append بيضيف العنصر في الاول انما prepend بيضيف العنصر في الاول
  paginationElement.appendChild(paginationItem)
}

// Add The Created UL Element to The Page
document.getElementById("indicators").appendChild(paginationElement)

// Get The New Created UL
var paginationCreatedUl = document.getElementById("pagination-ul")

// Get Pagination Items | Array.form [ES6 Feature]
var paginationBullets = Array.from(document.querySelectorAll("#pagination-ul li"))

// Loop Through All Bullets Items
for (var i = 0; i < paginationBullets.length; i++) {

  paginationBullets[i].onclick = function() {

    currentSlide = parseInt(this.getAttribute('data-index'));

    TheCheker()

  }

}

// Trigger The Checker Function
TheCheker()

//Next slide Function

function nextSlide() {

  if (nextButton.classList.contains("disabled")) {

    // Do Nothing
    return false;

  } else {

    currentSlide++;

    TheCheker()
  }

}

//Pext slide Function
function prevSlide() {

  if (prevButton.classList.contains("disabled")) {

    // Do Nothing
    return false;

  } else {

    currentSlide--;

    TheCheker()
  }

}

//Create The Cheker Function
function TheCheker() {

  // Set The Slide Number
  slideNumberElement.textContent = `Slide# ${currentSlide} of  ${slidesCount  }`

  // Remove All Active Classes
  removeAllActive();

  // Set Active Class On Current Slide
  sliderItems[currentSlide - 1].classList.add("active")

  // Set Active Class on Current Pagination Item
  paginationCreatedUl.children[currentSlide - 1].classList.add("active")

  // Check if Current Slide is The Last
  if (currentSlide == 1) {

    // Add Disabled Class on  Button
    prevButton.classList.add("disabled")

  } else {

    //Remove Disabled Class on Previous Button
    prevButton.classList.remove("disabled")

  }

  // Check if Current Slide is The Last
  if (currentSlide == slidesCount) {

    // Add Disabled Class On Next Button
    nextButton.classList.add("disabled")

  } else {

    //Remove Disabled Class From Next Button
    nextButton.classList.remove("disabled")

  }
}

// Remove All Active Classes From Images and Pagination Bullets
function removeAllActive() {

  //Loop Through Images
  sliderItems.forEach(function(img) {

    img.classList.remove("active")

    //Loop Through Pagination Bullets
    paginationBullets.forEach(function(bullet) {
      bullet.classList.remove("active")

    })

  })
}


