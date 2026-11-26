const compteur = document.createElement("span");
 compteur.textContent = " Panier: 0";
 compteur.style.marginLeft = "15px";
 compteur.style.fontWeight = "bold";
 compteur.style.color = "goldenrod";

 const navbar = document.querySelector(".navbar");
 if (navbar) {
 navbar.appendChild(compteur);
 }

 const boutons = document.querySelectorAll(".btn");
 boutons.forEach(function(bouton) {
 bouton.addEventListener("click", function(e) {
 e.preventDefault();
 panier = panier + 1;
 compteur.textContent = " Panier: " + panier;
 let ancienTexte = bouton.textContent;
 bouton.textContent = "Ajoute ! Merci";
 bouton.style.background = "goldenrod";
 bouton.style.color = "black";
 setTimeout(function() {
 bouton.textContent = ancienTexte;
 bouton.style.background = "black";
 bouton.style.color = "white";
 }, 1500);
 });
 });

 const liens = document.querySelectorAll(".nav-links a");
 liens.forEach(function(lien) {
 lien.addEventListener("click", function() {
 liens.forEach(function(l) { l.style.color = "black"; });
 lien.style.color = "goldenrod";
 });
 });
});
