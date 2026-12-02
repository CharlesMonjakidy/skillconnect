const cleComptes = "OpenCraft_comptes";
const cleSession = "OpenCraft_session";
const cleMissions = "OpenCraft_missions";
const cleCandidatures = "OpenCraft_candidatures";
const clePortfolios = "OpenCraft_portfolios";
const cleMessages = "OpenCraft_messages";
const cleActivites = "OpenCraft_activites";

const comptesExemples = [
    {
        id: "exemple-1",
        nom: "Miora Rakoto",
        email: "miora@OpenCraft.demo",
        motDePasse: "demo123",
        role: "prestataire",
        ville: "Toliara",
        metier: "Designer graphique",
        tarif: "60000",
        competences: "Illustration, Photoshop, Identité visuelle",
        description: "Je crée des identités visuelles modernes pour les marques et les entrepreneurs."
    },
    {
        id: "exemple-2",
        nom: "Andry Ravel",
        email: "andry@OpenCraft.demo",
        motDePasse: "demo123",
        role: "prestataire",
        ville: "Antananarivo",
        metier: "Développeur web",
        tarif: "100000",
        competences: "HTML, CSS, JavaScript, React",
        description: "Développeur passionné, je transforme les idées en expériences web."
    },
    {
        id: "exemple-3",
        nom: "Sarah Nomenjanahary",
        email: "sarah@OpenCraft.demo",
        motDePasse: "demo123",
        role: "prestataire",
        ville: "Toliara",
        metier: "Photographe",
        tarif: "80000",
        competences: "Photographie, Retouche, Événementiel",
        description: "Photographe créative pour vos événements et vos projets."
    }
];

const missionsInitiales = [
    {
        id: "mission-1",
        titre: "Créer un site vitrine pour une boutique",
        categorie: "Développement web",
        budget: "250000",
        description: "Nous recherchons une personne capable de créer un site vitrine responsive pour présenter une boutique locale.",
        auteur: "Équipe OpenCraft",
        date: new Date().toISOString()
    },
    {
        id: "mission-2",
        titre: "Créer une identité visuelle",
        categorie: "Design graphique",
        budget: "120000",
        description: "Création d'un logo, d'une palette de couleurs et de quelques visuels pour une nouvelle marque.",
        auteur: "Équipe OpenCraft",
        date: new Date().toISOString()
    },
    {
        id: "mission-3",
        titre: "Gérer les réseaux sociaux",
        categorie: "Marketing digital",
        budget: "180000",
        description: "Préparer des publications et aider une petite entreprise à développer sa présence en ligne.",
        auteur: "Équipe OpenCraft",
        date: new Date().toISOString()
    },
    {
        id: "mission-4",
        titre: "Photographier des produits",
        categorie: "Photographie",
        budget: "90000",
        description: "Réaliser une série de photos propres et lumineuses pour un catalogue de produits.",
        auteur: "Équipe OpenCraft",
        date: new Date().toISOString()
    }
];

let utilisateurActuel = null;
let conversationsActuelles = [];
let notificationTemps = null;

function lireDonnees(cle, valeurParDefaut) {
    try {
        const donnees = localStorage.getItem(cle);
        return donnees ? JSON.parse(donnees) : valeurParDefaut;
    } catch (erreur) {
        return valeurParDefaut;
    }
}

function enregistrerDonnees(cle, donnees) {
    localStorage.setItem(cle, JSON.stringify(donnees));
}

function initialiserDonnees() {
    if (!localStorage.getItem(cleComptes)) {
        enregistrerDonnees(cleComptes, comptesExemples);
    }

    if (!localStorage.getItem(cleMissions)) {
        enregistrerDonnees(cleMissions, missionsInitiales);
    }

    if (!localStorage.getItem(cleCandidatures)) {
        enregistrerDonnees(cleCandidatures, []);
    }

    if (!localStorage.getItem(clePortfolios)) {
        enregistrerDonnees(clePortfolios, []);
    }

    if (!localStorage.getItem(cleMessages)) {
        enregistrerDonnees(cleMessages, []);
    }

    if (!localStorage.getItem(cleActivites)) {
        enregistrerDonnees(cleActivites, []);
    }
}

