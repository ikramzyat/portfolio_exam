// Mise à jour automatique de l'année dans le footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear().toString();
}

// Gestion simple du formulaire de contact (sans backend)
const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

if (contactForm && feedback) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !message) {
      feedback.textContent = "Merci de remplir tous les champs.";
      feedback.classList.remove("success");
      feedback.classList.add("error");
      return;
    }

    // Ici tu pourrais envoyer les données vers un vrai backend
    // Pour l'instant on affiche juste un message de confirmation côté client.
    feedback.textContent =
      "Merci pour ton message, je te répondrai dès que possible !";
    feedback.classList.remove("error");
    feedback.classList.add("success");

    contactForm.reset();
  });
}

// Animation des barrettes de compétences au survol
const skillBars = document.querySelectorAll(".skill-bar");

skillBars.forEach((bar) => {
  const fill = bar.querySelector(".skill-bar-fill");
  if (!fill) return;

  bar.addEventListener("mouseenter", () => {
    const fullWidth = fill.offsetWidth;
    // Réinitialise à 0 pour démarrer l'animation
    fill.style.transition = "none";
    fill.style.width = "0px";

    // Forcer le recalcul pour que le navigateur prenne en compte la valeur 0
    // avant de relancer la transition vers la largeur finale.
    void fill.offsetWidth;

    fill.style.transition = "width 1.1s ease-out";
    fill.style.width = fullWidth + "px";

    // Une fois la transition terminée, on nettoie les styles inline
    const onTransitionEnd = () => {
      fill.style.transition = "";
      fill.style.width = "";
      fill.removeEventListener("transitionend", onTransitionEnd);
    };

    fill.addEventListener("transitionend", onTransitionEnd);
  });
});