let slideIndex = 0;
const slides = document.querySelectorAll(".slide");
function moveSlide(n) {
    slides[slideIndex].classList.remove("active");
    slideIndex = (slideIndex + n + slides.length) % slides.length;
    slides[slideIndex].classList.add("active");
}
document.addEventListener("DOMContentLoaded", () => {
    slides[slideIndex].classList.add("active");
});


document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("contact-form").addEventListener("submit", function (event) {
        event.preventDefault(); // Prevent default form submission

        let name = document.querySelector("input[name='name']").value;
        let email = document.querySelector("input[name='email']").value;
        let message = document.querySelector("textarea[name='message']").value;

        if (!name || !email || !message) {
            alert("Please fill out all fields.");
            return;
        }

        // Construct email message using EmailJS or a similar service
        emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
            name: name,
            email: email,
            message: message
        }).then(function(response) {
            console.log("SUCCESS!", response.status, response.text);
            document.getElementById("contact-form").reset();
            document.getElementById("success-message").style.display = "block";
        }, function(error) {
            console.log("FAILED...", error);
            alert("Something went wrong. Please try again later.");
        });
    });
});



let index = 0;
    function moveSlide(direction) {
        const slides = document.querySelectorAll(".experience-card");
        const totalSlides = slides.length;

        slides[index].style.display = "none";
        index = (index + direction + totalSlides) % totalSlides;
        slides[index].style.display = "block";
    }

    document.addEventListener("DOMContentLoaded", function () {
        const slides = document.querySelectorAll(".experience-card");
        slides.forEach((slide, i) => slide.style.display = i === 0 ? "block" : "none");
    });