function afficherNotification(texte) {
    const notification = document.getElementById("notification");

    notification.textContent = texte;
    notification.classList.add("visible");

    clearTimeout(notificationTemps);

    notificationTemps = setTimeout(function () {
        notification.classList.remove("visible");
    }, 3000);
}

function obtenirInitiales(nom) {
    return nom
        .trim()
        .split(" ")
        .slice(0, 2)
        .map(function (mot) {
            return mot.charAt(0).toUpperCase();
        })
        .join("");
}

function formaterMontant(montant) {
    if (!montant || Number(montant) === 0) {
        return "Budget à discuter";
    }

    return Number(montant).toLocaleString("fr-FR") + " Ar";
}

function ajouterActivite(texte) {
    const activites = lireDonnees(cleActivites, []);

    activites.unshift({
        texte: texte,
        date: new Date().toISOString()
    });

    enregistrerDonnees(cleActivites, activites.slice(0, 8));
}

function afficherAvatar(element, utilisateur, classeImage) {
    if (!element) return;
    element.innerHTML = "";
    if (utilisateur.photo) {
        const image = document.createElement("img");
        image.src = utilisateur.photo;
        image.alt = "Photo de profil";
        image.className = classeImage || "image-avatar";
        element.appendChild(image);
    } else {
        element.textContent = obtenirInitiales(utilisateur.nom);
    }
}

function actualiserPhotosProfil() {
    afficherAvatar(document.getElementById("avatarMenu"), utilisateurActuel, "image-avatar");
    afficherAvatar(document.getElementById("avatarEntete"), utilisateurActuel, "image-avatar");
    afficherAvatar(document.getElementById("apercuPhotoProfil"), utilisateurActuel, "image-avatar");
}

function ouvrirApplication(utilisateur) {
    utilisateurActuel = utilisateur;

    document.getElementById("ecranAuthentification").classList.add("cache");
    document.getElementById("application").classList.remove("cache");

    document.getElementById("nomMenu").textContent = utilisateur.nom;
    document.getElementById("roleMenu").textContent = utilisateur.role === "prestataire"
        ? "Prestataire"
        : "Recherche de talents";

    actualiserPhotosProfil();
    document.getElementById("prenomAccueil").textContent = utilisateur.nom.split(" ")[0].toUpperCase();
    document.getElementById("application").classList.remove("apparition-connexion");
    void document.getElementById("application").offsetWidth;
    document.getElementById("application").classList.add("apparition-connexion");

    remplirProfil();
    actualiserTableau();
    afficherMissions();
    afficherTalents();
    afficherPortfolio();
    afficherCandidatures();
    afficherMessages();

    const date = new Date();
    document.getElementById("dateTableau").textContent = date.toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    }).toUpperCase();
}

function fermerSession() {
    const confirmer = window.confirm("Veux-tu vraiment te déconnecter de ton compte OpenCraft ?");
    if (!confirmer) return;

    localStorage.removeItem(cleSession);
    utilisateurActuel = null;

    document.getElementById("application").classList.add("cache");
    document.getElementById("ecranAuthentification").classList.remove("cache");
    document.getElementById("formulaireConnexion").reset();

    afficherNotification("Tu es déconnecté.");
}

function changerOngletAuthentification(onglet) {
    const connexion = onglet === "connexion";

    document.getElementById("ongletConnexion").classList.toggle("actif", connexion);
    document.getElementById("ongletInscription").classList.toggle("actif", !connexion);
    document.getElementById("formulaireConnexion").classList.toggle("cache", !connexion);
    document.getElementById("formulaireInscription").classList.toggle("cache", connexion);
}

function connecterUtilisateur(evenement) {
    evenement.preventDefault();

    const email = document.getElementById("emailConnexion").value.trim().toLowerCase();
    const motDePasse = document.getElementById("motDePasseConnexion").value;
    const comptes = lireDonnees(cleComptes, []);
    const utilisateur = comptes.find(function (compte) {
        return compte.email.toLowerCase() === email && compte.motDePasse === motDePasse;
    });

    if (!utilisateur) {
        document.getElementById("messageConnexion").textContent = "Adresse e-mail ou mot de passe incorrect.";
        return;
    }

    const boutonConnexion = document.querySelector("#formulaireConnexion button[type='submit']");
    const texteInitial = boutonConnexion.innerHTML;
    boutonConnexion.disabled = true;
    boutonConnexion.innerHTML = "CONNEXION RÉUSSIE ✓";
    boutonConnexion.classList.add("connexion-validee");

    localStorage.setItem(cleSession, utilisateur.id);
    ajouterActivite("Connexion à OpenCraft.");

    window.setTimeout(function () {
        boutonConnexion.disabled = false;
        boutonConnexion.innerHTML = texteInitial;
        boutonConnexion.classList.remove("connexion-validee");
        ouvrirApplication(utilisateur);
        afficherNotification("Bienvenue sur OpenCraft, " + utilisateur.nom + " !");
    }, 650);
}

