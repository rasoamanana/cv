// Sélection du bouton de basculement de thème
const themeToggleButton = document.querySelector('.btn-toggle');

// Fonction pour basculer le thème
const toggleTheme = () => {
  // Ajoute ou retire la classe 'dark-theme' du body
  document.body.classList.toggle('dark-theme');
};

// Ajout de l'écouteur d'événement au clic
themeToggleButton.addEventListener('click', toggleTheme);
