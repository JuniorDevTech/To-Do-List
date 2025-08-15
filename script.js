const inputElement = document.getElementById("inputElement");
const boutonElement = document.getElementById("btn");
const ulElement = document.getElementById("listeUl");
const listeContainer = document.getElementById("listeContainer");

function MettreAjour() {
  if (ulElement.children.length > 0) {
    listeContainer.style.display = "flex";
  } else {
    listeContainer.style.display = "none";
  }
}

function SauvegardeTache() {
  const taches = [];

  ulElement.querySelectorAll("li").forEach((li) => {
    const checkbox = li.querySelector("input[type='checkbox']");
    const texte = li.querySelector("span").textContent;
    const estCochee = checkbox.checked;

    taches.push({ texte, estCochee });
  });

  localStorage.setItem("taches", JSON.stringify(taches));
}

function chargerTaches() {
  const tachesSauvergarde = JSON.parse(localStorage.getItem("taches") || "[]");
  tachesSauvergarde.forEach((tache) => {
    creerTache(tache.texte, tache.estCochee);
  });

  MettreAjour();
}

function creerTache(valeur, cochee = false) {
  const newLi = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = cochee;

  const texteTache = document.createElement("span");
  texteTache.textContent = valeur;

  const boutonSupprimer = document.createElement("button");
  boutonSupprimer.textContent = "Supprimer";

  // Coche/décoche
  checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
      texteTache.style.textDecoration = "line-through";
      texteTache.style.color = "gray";
    } else {
      texteTache.style.textDecoration = "none";
      texteTache.style.color = "black";
    }

    SauvegardeTache(); // mise à jour après changement
  });

  // Supprimer
  boutonSupprimer.addEventListener("click", () => {
    newLi.remove();
    MettreAjour();
    SauvegardeTache();
  });

  // Appliquer le style initial si cochée
  if (checkbox.checked) {
    texteTache.style.textDecoration = "line-through";
    texteTache.style.color = "gray";
  }

  newLi.appendChild(checkbox);
  newLi.appendChild(texteTache);
  newLi.appendChild(boutonSupprimer);

  ulElement.appendChild(newLi);
}

function ajouterTache() {
  const valeur = inputElement.value.trim();
  if (valeur !== "") {
    creerTache(valeur);
    inputElement.value = "";
    MettreAjour();
    SauvegardeTache();
  }
}

boutonElement.addEventListener("click", ajouterTache);
chargerTaches();
