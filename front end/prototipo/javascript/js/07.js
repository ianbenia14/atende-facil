document.addEventListener('DOMContentLoaded', () => {
    
    // ========================================
    // SEÇÃO 1: FUNCIONALIDADE DO MENU LATERAL
    // ========================================
    
    const menuIcon = document.querySelector('.menu-icon');
    const sideMenu = document.getElementById('sideMenu');
    const closeBtn = document.querySelector('.close-btn');
    const menuFooter = document.querySelector('.menu-footer');

    // Corrige o posicionamento do rodapé do menu
    if (menuFooter) {
        menuFooter.style.position = 'absolute';
        menuFooter.style.bottom = '0';
        menuFooter.style.left = '0';
        menuFooter.style.right = '0';
        menuFooter.style.width = '100%';
    }

    // Abre o menu
    if (menuIcon) {
        menuIcon.addEventListener('click', function() {
            console.log('🍔 Menu clicado!');
            if (sideMenu) {
                sideMenu.classList.add('open');
            }
        });
    } else {
        console.warn('⚠️ Ícone do menu não encontrado');
    }

    // Fecha o menu
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            console.log('❌ Fechando menu');
            if (sideMenu) {
                sideMenu.classList.remove('open');
            }
        });
    }

    // Fecha o menu ao clicar em qualquer item do menu
    const menuItems = document.querySelectorAll('.menu-links .menu-item, .edit-profile-btn');
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const text = this.textContent;
            console.log(`📍 Navegando para: ${text}`);
            
            if (sideMenu) {
                sideMenu.classList.remove('open');
            }
        });
    });

    // Fecha o menu ao clicar fora dele
    document.addEventListener('click', function(e) {
        if (sideMenu && sideMenu.classList.contains('open')) {
            if (!sideMenu.contains(e.target) && menuIcon && !menuIcon.contains(e.target)) {
                console.log('🖱️ Clique fora - fechando menu');
                sideMenu.classList.remove('open');
            }
        }
    });

    // Fecha o menu ao pressionar ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && sideMenu && sideMenu.classList.contains('open')) {
            console.log('⌨️ ESC pressionado - fechando menu');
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

    
    // ========================================
    // SEÇÃO 2: FUNCIONALIDADE DO CHAT
    // ========================================
    
    const messageInput = document.getElementById('message-input');
    const sendButton = document.getElementById('send-button');
    const chatMessages = document.getElementById('chat-messages');
    const chatTitle = document.getElementById('chat-title');
    const conversationList = document.getElementById('conversation-list');
    const conversationItems = document.querySelectorAll('.conversation-item');

    // Mapeamento de dados para simular diferentes conversas
    const chatData = {
        '1': [
            { user: 'P1', text: 'Olá, como posso ajudar?', isPrestador: true, time: '5m ago' }
        ],
        '2': [
            { user: 'P2', text: 'Entendido! Confirmado!', isPrestador: false, time: '5m ago' },
            { user: 'P2', text: 'Gostaria de saber sua disponibilidade para limpeza na próxima quarta-feira.', isPrestador: false, time: '1h ago' },
            { user: 'P1', text: 'Olá! Quarta-feira está disponível. Qual seria o horário e o tipo de serviço?', isPrestador: true, time: '09:32' }
        ]
    };

    let activeChatId = '1';

    const renderMessages = (messages) => {
        chatMessages.innerHTML = '';
        messages.forEach(msg => {
            const newMessage = document.createElement('div');
            newMessage.classList.add('message', msg.isPrestador ? 'prestador' : 'cliente');

            newMessage.innerHTML = `
                <span class="user-label">${msg.user}</span>
                <p>${msg.text}</p>
                <span class="timestamp">${msg.time}</span>
            `;
            chatMessages.appendChild(newMessage);
        });
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const loadChat = (chatId, title) => {
        activeChatId = chatId;
        chatTitle.textContent = title;
        
        // Remove 'active' de todos e adiciona ao item selecionado
        conversationItems.forEach(item => item.classList.remove('active'));
        const selectedItem = document.querySelector(`.conversation-item[data-chat-id="${chatId}"]`);
        if (selectedItem) {
            selectedItem.classList.add('active');
        }

        const messages = chatData[chatId] || [];
        renderMessages(messages);
    };

    const sendMessage = () => {
        const messageText = messageInput.value.trim();

        if (messageText !== '') {
            const timestamp = new Date();
            const timeString = timestamp.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
            
            // Adiciona a mensagem ao array de dados da conversa ativa
            const newMessageData = {
                user: 'Cliente',
                text: messageText,
                isPrestador: false,
                time: timeString
            };
            chatData[activeChatId].push(newMessageData);

            // Renderiza a nova mensagem no chat
            const newMessageElement = document.createElement('div');
            newMessageElement.classList.add('message', 'cliente');

            newMessageElement.innerHTML = `
                <span class="user-label">Cliente</span>
                <p>${messageText}</p>
                <span class="timestamp">${timeString}</span>
            `;

            chatMessages.appendChild(newMessageElement);
            messageInput.value = '';
            chatMessages.scrollTop = chatMessages.scrollHeight;

            // Atualiza a pré-visualização na lista de conversas
            const activeItem = document.querySelector(`.conversation-item[data-chat-id="${activeChatId}"]`);
            if (activeItem) {
                const lastMessageElement = activeItem.querySelector('.last-message');
                if (lastMessageElement) {
                    lastMessageElement.textContent = messageText;
                }
            }
        }
    };

    // Event listeners para trocar de conversa
    if (conversationList) {
        conversationList.addEventListener('click', (e) => {
            const item = e.target.closest('.conversation-item');
            if (item) {
                const chatId = item.dataset.chatId;
                const nameElement = item.querySelector('.prestador-name');
                const title = nameElement ? nameElement.textContent : 'Chat';
                loadChat(chatId, title);
            }
        });
    }

    // Event listeners para enviar mensagem
    if (sendButton) {
        sendButton.addEventListener('click', sendMessage);
    }

    if (messageInput) {
        messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    // Carregar a primeira conversa ao iniciar
    if (chatMessages) {
        loadChat(activeChatId, 'Prestador 1');
    }

    console.log('✅ Script do chat carregado completamente!');
});