// FAQ Toggle
document.querySelectorAll(".faq-item").forEach((item) => {
	item.addEventListener("click", () => {
		item.classList.toggle("active");
	});
});

// Nav toggle
document.querySelector(".nav-toggle")?.addEventListener("click", () => {
	document.querySelector(".nav").classList.toggle("show");
});