function creerCompte(evenement) {
    evenement.preventDefault();

    const nom = document.getElementById("nomInscription").value.trim();
    const email = document.getElementById("emailInscription").value.trim().toLowerCase();
    const motDePasse = document.getElementById("motDePasseInscription").value;
    const role = document.getElementById("roleInscription").value;
    const comptes = lireDonnees(cleComptes, []);

    const compteExiste = comptes.some(function (compte) {
        return compte.email.toLowerCase() === email;
    });

    if (compteExiste) {
        document.getElementById("messageInscription").textContent = "Cette adresse e-mail possède déjà un compte.";
        return;
    }

    if (motDePasse.length < 6) {
        document.getElementById("messageInscription").textContent = "Le mot de passe doit contenir au moins 6 caractères.";
        return;
    }

    const nouveauCompte = {
        id: "membre-" + Date.now(),
        nom: nom,
        email: email,
        motDePasse: motDePasse,
        role: role,
        ville: "Toliara",
        metier: "",
        tarif: "",
        competences: "",
        description: ""
    };

    comptes.push(nouveauCompte);
    enregistrerDonnees(cleComptes, comptes);
    localStorage.setItem(cleSession, nouveauCompte.id);
    ajouterActivite("Création de ton compte OpenCraft.");

    document.getElementById("formulaireInscription").reset();
    ouvrirApplication(nouveauCompte);
}

function changerPage(nomPage) {
    const pages = document.querySelectorAll(".page");
    const boutons = document.querySelectorAll(".lien-navigation[data-page]");
    const pageDemandee = document.getElementById("page" + nomPage.charAt(0).toUpperCase() + nomPage.slice(1));

    if (!pageDemandee) {
        return;
    }

    pages.forEach(function (page) {
        page.classList.remove("active");
    });

    pageDemandee.classList.add("active");

    boutons.forEach(function (bouton) {
        bouton.classList.toggle("actif", bouton.dataset.page === nomPage);
    });

    document.getElementById("titreEntete").textContent = nomPage.toUpperCase();
    document.getElementById("barreLaterale").classList.remove("ouverte");

    if (nomPage === "messages") {
        afficherMessages();
    }
}

function remplirProfil() {
    document.getElementById("profilNom").value = utilisateurActuel.nom || "";
    document.getElementById("profilVille").value = utilisateurActuel.ville || "";
    document.getElementById("profilMetier").value = utilisateurActuel.metier || "";
    document.getElementById("profilTarif").value = utilisateurActuel.tarif || "";
    document.getElementById("profilCompetences").value = utilisateurActuel.competences || "";
    document.getElementById("profilDescription").value = utilisateurActuel.description || "";
    actualiserPhotosProfil();
}

function enregistrerProfil(evenement) {
    evenement.preventDefault();

    const comptes = lireDonnees(cleComptes, []);
    const index = comptes.findIndex(function (compte) {
        return compte.id === utilisateurActuel.id;
    });

    utilisateurActuel.nom = document.getElementById("profilNom").value.trim();
    utilisateurActuel.ville = document.getElementById("profilVille").value.trim();
    utilisateurActuel.metier = document.getElementById("profilMetier").value.trim();
    utilisateurActuel.tarif = document.getElementById("profilTarif").value;
    utilisateurActuel.competences = document.getElementById("profilCompetences").value.trim();
    utilisateurActuel.description = document.getElementById("profilDescription").value.trim();

    comptes[index] = utilisateurActuel;
    enregistrerDonnees(cleComptes, comptes);

    document.getElementById("nomMenu").textContent = utilisateurActuel.nom;
    actualiserPhotosProfil();
    document.getElementById("prenomAccueil").textContent = utilisateurActuel.nom.split(" ")[0].toUpperCase();

    document.getElementById("messageProfil").textContent = "Ton profil a bien été enregistré.";
    afficherNotification("Profil mis à jour avec succès.");
    afficherTalents();
    actualiserTableau();
}

