let panier = [];
let total = 0;

function ajouter(nom, prix) {
 panier.push(nom + " - " + prix + " FCFA");
 total = total + prix;
 document.getElementById("nb-panier").textContent = panier.length;
 alert(nom + " ajoute au panier !");
}

function voirPanier() {
 document.getElementById("popup-panier").style.display = "flex";
 if (panier.length === 0) {
 document.getElementById("liste-panier").textContent = "Ton panier est vide.";
 } else {
 document.getElementById("liste-panier").textContent = panier.join(" | ");
 }
 document.getElementById("total-panier").textContent = total;
}

function fermerPanier() {
 document.getElementById("popup-panier").style.display = "none";
}

function commanderPanier() {
 if (panier.length === 0) {
 alert("Ton panier est vide. Ajoute d'abord un article.");
 return;
 }
 let message = "Bonjour FANNY PUR, je veux commander: " + panier.join(", ") + " | Total: " + total + " FCFA";
 let lien = "https://wa.me/237693567747?text=" + encodeURIComponent(message);
 window.open(lien, "_blank");
}
