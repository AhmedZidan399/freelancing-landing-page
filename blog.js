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

// Search Function
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const articles = document.querySelectorAll(".article-card");

searchBtn.addEventListener("click", () => {
	const term = searchInput.value.toLowerCase();
	articles.forEach((article) => {
		const title = article.querySelector("h4").innerText.toLowerCase();
		article.style.display = title.includes(term) ? "block" : "none";
	});
});
