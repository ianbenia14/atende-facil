document.addEventListener('DOMContentLoaded', function() {

    // --- 1. Funcionalidade do Menu Lateral ---
    const menuIcon = document.getElementById('menuIcon');
    const sideMenu = document.getElementById('sideMenu');
    const closeBtn = document.querySelector('.close-btn');

    // Abre o menu
    if (menuIcon) {
        menuIcon.addEventListener('click', function() {
            sideMenu.classList.add('open');
        });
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
            // e.preventDefault() FOI REMOVIDO para permitir a navegação
            const text = this.textContent;
            
            // Este alerta pode atrapalhar a experiência do usuário e a navegação.
            // Remova-o se a página de destino for implementada.
            alert(`Você acessou: ${text}. (Navegando...)`);
            
            // Fechamento do menu
            sideMenu.classList.remove('open'); 
        });
    });


    // --- 2. Funções para os links do Cabeçalho ---
    const loginLink = document.querySelector('.top-nav a:nth-child(1)');
    const criarContaLink = document.querySelector('.top-nav a:nth-child(2)');

    if (loginLink) {
        loginLink.addEventListener('click', function(e) {
            // e.preventDefault() FOI REMOVIDO para permitir a navegação
            alert('Acessando a página de Login...');
        });
    }

    if (criarContaLink) {
        criarContaLink.addEventListener('click', function(e) {
            // e.preventDefault() FOI REMOVIDO para permitir a navegação
            alert('Acessando a página de Criação de Conta...');
        });
    }
    
    // --- 3. Funcionalidade para o BANNER DE LOCALIZAÇÃO ---
    const locationButton = document.querySelector('.location-button');
    const cepInput = document.querySelector('.location-content .location-input:nth-child(2)');
    const cityInput = document.querySelector('.location-content .location-input:nth-child(4)');
    const geoButton = document.querySelector('.location-geo');

    if (locationButton) {
        locationButton.addEventListener('click', function() {
            const cep = cepInput.value.trim();
            const cidade = cityInput.value.trim();

            if (cep || cidade) {
                alert(`Buscando unidade para: CEP - ${cep || 'Não informado'}, Cidade - ${cidade || 'Não informada'}.`);
            } else {
                alert('Por favor, informe um CEP ou uma Cidade para localizar uma unidade.');
            }
        });
    }

    if (geoButton) {
        geoButton.addEventListener('click', function() {
            alert('Aguardando permissão de localização geográfica...');
        });
    }


    // --- 4. Funcionalidade para Botões 'SAIBA MAIS' (NOSSOS SERVIÇOS) ---
    const saibaMaisButtons = document.querySelectorAll('.service-btn');
    saibaMaisButtons.forEach(button => {
        button.addEventListener('click', function() {
            const serviceTitle = this.closest('.service-card-large').querySelector('h3').textContent;
            alert(`Você clicou em 'SAIBA MAIS' sobre: ${serviceTitle}`);
        });
    });

    // --- 5. Funcionalidade para Botões de 'SERVIÇOS EM GRID' (item-btn) ---
    const gridServiceButtons = document.querySelectorAll('.item-btn');
    gridServiceButtons.forEach(button => {
        button.addEventListener('click', function() {
            const serviceName = this.textContent;
            alert(`Buscando profissionais para: ${serviceName}`);
        });
    });

    // --- 6. Funcionalidade para Botão 'SAIBA MAIS SOBRE O ATENDE FÁCIL' ---
    const aboutUsButton = document.querySelector('.service-btn-highlight');
    if (aboutUsButton) {
        aboutUsButton.addEventListener('click', function() {
            alert('Acessando página institucional "Conheça o Atende Fácil"...');
        });
    }

});