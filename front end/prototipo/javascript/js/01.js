document.addEventListener('DOMContentLoaded', function() {

    // ============= FUNÇÕES DE VALIDAÇÃO (mantidas do original) =============
    
    function validateName(inputId, errorId, fieldName) {
        const input = document.getElementById(inputId);
        const error = document.getElementById(errorId);
        const value = input.value.trim();

        if (value.length < 3) {
            error.textContent = `${fieldName} deve ter no mínimo 3 caracteres.`;
            input.classList.add('input-invalid');
            return false;
        }
        if (!/^[A-Za-zÀ-ú\s]+$/.test(value)) {
             error.textContent = `${fieldName} não deve conter números ou caracteres especiais.`;
            input.classList.add('input-invalid');
            return false;
        }
        
        error.textContent = '';
        input.classList.remove('input-invalid');
        return true;
    }

    function validateEmail(inputId, errorId) {
        const input = document.getElementById(inputId);
        const error = document.getElementById(errorId);
        const value = input.value.trim();
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 

        if (value === '') {
            error.textContent = 'O e-mail é obrigatório.';
            input.classList.add('input-invalid');
            return false;
        }
        if (!emailRegex.test(value)) {
            error.textContent = 'Por favor, insira um e-mail válido (ex: seuemail@dominio.com).';
            input.classList.add('input-invalid');
            return false;
        }
        
        error.textContent = '';
        input.classList.remove('input-invalid');
        return true;
    }

    function validatePassword(inputId, errorId) {
        const input = document.getElementById(inputId);
        const error = document.getElementById(errorId);
        const value = input.value.trim();

        if (value.length < 6) {
            error.textContent = 'A senha deve ter no mínimo 6 caracteres.';
            input.classList.add('input-invalid');
            return false;
        }
        
        error.textContent = '';
        input.classList.remove('input-invalid');
        return true;
    }

    // ============= TOGGLE DE PERFIL (mantido do original) =============
    
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const parent = this.closest('.profile-toggle');
            parent.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
            
            this.classList.add('active');
            
            const profile = this.getAttribute('data-profile');
            console.log(`Perfil selecionado: ${profile}`);
        });
    });

    // ============= NOVA LÓGICA: CADASTRO COM BACKEND =============
    
    const createAccountForm = document.getElementById('createAccountForm');

    if (createAccountForm) {
        createAccountForm.addEventListener('submit', async function(e) {
            e.preventDefault(); // Impede o envio tradicional do formulário

            console.log('🚀 Formulário submetido!'); // DEBUG

            // Validações (mantidas do original)
            const isNameValid = validateName('registerName', 'nameError', 'Nome');
            const isEmailValid = validateEmail('registerEmail', 'regEmailError');
            const isPasswordValid = validatePassword('registerPassword', 'regPasswordError');
            
            console.log('Validações:', { isNameValid, isEmailValid, isPasswordValid }); // DEBUG
            
            if (isNameValid && isEmailValid && isPasswordValid) {
                // Pega os valores do formulário
                const nome = document.getElementById('registerName').value.trim();
                const email = document.getElementById('registerEmail').value.trim();
                const senha = document.getElementById('registerPassword').value;
                const telefone = document.getElementById('registerTelefone').value.trim();
                const cpf = document.getElementById('registerCpf').value.trim();
                
                // Pega o tipo de perfil selecionado (cliente ou prestador)
                const tipo = document.querySelector('#createAccountForm .toggle-btn.active').getAttribute('data-profile');

                // Cria o objeto com os dados para enviar
                const dadosUsuario = {
                    nome: nome,
                    email: email,
                    senha: senha,
                    telefone: telefone || null,
                    cpf: cpf || null,
                    tipo: tipo
                };

                console.log('📤 Enviando dados:', dadosUsuario); // DEBUG

                try {
                    // AQUI É A CONEXÃO COM O BACKEND!
                    // fetch() faz uma requisição HTTP para o servidor
                    const resposta = await fetch('http://localhost:3000/api/usuarios', {
                        method: 'POST', // POST = criar novo dado
                        headers: {
                            'Content-Type': 'application/json' // Diz que estamos enviando JSON
                        },
                        body: JSON.stringify(dadosUsuario) // Converte objeto para JSON
                    });

                    console.log('📥 Resposta recebida:', resposta.status); // DEBUG

                    // Pega a resposta do servidor
                    const resultado = await resposta.json();
                    console.log('📦 Resultado:', resultado); // DEBUG

                    if (resposta.ok) {
                        // Sucesso!
                        alert(`Cadastro realizado com sucesso!\nBem-vindo(a), ${nome}!`);
                        
                        // Redireciona para a página de login
                        window.location.href = '2login02.html';
                    } else {
                        // Erro retornado pelo servidor
                        alert(`Erro ao cadastrar: ${resultado.error || 'Tente novamente.'}`);
                    }

                } catch (erro) {
                    // Erro de conexão (servidor offline, internet, etc)
                    console.error('❌ Erro ao conectar com o servidor:', erro);
                    alert('Erro ao conectar com o servidor. Verifique se o servidor está rodando na porta 3000.');
                }

            } else {
                alert('Por favor, corrija os campos destacados para completar o cadastro.');
            }
        });
    } else {
        console.log('❌ Formulário createAccountForm NÃO encontrado!'); // DEBUG
    }

    // ============= RESTO DO CÓDIGO (mantido do original) =============

    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const isEmailValid = validateEmail('loginEmail', 'emailError');
            const isPasswordValid = validatePassword('loginPassword', 'passwordError');

            if (isEmailValid && isPasswordValid) {
                const selectedProfile = document.querySelector('#loginForm .toggle-btn.active').getAttribute('data-profile');
                const email = document.getElementById('loginEmail').value;
                
                alert(`Login (Perfil: ${selectedProfile}) efetuado com sucesso para ${email}!`);
            } else {
                alert('Por favor, verifique o e-mail e a senha preenchidos corretamente.');
            }
        });
    }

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

    console.log('✅ Script 01.js carregado completamente!'); // DEBUG
});