document.addEventListener('DOMContentLoaded', function() {

    /* ============================================================
       0. ALTO CONTRASTE – usando seu padrão de botões
    ============================================================ */
    const btnContraste = document.getElementById("altoContrasteBtn");

    // Carregar estado salvo
    if (localStorage.getItem("altoContraste") === "on") {
        document.body.classList.add("alto-contraste");
    }

    if (btnContraste) {
        btnContraste.addEventListener("click", () => {
            document.body.classList.toggle("alto-contraste");

            if (document.body.classList.contains("alto-contraste")) {
                localStorage.setItem("altoContraste", "on");
            } else {
                localStorage.removeItem("altoContraste");
            }
        });
    }


    /* ============================================================
       1. MENU LATERAL
    ============================================================ */
    const menuIcon = document.getElementById('menuIcon');
    const sideMenu = document.getElementById('sideMenu');
    const closeBtn = document.querySelector('.close-btn');

    if (menuIcon) {
        menuIcon.addEventListener('click', () => {
            sideMenu.classList.add('open');
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            sideMenu.classList.remove('open');
        });
    }

    const menuItems = document.querySelectorAll('.menu-links .menu-item, .edit-profile-btn');

    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const text = this.textContent.trim();
            alert(`Você acessou: ${text}. (Navegando...)`);
            sideMenu.classList.remove('open');
        });
    });


    /* ============================================================
       2. FORMULÁRIO DE PERFIL
    ============================================================ */
    const profileForm = document.getElementById('profileEditForm');

    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('editName').value;
            const contact = document.getElementById('editContact').value;
            const email = document.getElementById('editEmail').value;

            alert(
                `Perfil atualizado com sucesso!\n` +
                `Nome: ${name}\n` +
                `Contato: ${contact}\n` +
                `E-mail: ${email}`
            );
        });
    }


    /* ============================================================
       3. DETALHES DO AGENDAMENTO
    ============================================================ */
    const cancelBtn = document.getElementById('cancelAppointmentBtn');
    const contactBtn = document.querySelector('.contact-btn');

    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            if (confirm("Tem certeza que deseja cancelar o agendamento #AF00123?")) {
                alert("Agendamento #AF00123 cancelado com sucesso.");
            }
        });
    }

    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            alert('Redirecionando para o Chat de Suporte...');
        });
    }


    /* ============================================================
       4. LINKS SUPERIORES
    ============================================================ */
    const loginLink = document.querySelector('.top-nav a:nth-child(1)');
    const criarContaLink = document.querySelector('.top-nav a:nth-child(2)');
    const carrinhoLink = document.querySelector('.top-nav a:nth-child(4)');

    [loginLink, criarContaLink, carrinhoLink].forEach(link => {
        if (link) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                alert(`Acessando: ${link.textContent.split(' ')[0]}...`);
            });
        }
    });

});
