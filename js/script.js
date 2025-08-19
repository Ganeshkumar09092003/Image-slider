let currentSlideIndex = 0;
let interval;
const slides = document.getElementsByClassName("carousel-slide");
const dots = document.getElementsByClassName("dot");
function showSlide(index) {
        const slides = document.getElementsByClassName("carousel-slide");
        const dots = document.getElementsByClassName("dot");
        resetInterval();
        // Circular navigation
        if (index >= slides.length) {
          currentSlideIndex = 0;
        } else if (index < 0) {
          currentSlideIndex = slides.length - 1;
        } else {
          currentSlideIndex = index;
        }

        for (let i = 0; i < slides.length; i++) {
          slides[i].style.display = "none";
        }

        for (let i = 0; i < dots.length; i++) {
          dots[i].className = dots[i].className.replace(" dot-active", "");
        }

        slides[currentSlideIndex].style.display = "block";
        dots[currentSlideIndex].className += " dot-active";
        const popupImage = document.getElementById("popup-image");
        popupImage.src = slides[currentSlideIndex].src;
      }

function changeSlide(n) {
    showSlide(currentSlideIndex + n);
}

function currentSlide(n) {
    showSlide(n);
}
function resetInterval() {
  clearInterval(interval);
  interval = setInterval(() => {
    changeSlide(1);
  }, 3000);
}
function openPopup() {
  clearInterval(interval); 
  let popup = document.getElementById("imagePopup");
  // let popupImage = document.getElementById("popup-image");
  popup.style.display = "flex";
}

function closePopup() {
  const modal = document.getElementById("imagePopup");
  modal.style.display = "none";
  resetInterval(); 
}

      // Initialize carousel on page load
showSlide(currentSlideIndex);
resetInterval();