function obtenirMissions() {
    return lireDonnees(cleMissions, []);
}

function creerCarteMission(mission, avecAction) {
    const carte = document.createElement("article");
    carte.className = "carte-mission";

    const categorie = document.createElement("span");
    categorie.className = "categorie-carte";
    categorie.textContent = mission.categorie;

    const titre = document.createElement("h3");
    titre.textContent = mission.titre;

    const description = document.createElement("p");
    description.textContent = mission.description;

    const infos = document.createElement("div");
    infos.className = "infos-carte";
    infos.innerHTML = "<span>" + formaterMontant(mission.budget) + "</span><span>" + mission.auteur + "</span>";

    carte.append(categorie, titre, description, infos);

    if (avecAction) {
        const bouton = document.createElement("button");
        bouton.className = "bouton bouton-principal";
        bouton.type = "button";
        bouton.textContent = "POSTULER ↗";
        bouton.addEventListener("click", function () {
            postulerMission(mission.id);
        });
        carte.appendChild(bouton);
    }

    return carte;
}

function afficherMissions() {
    const missions = obtenirMissions();
    const recherche = (document.getElementById("rechercheMission").value || "").toLowerCase();
    const categorie = document.getElementById("filtreCategorie").value;
    const filtrees = missions.filter(function (mission) {
        const correspondTexte = mission.titre.toLowerCase().includes(recherche)
            || mission.description.toLowerCase().includes(recherche);
        const correspondCategorie = categorie === "toutes" || mission.categorie === categorie;
        return correspondTexte && correspondCategorie;
    });

    const liste = document.getElementById("listeToutesMissions");
    liste.innerHTML = "";

    filtrees.forEach(function (mission) {
        liste.appendChild(creerCarteMission(mission, true));
    });

    document.getElementById("aucuneMission").classList.toggle("cache", filtrees.length !== 0);
    document.getElementById("compteurMissions").textContent = missions.length;

    const accueil = document.getElementById("missionsAccueil");
    accueil.innerHTML = "";

    missions.slice(0, 3).forEach(function (mission) {
        const ligne = document.createElement("div");
        ligne.className = "ligne-mission";

        const informations = document.createElement("div");
        const titre = document.createElement("strong");
        const categorieTexte = document.createElement("span");

        titre.textContent = mission.titre;
        categorieTexte.textContent = mission.categorie;
        informations.append(titre, categorieTexte);

        const prix = document.createElement("span");
        prix.className = "prix-mission";
        prix.textContent = formaterMontant(mission.budget);

        ligne.append(informations, prix);
        accueil.appendChild(ligne);
    });
}

function publierMission(evenement) {
    evenement.preventDefault();

    const missions = obtenirMissions();
    const mission = {
        id: "mission-" + Date.now(),
        titre: document.getElementById("missionTitre").value.trim(),
        categorie: document.getElementById("missionCategorie").value,
        budget: document.getElementById("missionBudget").value,
        description: document.getElementById("missionDescription").value.trim(),
        auteur: utilisateurActuel.nom,
        date: new Date().toISOString()
    };

    missions.unshift(mission);
    enregistrerDonnees(cleMissions, missions);
    ajouterActivite("Publication de la mission : " + mission.titre);

    document.getElementById("formulaireMission").reset();
    fermerFenetreMission();
    afficherMissions();
    actualiserTableau();
    afficherNotification("Ta mission est publiée !");
}

function ouvrirFenetreMission() {
    document.getElementById("fenetreNouvelleMission").classList.remove("cache");
}

function fermerFenetreMission() {
    document.getElementById("fenetreNouvelleMission").classList.add("cache");
}

