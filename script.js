// Subscribe/Message Send Function
function subscribe() {
  const email = document.getElementById("email").value;
  const message = document.getElementById("message");

  if (email.includes("@")) {
    message.style.display = "block";
    setTimeout(() => {
      message.style.display = "none";
    }, 3000);
  } else {
    alert("Please enter a valid email address.");
  }
}

// Dynamic Year in Footer
document.getElementById("year").textContent = new Date().getFullYear();

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});