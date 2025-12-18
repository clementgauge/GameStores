// Fonction pour ajouter un jeu à la liste de souhaits
function ajouterSouhait(key) {
  localStorage.setItem(key, "1"); // stocke l'état du jeu
  afficherMessage(`${key} a été ajouté à votre liste de souhaits `);
}

// Fonction de notification très beau
function afficherMessage(texte) {
  const notif = document.createElement("div");
  notif.className = "notification-souhait";
  notif.textContent = texte;
  document.body.appendChild(notif);

  // Disparition après 2.5s
  setTimeout(() => {
    notif.remove();
  }, 2500);
}

// Exécution après chargement de la page
document.addEventListener("DOMContentLoaded", () => {
  const boutons = document.querySelectorAll(".add-to-wishlist");

  boutons.forEach(bouton => {
    bouton.addEventListener("click", () => {
      const card = bouton.closest(".game-card");
      const key = card.dataset.key;
      ajouterSouhait(key);
    });
  });
});
