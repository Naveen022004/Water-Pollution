// Gallery controls for the six-image water-pollution slideshow.
(function () {
    let slideIndex = 1;

    function showSlides(index) {
        const slides = document.getElementsByClassName("mySlides");
        const thumbnails = document.getElementsByClassName("demo");
        const caption = document.getElementById("caption");

        if (!slides.length) return;
        if (index > slides.length) slideIndex = 1;
        if (index < 1) slideIndex = slides.length;

        for (let i = 0; i < slides.length; i += 1) {
            slides[i].style.display = "none";
        }
        for (let i = 0; i < thumbnails.length; i += 1) {
            thumbnails[i].classList.remove("active");
        }

        slides[slideIndex - 1].style.display = "block";
        if (thumbnails[slideIndex - 1]) {
            thumbnails[slideIndex - 1].classList.add("active");
        }

        if (caption) {
            const image = slides[slideIndex - 1].querySelector("img");
            caption.textContent = image ? image.alt : "";
        }
    }

    // The existing HTML uses inline onclick handlers for these controls.
    window.plusSlides = function (step) {
        showSlides(slideIndex += step);
    };

    window.currentSlide = function (index) {
        showSlides(slideIndex = index);
    };

    document.addEventListener("DOMContentLoaded", function () {
        showSlides(slideIndex);
    });
})();