function postulerMission(idMission) {
    const candidatures = lireDonnees(cleCandidatures, []);
    const dejaPostule = candidatures.some(function (candidature) {
        return candidature.idMission === idMission && candidature.idUtilisateur === utilisateurActuel.id;
    });

    if (dejaPostule) {
        afficherNotification("Tu as déjà postulé à cette mission.");
        return;
    }

    const mission = obtenirMissions().find(function (element) {
        return element.id === idMission;
    });

    candidatures.unshift({
        id: "candidature-" + Date.now(),
        idMission: idMission,
        idUtilisateur: utilisateurActuel.id,
        titre: mission ? mission.titre : "Mission",
        statut: "En attente",
        date: new Date().toISOString()
    });

    enregistrerDonnees(cleCandidatures, candidatures);
    ajouterActivite("Candidature envoyée : " + (mission ? mission.titre : "Mission"));
    afficherCandidatures();
    actualiserTableau();
    afficherNotification("Ta candidature a été enregistrée.");
}

function afficherCandidatures() {
    const candidatures = lireDonnees(cleCandidatures, []).filter(function (candidature) {
        return candidature.idUtilisateur === utilisateurActuel.id;
    });

    const liste = document.getElementById("listeCandidatures");
    liste.innerHTML = "";

    if (candidatures.length === 0) {
        liste.innerHTML = '<div class="etat-vide">Tu n’as pas encore envoyé de candidature.</div>';
        return;
    }

    candidatures.forEach(function (candidature) {
        const ligne = document.createElement("article");
        ligne.className = "ligne-candidature";

        const contenu = document.createElement("div");
        const titre = document.createElement("strong");
        const date = document.createElement("p");

        titre.textContent = candidature.titre;
        date.textContent = "Envoyée le " + new Date(candidature.date).toLocaleDateString("fr-FR");
        contenu.append(titre, date);

        const statut = document.createElement("span");
        statut.className = "etat-candidature";
        statut.textContent = candidature.statut.toUpperCase();

        ligne.append(contenu, statut);
        liste.appendChild(ligne);
    });
}

function afficherTalents() {
    const comptes = lireDonnees(cleComptes, []);
    const recherche = (document.getElementById("rechercheTalent").value || "").toLowerCase();
    const role = document.getElementById("filtreTalent").value;
    const talents = comptes.filter(function (compte) {
        if (compte.id === utilisateurActuel.id) {
            return false;
        }

        const texte = (compte.nom + " " + (compte.metier || "") + " " + (compte.competences || "")).toLowerCase();
        const correspondRole = role === "tous" || compte.role === role;
        return texte.includes(recherche) && correspondRole;
    });

    const liste = document.getElementById("listeTalents");
    liste.innerHTML = "";

    talents.forEach(function (talent) {
        const carte = document.createElement("article");
        carte.className = "carte-talent";

        const avatar = document.createElement("div");
        avatar.className = "avatar-grand";
        avatar.textContent = obtenirInitiales(talent.nom);

        const nom = document.createElement("h3");
        nom.textContent = talent.nom;

        const metier = document.createElement("p");
        metier.textContent = talent.metier || "Membre OpenCraft";

        const ville = document.createElement("p");
        ville.textContent = "⌖ " + (talent.ville || "Madagascar");

        const competences = document.createElement("div");
        competences.className = "liste-competences";

        (talent.competences || "").split(",").filter(Boolean).slice(0, 4).forEach(function (competence) {
            const etiquette = document.createElement("span");
            etiquette.textContent = competence.trim();
            competences.appendChild(etiquette);
        });

        const bouton = document.createElement("button");
        bouton.className = "bouton bouton-contour";
        bouton.type = "button";
        bouton.textContent = "CONTACTER ↗";
        bouton.addEventListener("click", function () {
            changerPage("messages");
            afficherNotification("Tu peux commencer une conversation avec " + talent.nom + ".");
        });

        carte.append(avatar, nom, metier, ville, competences, bouton);
        liste.appendChild(carte);
    });

    if (talents.length === 0) {
        liste.innerHTML = '<div class="etat-vide">Aucun profil ne correspond à ta recherche.</div>';
    }
}

function ajouterPortfolio(evenement) {
    evenement.preventDefault();

    const portfolios = lireDonnees(clePortfolios, []);
    portfolios.unshift({
        id: "portfolio-" + Date.now(),
        idUtilisateur: utilisateurActuel.id,
        titre: document.getElementById("portfolioTitre").value.trim(),
        categorie: document.getElementById("portfolioCategorie").value.trim(),
        lien: document.getElementById("portfolioLien").value.trim(),
        description: document.getElementById("portfolioDescription").value.trim()
    });

    enregistrerDonnees(clePortfolios, portfolios);
    document.getElementById("formulairePortfolio").reset();
    afficherPortfolio();
    afficherNotification("Réalisation ajoutée à ton portfolio.");
}

