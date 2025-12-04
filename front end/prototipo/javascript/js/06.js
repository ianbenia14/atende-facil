document.addEventListener('DOMContentLoaded', function() {

    // ============= VERIFICAR SE USUÁRIO ESTÁ LOGADO =============
    
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));

    // Se não estiver logado, redireciona para o login
    if (!usuarioLogado) {
        alert('Você precisa fazer login primeiro!');
        window.location.href = '2login02.html';
        return; // Para a execução do script
    }

    console.log('👤 Usuário logado:', usuarioLogado);

    // ============= CARREGAR DADOS DO USUÁRIO NA PÁGINA =============

    // Atualiza o tipo do usuário no título
    const userTypeElement = document.getElementById('userType');
    if (userTypeElement) {
        const tipoFormatado = usuarioLogado.tipo.charAt(0).toUpperCase() + usuarioLogado.tipo.slice(1);
        userTypeElement.textContent = `(${tipoFormatado})`;
    }

    // Preenche os campos do formulário com os dados atuais
    document.getElementById('editName').value = usuarioLogado.nome || '';
    document.getElementById('editContact').value = usuarioLogado.telefone || '';
    document.getElementById('editEmail').value = usuarioLogado.email || '';
    document.getElementById('editCpf').value = usuarioLogado.cpf || 'Não informado';

    console.log('✅ Dados carregados nos campos');

    // ============= SALVAR ALTERAÇÕES NO PERFIL =============

    const profileForm = document.getElementById('profileEditForm');
    
    if (profileForm) {
        profileForm.addEventListener('submit', async function(e) {
            e.preventDefault(); // Impede o envio padrão do formulário
            
            console.log('💾 Salvando alterações...');

            // Pega os novos valores dos campos
            const novoNome = document.getElementById('editName').value.trim();
            const novoTelefone = document.getElementById('editContact').value.trim();
            const novoEmail = document.getElementById('editEmail').value.trim();

            // Validações básicas
            if (novoNome.length < 3) {
                alert('O nome deve ter pelo menos 3 caracteres.');
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(novoEmail)) {
                alert('Por favor, insira um e-mail válido.');
                return;
            }

            // Dados para atualizar
            const dadosAtualizados = {
                nome: novoNome,
                email: novoEmail,
                telefone: novoTelefone,
                tipo: usuarioLogado.tipo // Mantém o tipo (não pode mudar)
            };

            console.log('📤 Enviando dados:', dadosAtualizados);

            try {
                // ATUALIZA NO BACKEND usando PUT
                const resposta = await fetch(`http://localhost:3000/api/usuarios/${usuarioLogado.id}`, {
                    method: 'PUT', // PUT = atualizar dados existentes
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(dadosAtualizados)
                });

                const resultado = await resposta.json();
                console.log('📦 Resposta do servidor:', resultado);

                if (resposta.ok) {
                    // Sucesso!
                    alert(`Perfil de ${novoNome} atualizado com sucesso!`);

                    // ATUALIZA OS DADOS NO LOCALSTORAGE
                    const usuarioAtualizado = {
                        ...usuarioLogado, // Mantém os dados antigos
                        nome: novoNome,   // Atualiza nome
                        email: novoEmail, // Atualiza email
                        telefone: novoTelefone // Atualiza telefone
                    };

                    localStorage.setItem('usuarioLogado', JSON.stringify(usuarioAtualizado));
                    console.log('✅ LocalStorage atualizado');

                    // Opcional: Redireciona para a home
                    setTimeout(() => {
                        window.location.href = '3home.html';
                    }, 1500);

                } else {
                    alert(`Erro ao atualizar perfil: ${resultado.error || 'Tente novamente.'}`);
                }

            } catch (erro) {
                console.error('❌ Erro ao conectar:', erro);
                alert('Erro ao conectar com o servidor. Verifique se está rodando na porta 3000.');
            }
        });
    }

    // ========================================
    // FUNCIONALIDADE DO MENU LATERAL
    // ========================================
    
    // Busca os elementos do menu (corrigido para usar classe .menu-icon)
    const menuIcon = document.querySelector('.menu-icon');
    const sideMenu = document.getElementById('sideMenu');
    const closeBtn = document.querySelector('.close-btn');

    // Abre o menu ao clicar no ícone
    if (menuIcon) {
        menuIcon.addEventListener('click', function() {
            console.log('🍔 Menu clicado!');
            if (sideMenu) {
                sideMenu.classList.add('open');
            }
        });
    } else {
        console.warn('⚠️ Ícone do menu não encontrado no DOM');
    }

    // Fecha o menu ao clicar no botão X
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            console.log('❌ Fechando menu');
            sideMenu.classList.remove('open');
        });
    }

    // Fecha o menu ao clicar em qualquer item do menu
    const menuItems = document.querySelectorAll('.menu-links .menu-item, .edit-profile-btn');
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const text = this.textContent;
            console.log(`📍 Navegando para: ${text}`);
            
            // Fecha o menu antes de navegar
            if (sideMenu) {
                sideMenu.classList.remove('open');
            }
        });
    });

    // Fecha o menu ao clicar fora dele
    document.addEventListener('click', function(e) {
        if (sideMenu && sideMenu.classList.contains('open')) {
            // Verifica se clicou fora do menu E fora do ícone
            if (!sideMenu.contains(e.target) && menuIcon && !menuIcon.contains(e.target)) {
                console.log('🖱️ Clique fora - fechando menu');
                sideMenu.classList.remove('open');
            }
        }
    });

    // Fecha o menu ao pressionar a tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && sideMenu && sideMenu.classList.contains('open')) {
            console.log('⌨️ ESC pressionado - fechando menu');
            sideMenu.classList.remove('open');
        }
    });

    // Previne scroll da página quando o menu está aberto
    if (sideMenu) {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.attributeName === 'class') {
                    if (sideMenu.classList.contains('open')) {
                        document.body.style.overflow = 'hidden';
                        console.log('🔒 Scroll bloqueado');
                    } else {
                        document.body.style.overflow = '';
                        console.log('🔓 Scroll liberado');
                    }
                }
            });
        });
        observer.observe(sideMenu, { attributes: true });
    }

    // ============= BOTÃO VOLTAR =============

    const backHomeLink = document.getElementById('backHomeLink');
    
    if (backHomeLink) {
        backHomeLink.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = '3home.html';
        });
    }

    console.log('✅ Script 06.js carregado completamente!');
});