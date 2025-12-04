document.addEventListener('DOMContentLoaded', function() {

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


    // --- 2. Funcionalidade da Tela de Edição de Perfil (Se presente) ---
    const profileForm = document.getElementById('profileEditForm');
    
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault(); 
            
            const name = document.getElementById('editName').value;
            const contact = document.getElementById('editContact').value;
            const email = document.getElementById('editEmail').value;

            alert(`Perfil de ${name} salvo com sucesso! 
            Novo Contato: ${contact}
            Novo E-mail: ${email}`);
        });
    }

    // --- 3. Funcionalidade da Tela de Detalhes do Agendamento (Se presente) ---
    const cancelBtn = document.getElementById('cancelAppointmentBtn');
    const contactBtn = document.querySelector('.contact-btn');

    if (cancelBtn) {
        cancelBtn.addEventListener('click', function() {
            if (confirm("Tem certeza que deseja cancelar o agendamento?")) {
                alert('Agendamento cancelado com sucesso.');
            }
        });
    }

    if (contactBtn) {
        contactBtn.addEventListener('click', function() {
            alert('Redirecionando para o Chat de Suporte...');
        });
    }

    // --- 4. Funcionalidade da Tela de Histórico de Serviços (NOVO) ---
    const detailsButtons = document.querySelectorAll('.details-btn');
    const rateButtons = document.querySelectorAll('.rate-btn');

    detailsButtons.forEach(button => {
        button.addEventListener('click', function() {
            const serviceId = this.getAttribute('data-service-id');
            alert(`Acessando detalhes do serviço #${serviceId}.`);
        });
    });

    rateButtons.forEach(button => {
        if (!button.disabled) {
            button.addEventListener('click', function() {
                const serviceId = this.getAttribute('data-service-id');
                alert(`Abrindo formulário de avaliação para o serviço #${serviceId}.`);
            });
        }
    });

    
    // --- 5. Funcionalidade dos Links de Navegação Superior ---
    const topNavLinks = document.querySelectorAll('.top-nav a');

    topNavLinks.forEach(link => {
        if (link && link.getAttribute('href') === '#') {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                alert(`Acessando a página de ${link.textContent.split(' ')[0]}...`);
            });
        }
    });

});