function afficherPortfolio() {
    const portfolios = lireDonnees(clePortfolios, []).filter(function (projet) {
        return projet.idUtilisateur === utilisateurActuel.id;
    });

    const liste = document.getElementById("listePortfolio");
    liste.innerHTML = "";

    if (portfolios.length === 0) {
        liste.innerHTML = '<div class="etat-vide">Ton portfolio est vide. Ajoute ta première réalisation !</div>';
        return;
    }

    portfolios.forEach(function (projet) {
        const carte = document.createElement("article");
        carte.className = "carte-portfolio";

        const visuel = document.createElement("div");
        visuel.className = "visuel-projet";
        visuel.textContent = "</>";

        const categorie = document.createElement("span");
        categorie.className = "categorie-carte";
        categorie.textContent = projet.categorie || "PROJET";

        const titre = document.createElement("h3");
        titre.textContent = projet.titre;

        const description = document.createElement("p");
        description.textContent = projet.description;

        carte.append(visuel, categorie, titre, description);

        if (projet.lien) {
            const lien = document.createElement("a");
            lien.className = "bouton bouton-contour";
            lien.href = projet.lien;
            lien.target = "_blank";
            lien.rel = "noopener noreferrer";
            lien.textContent = "VOIR LE PROJET ↗";
            carte.appendChild(lien);
        }

        liste.appendChild(carte);
    });
}

function afficherMessages() {
    const messages = lireDonnees(cleMessages, []).filter(function (message) {
        return message.idUtilisateur === utilisateurActuel.id;
    });

    const zone = document.getElementById("messagesDiscussion");
    zone.innerHTML = "";

    if (messages.length === 0) {
        zone.innerHTML = '<p class="message-systeme">Aucun message pour le moment. Écris ton premier message !</p>';
    }

    messages.forEach(function (message) {
        const bulle = document.createElement("div");
        bulle.className = "bulle-message mien";

        const texte = document.createElement("p");
        texte.textContent = message.texte;

        const date = document.createElement("small");
        date.textContent = new Date(message.date).toLocaleString("fr-FR");

        bulle.append(texte, date);
        zone.appendChild(bulle);
    });

    zone.scrollTop = zone.scrollHeight;
}

function envoyerMessage(evenement) {
    evenement.preventDefault();

    const texte = document.getElementById("texteMessage").value.trim();

    if (!texte) {
        return;
    }

    const messages = lireDonnees(cleMessages, []);
    messages.push({
        id: "message-" + Date.now(),
        idUtilisateur: utilisateurActuel.id,
        texte: texte,
        date: new Date().toISOString()
    });

    enregistrerDonnees(cleMessages, messages);
    document.getElementById("formulaireMessage").reset();
    afficherMessages();
}

function actualiserTableau() {
    const missions = obtenirMissions();
    const talents = lireDonnees(cleComptes, []).filter(function (compte) {
        return compte.role === "prestataire";
    });
    const candidatures = lireDonnees(cleCandidatures, []).filter(function (candidature) {
        return candidature.idUtilisateur === utilisateurActuel.id;
    });

    document.getElementById("statMissions").textContent = missions.length;
    document.getElementById("statTalents").textContent = talents.length;
    document.getElementById("statCandidatures").textContent = candidatures.length;

    const profilComplet = utilisateurActuel.metier && utilisateurActuel.competences && utilisateurActuel.description;
    document.getElementById("statProfil").textContent = profilComplet ? "OK" : "À FAIRE";

    const activites = lireDonnees(cleActivites, []);
    const zoneActivite = document.getElementById("activiteRecente");

    if (activites.length > 0) {
        zoneActivite.innerHTML = "";

        activites.slice(0, 3).forEach(function (activite) {
            const ligne = document.createElement("div");
            ligne.className = "activite-recente";

            const point = document.createElement("span");
            point.className = "activite-point";

            const texte = document.createElement("p");
            texte.textContent = activite.texte;

            ligne.append(point, texte);
            zoneActivite.appendChild(ligne);
        });
    }
}

