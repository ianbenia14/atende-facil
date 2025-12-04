document.addEventListener('DOMContentLoaded', () => {
    
    // ========================================
    // SEÇÃO 1: FUNCIONALIDADE DO MENU LATERAL
    // ========================================
    
    // CORRIGIDO: Busca pela classe correta do HTML
    const menuIcon = document.querySelector('.menu-icon');
    const sideMenu = document.getElementById('sideMenu');
    const closeBtn = document.querySelector('.close-btn');

    // Abre o menu
    if (menuIcon) {
        menuIcon.addEventListener('click', function() {
            console.log('Menu clicado!'); // Debug
            sideMenu.classList.add('open');
        });
    } else {
        console.error('Ícone do menu não encontrado!');
    }

    // Fecha o menu
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            sideMenu.classList.remove('open');
        });
    }

    // Fecha o menu ao clicar em qualquer item do menu e no botão de perfil
    const menuItems = document.querySelectorAll('.menu-links .menu-item, .edit-profile-btn');
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            const text = this.textContent;
            alert(`Você acessou: ${text}. (Navegando...)`);
            sideMenu.classList.remove('open'); 
        });
    });

    // Fecha o menu ao clicar fora dele
    document.addEventListener('click', function(e) {
        if (sideMenu && sideMenu.classList.contains('open')) {
            if (!sideMenu.contains(e.target) && !menuIcon.contains(e.target)) {
                sideMenu.classList.remove('open');
            }
        }
    });

    // Fecha o menu ao pressionar ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && sideMenu && sideMenu.classList.contains('open')) {
            sideMenu.classList.remove('open');
        }
    });

    // Previne scroll quando menu está aberto
    if (sideMenu) {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.attributeName === 'class') {
                    if (sideMenu.classList.contains('open')) {
                        document.body.style.overflow = 'hidden';
                    } else {
                        document.body.style.overflow = '';
                    }
                }
            });
        });
        observer.observe(sideMenu, { attributes: true });
    }

    
    // ========================================
    // SEÇÃO 2: FUNCIONALIDADE DE FAVORITOS
    // ========================================
    
    const favoritesListElement = document.getElementById('favorites-list');
    const emptyMessage = document.getElementById('empty-message');
    const demoAddButton = document.getElementById('add-prestador-demo');

    // Dados de exemplo de diferentes tipos de prestadores
    const prestadoresPool = [
        { id: 1, job: "Faxineira", nome: "Joana dos Santos", servico: "Limpeza Pesada 8h", nota: 5.0, favoritoDesde: "15/11/2025" },
        { id: 2, job: "Eletricista", nome: "Carlos Oliveira", servico: "Reparo de Curto-circuito", nota: 4.5, favoritoDesde: "01/12/2025" },
        { id: 3, job: "Cozinheira", nome: "Maria Silva", servico: "Almoço e Jantar", nota: 4.8, favoritoDesde: "20/10/2025" },
        { id: 4, job: "Encanador", nome: "Pedro Rocha", servico: "Instalação de Pia", nota: 4.2, favoritoDesde: "05/11/2025" }
    ];

    // Funções de armazenamento local
    const getFavorites = () => {
        const favorites = localStorage.getItem('favoritosIds');
        return favorites ? JSON.parse(favorites) : [1, 2];
    };

    const saveFavorites = (favoritesIds) => {
        localStorage.setItem('favoritosIds', JSON.stringify(favoritesIds));
    };

    const renderFavorites = () => {
        const favoriteIds = getFavorites();
        favoritesListElement.innerHTML = ''; 

        if (favoriteIds.length === 0) {
            emptyMessage.style.display = 'block';
            return;
        }

        emptyMessage.style.display = 'none';

        const favoritedPrestadores = prestadoresPool.filter(p => favoriteIds.includes(p.id));

        favoritedPrestadores.forEach(prestador => {
            const card = document.createElement('div');
            card.classList.add('service-card'); 
            card.dataset.prestadorId = prestador.id;

            const ratingStars = '⭐'.repeat(Math.round(prestador.nota));

            card.innerHTML = `
                <div class="card-title-row">
                    <span class="service-type">${prestador.job} (${prestador.servico})</span>
                    <span class="status-date">Favoritado em: ${prestador.favoritoDesde}</span>
                </div>
                
                <div class="card-details-grid">
                    <div class="detail-item">
                        <span class="detail-label">Nome:</span>
                        <span class="detail-value">${prestador.nome}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Avaliação:</span>
                        <span class="detail-value rating-stars" title="${prestador.nota}">${ratingStars} (${prestador.nota})</span>
                    </div>
                </div>

                <div class="card-action-buttons">
                    <button class="action-btn action-btn-secondary">Ver Perfil</button>
                    <button class="action-btn action-btn-danger remove-btn" data-id="${prestador.id}">Remover Favorito</button>
                </div>
            `;
            favoritesListElement.appendChild(card);
        });
    };

    const handleAction = (e) => {
        const target = e.target;
        
        if (target.classList.contains('remove-btn')) {
            const idToRemove = parseInt(target.dataset.id);
            let favorites = getFavorites();
            
            favorites = favorites.filter(id => id !== idToRemove);
            saveFavorites(favorites);
            
            renderFavorites();
        }

        if (target === demoAddButton) {
            let favorites = getFavorites();
            const prestadorToAdd = prestadoresPool.find(p => !favorites.includes(p.id));

            if (prestadorToAdd) {
                favorites.push(prestadorToAdd.id);
                saveFavorites(favorites);
                renderFavorites();
                alert(`Prestador ${prestadorToAdd.nome} (${prestadorToAdd.job}) adicionado aos favoritos.`);
            } else {
                alert("Todos os prestadores de demonstração já estão favoritados!");
            }
        }
    };

    // Event listeners para favoritos
    if (favoritesListElement) {
        favoritesListElement.addEventListener('click', handleAction);
    }
    
    if (demoAddButton) {
        demoAddButton.addEventListener('click', handleAction);
    }

    // Renderiza favoritos na inicialização
    if (favoritesListElement) {
        renderFavorites();
    }
});