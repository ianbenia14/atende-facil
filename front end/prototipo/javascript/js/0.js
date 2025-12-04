document.addEventListener('DOMContentLoaded', () => {
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const callToActionBtn = document.getElementById('callToActionBtn');

    // Função de clique para o botão 'ENTRAR'
    loginBtn.addEventListener('click', () => {
        console.log('Botão ENTRAR clicado. Redirecionar para a página de Login.');
        alert('Ação de ENTRAR (Login)');
        // Você pode inserir o código de redirecionamento aqui, ex: window.location.href = 'pagina_de_login.html';
    });

    // Função de clique para o botão 'CADASTRE-SE' (topo)
    registerBtn.addEventListener('click', () => {
        console.log('Botão CADASTRE-SE clicado. Redirecionar para a página de Cadastro.');
        alert('Ação de CADASTRE-SE (Cadastro)');
        // Você pode inserir o código de redirecionamento aqui, ex: window.location.href = 'pagina_de_cadastro.html';
    });

    // Função de clique para o botão de Chamada de Ação (centro)
    callToActionBtn.addEventListener('click', () => {
        console.log('Botão ENCONTRE SEU PROFISSIONAL clicado. Redirecionar para a busca de serviços.');
        alert('Ação Principal (Busca de Serviços)');
        // Você pode inserir o código de redirecionamento aqui, ex: window.location.href = 'busca_de_servicos.html';
    });
});