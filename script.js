// Récupérer les éléments du formulaire
const form = document.getElementById('orderForm');
const addressInput = document.getElementById('address');
const entreeSelect = document.getElementById('entree');
const entreeQtyInput = document.getElementById('entreeQty');
const platSelect = document.getElementById('plat');
const platQtyInput = document.getElementById('platQty');
const dessertSelect = document.getElementById('dessert');
const dessertQtyInput = document.getElementById('dessertQty');
const totalPriceDisplay = document.getElementById('totalPrice');
const messageDiv = document.getElementById('message');
const addressError = document.getElementById('addressError');

// Écouteurs d'événements pour le calcul automatique
entreeSelect.addEventListener('change', calculateTotal);
entreeQtyInput.addEventListener('input', calculateTotal);
platSelect.addEventListener('change', calculateTotal);
platQtyInput.addEventListener('input', calculateTotal);
dessertSelect.addEventListener('change', calculateTotal);
dessertQtyInput.addEventListener('input', calculateTotal);

// Fonction pour calculer le total
function calculateTotal() {
    let total = 0;

    // Calcul entrée
    if (entreeSelect.value) {
        const entreePrice = parseFloat(entreeSelect.value.split(':')[1]);
        const entreeQty = parseInt(entreeQtyInput.value) || 0;
        total += entreePrice * entreeQty;
    }

    // Calcul plat
    if (platSelect.value) {
        const platPrice = parseFloat(platSelect.value.split(':')[1]);
        const platQty = parseInt(platQtyInput.value) || 0;
        total += platPrice * platQty;
    }

    // Calcul dessert
    if (dessertSelect.value) {
        const dessertPrice = parseFloat(dessertSelect.value.split(':')[1]);
        const dessertQty = parseInt(dessertQtyInput.value) || 0;
        total += dessertPrice * dessertQty;
    }

    // Afficher le total
    totalPriceDisplay.textContent = total + '€';
}

// Validation de l'adresse
function validateAddress(address) {
    return address.trim().length > 0;
}

// Validation du nombre de personnes
function validatePeople() {
    const entreeQty = parseInt(entreeQtyInput.value) || 0;
    const platQty = parseInt(platQtyInput.value) || 0;
    const dessertQty = parseInt(dessertQtyInput.value) || 0;

    return entreeQty >= 0 && platQty >= 0 && dessertQty >= 0;
}

// Vérifier si la commande a au moins un article
function hasOrderItems() {
    const hasEntree = entreeSelect.value && parseInt(entreeQtyInput.value) > 0;
    const hasPlat = platSelect.value && parseInt(platQtyInput.value) > 0;
    const hasDessert = dessertSelect.value && parseInt(dessertQtyInput.value) > 0;

    return hasEntree || hasPlat || hasDessert;
}

// Gestion de l'envoi du formulaire
form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Réinitialiser les messages d'erreur
    addressError.textContent = '';
    messageDiv.style.display = 'none';

    // Validation 1: Vérifier l'adresse
    if (!validateAddress(addressInput.value)) {
        addressError.textContent = '❌ Veuillez entrer une adresse valide.';
        showMessage('❌ Erreur: Veuillez remplir l\'adresse de livraison.', 'error');
        return;
    }

    // Validation 2: Vérifier les quantités
    if (!validatePeople()) {
        showMessage('❌ Erreur: Le nombre de personnes doit être 0 ou supérieur.', 'error');
        return;
    }

    // Validation 3: Vérifier qu'il y a au moins un article
    if (!hasOrderItems()) {
        showMessage('❌ Erreur: Veuillez sélectionner au moins un article.', 'error');
        return;
    }

    // Si tout est validé
    showMessage('✅ Succès! Votre commande a été envoyée au restaurant. Livraison prévue dans 30 minutes.', 'success');

    // Réinitialiser le formulaire après 3 secondes
    setTimeout(() => {
        form.reset();
        calculateTotal();
        messageDiv.style.display = 'none';
    }, 3000);
});

// Fonction pour afficher les messages
function showMessage(msg, type) {
    messageDiv.textContent = msg;
    messageDiv.className = 'message-container ' + type;
    messageDiv.style.display = 'block';
}

// Initialiser le total au chargement
calculateTotal();