function installerEvenements() {
    document.getElementById("ongletConnexion").addEventListener("click", function () {
        changerOngletAuthentification("connexion");
    });

    document.getElementById("ongletInscription").addEventListener("click", function () {
        changerOngletAuthentification("inscription");
    });

    document.getElementById("formulaireConnexion").addEventListener("submit", connecterUtilisateur);
    document.getElementById("formulaireInscription").addEventListener("submit", creerCompte);
    document.getElementById("boutonDeconnexion").addEventListener("click", fermerSession);
    document.getElementById("formulaireProfil").addEventListener("submit", enregistrerProfil);
    document.getElementById("profilPhoto").addEventListener("change", function (evenement) {
        const fichier = evenement.target.files[0];
        if (!fichier) return;
        if (!fichier.type.startsWith("image/")) {
            afficherNotification("Choisis un fichier image valide.");
            evenement.target.value = "";
            return;
        }
        const lecteur = new FileReader();
        lecteur.onload = function () {
            utilisateurActuel.photo = lecteur.result;
            actualiserPhotosProfil();
        };
        lecteur.readAsDataURL(fichier);
    });
    document.getElementById("formulaireMission").addEventListener("submit", publierMission);
    document.getElementById("formulairePortfolio").addEventListener("submit", ajouterPortfolio);
    document.getElementById("formulaireMessage").addEventListener("submit", envoyerMessage);

    document.getElementById("rechercheMission").addEventListener("input", afficherMissions);
    document.getElementById("filtreCategorie").addEventListener("change", afficherMissions);
    document.getElementById("rechercheTalent").addEventListener("input", afficherTalents);
    document.getElementById("filtreTalent").addEventListener("change", afficherTalents);

    document.getElementById("boutonNouvelleMission").addEventListener("click", ouvrirFenetreMission);
    document.getElementById("fermerModale").addEventListener("click", fermerFenetreMission);
    document.getElementById("fondModale").addEventListener("click", fermerFenetreMission);
    document.getElementById("boutonMenuMobile").addEventListener("click", function () {
        document.getElementById("barreLaterale").classList.toggle("ouverte");
    });

    document.querySelectorAll("[data-page]").forEach(function (bouton) {
        bouton.addEventListener("click", function () {
            changerPage(bouton.dataset.page);
        });
    });
}

function verifierSession() {
    const idSession = localStorage.getItem(cleSession);

    if (!idSession) {
        return;
    }

    const comptes = lireDonnees(cleComptes, []);
    const utilisateur = comptes.find(function (compte) {
        return compte.id === idSession;
    });

    if (utilisateur) {
        ouvrirApplication(utilisateur);
    } else {
        localStorage.removeItem(cleSession);
    }
}

initialiserDonnees();
installerEvenements();
verifierSession();


// Installation d'OpenCraft comme une application sur l'ecran d'accueil
let evenementInstallation = null;
const boutonsInstallation = [
    document.getElementById("boutonInstallerAuth"),
    document.getElementById("boutonInstallerApp")
];

function afficherBoutonsInstallation(afficher) {
    boutonsInstallation.forEach(function (bouton) {
        if (bouton) bouton.hidden = !afficher;
    });
}

window.addEventListener("beforeinstallprompt", function (evenement) {
    evenement.preventDefault();
    evenementInstallation = evenement;
    afficherBoutonsInstallation(true);
});

boutonsInstallation.forEach(function (bouton) {
    if (!bouton) return;
    bouton.addEventListener("click", async function () {
        if (!evenementInstallation) {
            alert("Pour installer OpenCraft, ouvre le menu de ton navigateur puis choisis « Ajouter à l'écran d'accueil » ou « Installer l'application ». ");
            return;
        }
        evenementInstallation.prompt();
        await evenementInstallation.userChoice;
        evenementInstallation = null;
        afficherBoutonsInstallation(false);
    });
});

window.addEventListener("appinstalled", function () {
    afficherBoutonsInstallation(false);
    evenementInstallation = null;
});

// Le service worker permet la mise en cache des fichiers essentiels.
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", function () {
        navigator.serviceWorker.register("./service-worker.js").catch(function (erreur) {
            console.warn("Service worker non disponible :", erreur);
        });
    });
}
