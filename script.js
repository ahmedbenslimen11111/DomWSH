// Sélection des éléments
const cartItems = document.querySelectorAll('.cart-item');
const subtotalAmount = document.querySelector('.subtotal-amount');
const totalAmount = document.querySelector('.total-amount');
const checkoutBtn = document.querySelector('.checkout-btn');

// Fonction pour calculer le prix total d'un article
function calculateItemTotal(item) {
    const price = parseFloat(item.getAttribute('data-price'));
    const quantity = parseInt(item.querySelector('.qty-value').textContent);
    const totalPriceElement = item.querySelector('.total-price');
    
    const total = price * quantity;
    totalPriceElement.textContent = total.toFixed(2) + ' €';
    
    return total;
}

// Fonction pour mettre à jour le total du panier
function updateCartTotal() {
    let subtotal = 0;
    
    cartItems.forEach(item => {
        if (!item.classList.contains('removing')) {
            const itemTotal = calculateItemTotal(item);
            subtotal += itemTotal;
        }
    });
    
    // Mise à jour des montants
    const shipping = 5.00;
    const total = subtotal + shipping;
    
    subtotalAmount.textContent = subtotal.toFixed(2) + ' €';
    totalAmount.innerHTML = `<strong>${total.toFixed(2)} €</strong>`;
}

// Fonction pour gérer les boutons +/-
function setupQuantityButtons() {
    document.querySelectorAll('.qty-btn').forEach(button => {
        button.addEventListener('click', function() {
            const item = this.closest('.cart-item');
            const qtyValueElement = item.querySelector('.qty-value');
            let quantity = parseInt(qtyValueElement.textContent);
            
            if (this.classList.contains('plus')) {
                quantity++;
            } else if (this.classList.contains('minus') && quantity > 1) {
                quantity--;
            }
            
            qtyValueElement.textContent = quantity;
            item.classList.add('added');
            
            setTimeout(() => {
                item.classList.remove('added');
            }, 300);
            
            updateCartTotal();
        });
    });
}

// Fonction pour supprimer un article
function setupRemoveButtons() {
    document.querySelectorAll('.btn-remove').forEach(button => {
        button.addEventListener('click', function() {
            const item = this.closest('.cart-item');
            
            // Animation de suppression
            item.classList.add('removing');
            
            setTimeout(() => {
                item.remove();
                updateCartTotal();
                
                // Message de confirmation
                showNotification('Article supprimé du panier !', 'success');
            }, 500);
        });
    });
}

// Fonction pour aimer un article
function setupHeartButtons() {
    document.querySelectorAll('.btn-heart').forEach(button => {
        button.addEventListener('click', function() {
            this.classList.toggle('liked');
            
            // Animation du cœur
            const heartIcon = this.querySelector('.heart-icon');
            heartIcon.style.transform = 'scale(1.3)';
            
            setTimeout(() => {
                heartIcon.style.transform = 'scale(1)';
            }, 200);
            
            // Message selon l'état
            const isLiked = this.classList.contains('liked');
            const message = isLiked ? 'Article ajouté aux favoris !' : 'Article retiré des favoris';
            const type = isLiked ? 'success' : 'info';
            
            showNotification(message, type);
        });
    });
}

// Fonction pour afficher des notifications
function showNotification(message, type = 'info') {
    // Créer l'élément de notification
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.className = `notification ${type}`;
    
    // Style de la notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#28a745' : '#17a2b8'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    // Ajouter au body
    document.body.appendChild(notification);
    
    // Supprimer après 3 secondes
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Ajouter les animations CSS pour les notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    // Configurer tous les événements
    setupQuantityButtons();
    setupRemoveButtons();
    setupHeartButtons();
    
    // Calculer le total initial
    updateCartTotal();
    
    // Événement du bouton de paiement
    checkoutBtn.addEventListener('click', function() {
        const total = parseFloat(totalAmount.textContent.replace('€', '').trim());
        
        if (total > 0) {
            showNotification(`Commande de ${total.toFixed(2)} € confirmée !`, 'success');
            
            // Simuler le processus de paiement
            this.disabled = true;
            this.textContent = 'Traitement...';
            
            setTimeout(() => {
                alert(`Merci pour votre commande de ${total.toFixed(2)} € !`);
                this.disabled = false;
                this.textContent = 'Procéder au paiement';
            }, 1500);
        } else {
            showNotification('Votre panier est vide !', 'info');
        }
    });
    
    // Message de bienvenue
    setTimeout(() => {
        showNotification('Bienvenue dans votre panier d\'achat !', 'info');
    }, 500);
});

// Fonction bonus : ajouter un nouvel article
function addNewItem(name, price, image = null) {
    const cart = document.querySelector('.cart');
    
    const newItem = document.createElement('div');
    newItem.className = 'cart-item added';
    newItem.setAttribute('data-price', price);
    
    newItem.innerHTML = `
        <div class="item-image">
            <img src="${image || 'https://via.placeholder.com/100x100/007bff/ffffff?text=Nouveau'}" alt="${name}">
        </div>
        <div class="item-details">
            <h3>${name}</h3>
            <p class="item-price">${price.toFixed(2)} €</p>
        </div>
        <div class="item-quantity">
            <button class="qty-btn minus">-</button>
            <span class="qty-value">1</span>
            <button class="qty-btn plus">+</button>
        </div>
        <div class="item-total">
            <span class="total-price">${price.toFixed(2)} €</span>
        </div>
        <div class="item-actions">
            <button class="btn-heart" aria-label="Aimer">
                <span class="heart-icon">♡</span>
            </button>
            <button class="btn-remove" aria-label="Supprimer">🗑️</button>
        </div>
    `;
    
    cart.appendChild(newItem);
    
    // Configurer les événements pour le nouvel article
    setupQuantityButtons();
    setupRemoveButtons();
    setupHeartButtons();
    
    updateCartTotal();
    
    showNotification('Nouvel article ajouté au panier !', 'success');
}

// Exemple d'utilisation (décommentez pour tester)
// setTimeout(() => {
//     addNewItem('Nouveau Produit', 35.99);
// }, 3000);