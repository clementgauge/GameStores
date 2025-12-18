// Execute le code une foi que la pages est completement chargé
window.onload = function() {
  
  // Récupère le panier dans le localStorage et crée un panier vide si il y a rien
  let panier = JSON.parse(localStorage.getItem("panier")) || [];

  // Sélectionne le conteneur où afficher les jeux du panier
  let container = document.querySelector(".PRIXJEUX");

  // Fonction pour calculer le prix total du panier de tout les jeux achetés
  function updateTotal() {
    // Calcule la somme totale : prix fois quantité pour chaque jeu
    let total = panier.reduce((sum, item) => sum + item.prix * item.quantite, 0);

    // Affiche le total dans .total p.
    document.querySelector(".total p").textContent = `${total.toFixed(2)} €`;

    // Met à jour le localStorage avec le panier modifié
    localStorage.setItem("panier", JSON.stringify(panier));
  }

  // Fonction pour afficher le contenu du panier
  function afficherPanier() {
    // Vide l'affichage avant de reconstruire
    container.innerHTML = "";

    // Si le panier est vide, message d’information
    if (panier.length === 0) {
      container.innerHTML = "<p>Votre panier est vide</p>";
      return;
    }

    // Parcourt chaque article du panier
    panier.forEach((item, index) => {
      // Permet de crée un div pour chaque ligne de jeu
      let div = document.createElement("div");
      div.classList.add("ligne-jeu");

  //chatgpt :  
      // Ajoute le contenu HTML du jeu
      div.innerHTML = `
        <img src="../IMAGE/${item.image}" alt="${item.nom}">
        <div>
          <h2>${item.nom}</h2>
          <p>${item.prix.toFixed(2)} €</p>
          <label>Quantité :</label>
          <input type="number" min="1" value="${item.quantite}" class="qte${index}">
          <button class="delete${index}">Supprimer</button>
        </div>
      `;
      
      // Ajoute le bloc dans le container
      container.appendChild(div);

      // Gestion du changement de quantité
      document.querySelector(`.qte${index}`).addEventListener("input", e => {
        panier[index].quantite = parseInt(e.target.value); // Met à jour la quantité
        updateTotal(); // Recalcule le total
      });




//Supprimer le prix, dans le tableau, dans le panier...
      // Gestion du bouton supprimer
      document.querySelector(`.delete${index}`).addEventListener("click", () => {
        panier.splice(index, 1); // Retire l'article du tableau
        afficherPanier();        // Rafraîchit l'affichage
        updateTotal();           // Met à jour le total
      });
    });

    // Met à jour le total après l’affichag
    updateTotal();
  }

  // Appelle la fonction pour afficher le panier au chargement
  afficherPanier();

  // Bouton pour vider complètement le panier
  document.querySelector(".viderPanier").addEventListener("click", () => {
    panier = [];                   // Vide le tableau
    localStorage.removeItem("panier"); // Supprime le panier enregistré
    afficherPanier();              // Rafraîchit
    updateTotal();                 // Remet le total à 0
  });
};
