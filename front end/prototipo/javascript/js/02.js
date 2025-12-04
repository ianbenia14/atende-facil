document.addEventListener('DOMContentLoaded', function() {

    // ============= FUNÇÕES DE VALIDAÇÃO =============
    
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
            error.textContent = 'Por favor, insira um e-mail válido.';
            input.classList.add('input-invalid');
            return false;
        }
        
        error.textContent = '';
        input.classList.remove('input-invalid');
        return true;
    }

    function validateCpf(inputId, errorId) {
        const input = document.getElementById(inputId);
        const error = document.getElementById(errorId);
        const value = input.value.trim();

        // Remove pontos e traços para validar apenas números
        const cpfLimpo = value.replace(/[.\-]/g, '');

        if (cpfLimpo === '') {
            error.textContent = 'O CPF é obrigatório.';
            input.classList.add('input-invalid');
            return false;
        }

        if (cpfLimpo.length !== 11) {
            error.textContent = 'O CPF deve ter 11 dígitos.';
            input.classList.add('input-invalid');
            return false;
        }

        if (!/^\d+$/.test(cpfLimpo)) {
            error.textContent = 'O CPF deve conter apenas números.';
            input.classList.add('input-invalid');
            return false;
        }
        
        error.textContent = '';
        input.classList.remove('input-invalid');
        return true;
    }

    // ============= TOGGLE DE PERFIL =============
    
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

    // ============= LÓGICA DE LOGIN COM EMAIL + CPF =============
    
    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault(); // Impede envio tradicional

            console.log('🔐 Tentando fazer login...'); 

            // Valida os campos
            const isEmailValid = validateEmail('loginEmail', 'emailError');
            const isCpfValid = validateCpf('loginCpf', 'cpfError');

            if (isEmailValid && isCpfValid) {
                // Pega os valores do formulário
                const email = document.getElementById('loginEmail').value.trim();
                const cpfDigitado = document.getElementById('loginCpf').value.trim();
                const tipo = document.querySelector('#loginForm .toggle-btn.active').getAttribute('data-profile');

                // Remove formatação do CPF (pontos e traços)
                const cpfLimpo = cpfDigitado.replace(/[.\-]/g, '');

                console.log('📤 Verificando credenciais...'); // DEBUG
                console.log('Email:', email);
                console.log('CPF:', cpfLimpo);
                console.log('Tipo:', tipo);

                try {
                    // BUSCA TODOS OS USUÁRIOS
                    const resposta = await fetch('http://localhost:3000/api/usuarios');
                    const usuarios = await resposta.json();

                    console.log('📦 Usuários recebidos:', usuarios.length); // DEBUG

                    // PROCURA O USUÁRIO COM EMAIL, CPF E TIPO CORRETOS
                    const usuarioEncontrado = usuarios.find(user => {
                        // Remove formatação do CPF do banco também
                        const cpfBanco = user.cpf ? user.cpf.replace(/[.\-]/g, '') : '';
                        
                        return user.email === email && 
                               cpfBanco === cpfLimpo && 
                               user.tipo === tipo;
                    });

                    if (usuarioEncontrado) {
                        // LOGIN VÁLIDO!
                        console.log('✅ Login bem-sucedido!', usuarioEncontrado); // DEBUG
                        
                        // Salva os dados do usuário no localStorage
                        localStorage.setItem('usuarioLogado', JSON.stringify({
                            id: usuarioEncontrado.id,
                            nome: usuarioEncontrado.nome,
                            email: usuarioEncontrado.email,
                            tipo: usuarioEncontrado.tipo,
                            telefone: usuarioEncontrado.telefone,
                            cpf: usuarioEncontrado.cpf
                        }));

                        alert(`Bem-vindo(a), ${usuarioEncontrado.nome}!`);
                        
                        // Redireciona para a home
                        window.location.href = '3home.html';
                        
                    } else {
                        // LOGIN INVÁLIDO
                        console.log('❌ Credenciais inválidas'); // DEBUG
                        
                        // Verifica qual erro específico
                        const usuarioComEmail = usuarios.find(u => u.email === email);
                        
                        if (!usuarioComEmail) {
                            alert('E-mail não cadastrado. Crie sua conta primeiro!');
                        } else {
                            const cpfBanco = usuarioComEmail.cpf ? usuarioComEmail.cpf.replace(/[.\-]/g, '') : '';
                            
                            if (cpfBanco !== cpfLimpo) {
                                alert('CPF incorreto. Verifique os dados e tente novamente.');
                            } else if (usuarioComEmail.tipo !== tipo) {
                                alert(`Este e-mail está cadastrado como ${usuarioComEmail.tipo.toUpperCase()}. Selecione o perfil correto.`);
                            } else {
                                alert('Dados incorretos. Verifique e tente novamente.');
                            }
                        }
                    }

                } catch (erro) {
                    console.error('❌ Erro ao conectar:', erro);
                    alert('Erro ao conectar com o servidor. Verifique se está rodando na porta 3000.');
                }

            } else {
                alert('Por favor, verifique o e-mail e o CPF.');
            }
        });
    } else {
        console.log('❌ Formulário loginForm NÃO encontrado!'); // DEBUG
    }

    console.log('✅ Script 02.js carregado completamente!'); 
});