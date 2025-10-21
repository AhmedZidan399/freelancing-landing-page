document.addEventListener("DOMContentLoaded", () => {
	// === Mobile nav toggle ===
	const toggle = document.querySelector(".nav-toggle");
	const nav = document.querySelector(".nav");
	toggle?.addEventListener("click", () => nav.classList.toggle("show"));

	// === Contact form ===
	const form = document.getElementById("contactForm");
	form?.addEventListener("submit", (e) => {
		e.preventDefault();
		const name = document.getElementById("name").value.trim();
		const phone = document.getElementById("phone").value.trim();
		const message = document.getElementById("message").value.trim();

		if (!name || !phone || !message) {
			alert("يرجى تعبئة جميع الحقول المطلوبة.");
			return;
		}

		// Simple phone validation
		const phonePattern = /^[0-9+\-\s]{8,15}$/;
		if (!phonePattern.test(phone)) {
			alert("يرجى إدخال رقم هاتف صحيح.");
			return;
		}

		alert("✅ تم إرسال طلبك بنجاح! سنتواصل معك قريبًا.");
		form.reset();

		// Smooth scroll to testimonials or back to top
		window.scrollTo({ top: 0, behavior: "smooth" });
	});
});
