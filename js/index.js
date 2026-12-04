const formulaire = document.getElementById("formulaire");
const saisie = document.getElementById("saisie");
const liste = document.getElementById("liste");
const compteur = document.getElementById("compteur");

// Met à jour le nombre de tâches restantes
function mettreAJourCompteur() {
  const restantes = liste.querySelectorAll("li:not(.terminee)").length;
  const mot = restantes > 1 ? "tâches" : "tâche";
  compteur.textContent = `${restantes} ${mot} à faire`;
}

// Crée une tâche et l'ajoute à la liste
function ajouterTache(texte) {
  const tache = document.createElement("li");

  const libelle = document.createElement("span");
  libelle.textContent = texte;
  libelle.addEventListener("click", () => {
    tache.classList.toggle("terminee");
    mettreAJourCompteur();
  });

  const supprimer = document.createElement("button");
  supprimer.type = "button";
  supprimer.textContent = "Supprimer";
  supprimer.addEventListener("click", () => {
    tache.remove();
    mettreAJourCompteur();
  });

  tache.append(libelle, supprimer);
  liste.appendChild(tache);
  mettreAJourCompteur();
}

formulaire.addEventListener("submit", (event) => {
  event.preventDefault();
  const texte = saisie.value.trim();
  if (texte === "") return;

  ajouterTache(texte);
  saisie.value = "";
  saisie.focus();
});