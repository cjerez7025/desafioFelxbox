// ========================================
// BASE DE DATOS DE CONTACTOS
// ========================================
const contactsData = [
    {
        id: 1,
        name: 'Juanita',
        message: 'Perfecto, nos vemos mañana',
        avatar: null,
        time: '10:30',
        online: true
    },
    {
        id: 2,
        name: 'Alberto',
        message: 'Excelente presentación',
        avatar: null,
        time: '09:15',
        online: true
    },
    {
        id: 3,
        name: 'Ignacio',
        message: 'Revisa los documentos',
        avatar: null,
        time: 'Ayer',
        online: false
    },
    {
        id: 4,
        name: 'Cristian',
        message: 'Gracias por tu ayuda',
        avatar: null,
        time: 'Ayer',
        online: false
    },
    {
        id: 5,
        name: 'María José',
        message: '¿Cómo va el proyecto?',
        avatar: null,
        time: '2/1',
        online: true
    },
    {
        id: 6,
        name: 'Gonzalo',
        message: 'Hablamos más tarde',
        avatar: null,
        time: '1/1',
        online: false
    },
    {
        id: 7,
        name: 'Juan Pablo',
        message: 'Todo listo para la reunión',
        avatar: null,
        time: '28/12',
        online: false
    },
    {
        id: 8,
        name: 'Magdalena',
        message: 'Muchas gracias por todo',
        avatar: null,
        time: '20/12',
        online: false
    }
];

// ========================================
// CONFIGURACIÓN (AQUÍ VAN LAS IMÁGENES)
// ========================================
const CONFIG = {
    imagesPath: 'assets/images/',
    
    currentUser: {
        name: 'Maria',
        avatar: 'maria.jpg',
        status: 'Activa ahora'
    },
    
    logo: {
        type: 'image',
        src: 'hand.png'
    },
    
    contactsWithImages: {
        'Juanita': 'juanita.jpg',
        'Alberto': 'alberto.jpg',
        'Ignacio': 'ignacio.jpg',
        'Cristian': 'cristian.jpg',
        'María José': 'maria-jose.jpg',
        'Gonzalo': 'gonzalo.jpg',
        'Juan Pablo': 'juan-pablo.jpg',
        'Magdalena': 'magdalena.jpg'
    }
};

// ========================================
// MENSAJES DEL CHAT
// ========================================
const messagesData = {
    1: [
        { text: 'Hola! ¿Cómo estás?', sent: false, time: '10:25' },
        { text: 'Muy bien, gracias! ¿Y tú?', sent: true, time: '10:26' },
        { text: 'Perfecto, nos vemos mañana', sent: false, time: '10:30' }
    ],
    2: [
        { text: 'Buenos días Alberto', sent: true, time: '09:10' },
        { text: 'Buenos días! La presentación quedó muy bien', sent: false, time: '09:12' },
        { text: 'Excelente presentación', sent: false, time: '09:15' }
    ],
    3: [
        { text: 'Ignacio, necesito hablar contigo', sent: true, time: 'Ayer' },
        { text: 'Claro, dime', sent: false, time: 'Ayer' },
        { text: 'Revisa los documentos que te envié', sent: true, time: 'Ayer' }
    ],
    4: [
        { text: 'Cristian, ¿tienes tiempo?', sent: true, time: 'Ayer' },
        { text: 'Sí, dime', sent: false, time: 'Ayer' },
        { text: 'Gracias por tu ayuda', sent: false, time: 'Ayer' }
    ],
    5: [
        { text: '¿Cómo va el proyecto?', sent: true, time: '2/1' },
        { text: 'Va muy bien, casi terminado', sent: false, time: '2/1' }
    ],
    6: [
        { text: 'Gonzalo, ¿nos vemos mañana?', sent: true, time: '1/1' },
        { text: 'Hablamos más tarde para coordinar', sent: false, time: '1/1' }
    ],
    7: [
        { text: 'Juan Pablo, revisa el documento', sent: true, time: '28/12' },
        { text: 'Todo listo para la reunión', sent: false, time: '28/12' }
    ],
    8: [
        { text: 'Magdalena, gracias por tu ayuda', sent: true, time: '20/12' },
        { text: 'Muchas gracias por todo', sent: false, time: '20/12' }
    ]
};

// ========================================
// VARIABLES GLOBALES
// ========================================
let currentContactId = null;
let contactsList, btnNewChat, emptyState, chatActive;
let chatMessages, messageInput, btnSend, activeChatName;

// ========================================
// FUNCIONES AUXILIARES
// ========================================
function getInitials(name) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

function getAvatarColor(name) {
    const colors = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
        'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)'
    ];
    return colors[name.charCodeAt(0) % colors.length];
}

function getImagePath(filename) {
    if (!filename) return null;
    return CONFIG.imagesPath + filename;
}

function createAvatarWithInitials(container, name) {
    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'temp-avatar';
    avatarDiv.style.cssText = `
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: ${getAvatarColor(name)};
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
        font-size: 16px;
    `;
    avatarDiv.textContent = getInitials(name);
    container.insertBefore(avatarDiv, container.firstChild);
}

// ========================================
// APLICAR IMÁGENES A CONTACTOS
// ========================================
function applyContactImages() {
    if (CONFIG.contactsWithImages) {
        contactsData.forEach(contact => {
            if (CONFIG.contactsWithImages[contact.name]) {
                contact.avatar = getImagePath(CONFIG.contactsWithImages[contact.name]);
            }
        });
    }
}

// ========================================
// INICIALIZAR DOM
// ========================================
function initDOMElements() {
    contactsList = document.getElementById('contactsList');
    btnNewChat = document.getElementById('btnNewChat');
    emptyState = document.querySelector('.empty-state');
    chatActive = document.getElementById('chatActive');
    chatMessages = document.getElementById('chatMessages');
    messageInput = document.getElementById('messageInput');
    btnSend = document.getElementById('btnSend');
    activeChatName = document.getElementById('activeChatName');
}

// ========================================
// INICIALIZAR LOGO
// ========================================
function initLogo() {
    const logoContainer = document.getElementById('logoContainer');
    if (!logoContainer) return;
    
    if (CONFIG.logo.type === 'image' && CONFIG.logo.src) {
        const img = document.createElement('img');
        img.src = getImagePath(CONFIG.logo.src);
        img.alt = 'Logo';
        img.className = 'logo-image';
        img.onerror = () => {
            img.remove();
            const icon = document.createElement('i');
            icon.className = 'fas fa-handshake';
            logoContainer.appendChild(icon);
        };
        logoContainer.appendChild(img);
    } else {
        const icon = document.createElement('i');
        icon.className = 'fas fa-handshake';
        logoContainer.appendChild(icon);
    }
}

// ========================================
// INICIALIZAR AVATAR USUARIO
// ========================================
function initUserAvatar() {
    const userAvatar = document.getElementById('userAvatar');
    const userAvatarContainer = document.getElementById('userAvatarContainer');
    const userName = document.getElementById('userName');
    
    if (!userAvatar || !userAvatarContainer) return;
    
    if (userName) userName.textContent = CONFIG.currentUser.name;
    
    if (CONFIG.currentUser.avatar) {
        userAvatar.src = getImagePath(CONFIG.currentUser.avatar);
        userAvatar.style.display = 'block';
        userAvatar.onerror = () => {
            userAvatar.style.display = 'none';
            userAvatarContainer.style.cssText = `
                background: ${getAvatarColor(CONFIG.currentUser.name)};
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-weight: bold;
                font-size: 18px;
            `;
            userAvatarContainer.textContent = getInitials(CONFIG.currentUser.name);
        };
    } else {
        userAvatar.style.display = 'none';
        userAvatarContainer.style.cssText = `
            background: ${getAvatarColor(CONFIG.currentUser.name)};
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
            font-size: 18px;
        `;
        userAvatarContainer.textContent = getInitials(CONFIG.currentUser.name);
    }
}

// ========================================
// RENDERIZAR CONTACTOS
// ========================================
function renderContacts() {
    if (!contactsList) return;
    contactsList.innerHTML = '';
    
    contactsData.forEach(contact => {
        const contactItem = document.createElement('div');
        contactItem.className = 'contact-item';
        contactItem.dataset.contactId = contact.id;
        
        const avatarDiv = document.createElement('div');
        avatarDiv.className = 'contact-avatar';
        avatarDiv.style.background = getAvatarColor(contact.name);
        
        if (contact.avatar) {
            const img = document.createElement('img');
            img.src = contact.avatar;
            img.alt = contact.name;
            avatarDiv.appendChild(img);
        } else {
            avatarDiv.textContent = getInitials(contact.name);
        }
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'contact-content';
        contentDiv.innerHTML = `
            <div class="contact-name">${contact.name}</div>
            <div class="contact-message">${contact.message}</div>
        `;
        
        const timeDiv = document.createElement('div');
        timeDiv.className = 'contact-time';
        timeDiv.textContent = contact.time;
        
        contactItem.appendChild(avatarDiv);
        contactItem.appendChild(contentDiv);
        contactItem.appendChild(timeDiv);
        contactItem.addEventListener('click', () => openChat(contact.id));
        
        contactsList.appendChild(contactItem);
    });
}

// ========================================
// ABRIR CHAT
// ========================================
function openChat(contactId) {
    if (!emptyState || !chatActive || !activeChatName) return;
    
    currentContactId = contactId;
    const contact = contactsData.find(c => c.id === contactId);
    if (!contact) return;
    
    emptyState.style.display = 'none';
    chatActive.style.display = 'flex';
    activeChatName.textContent = contact.name;
    
    const chatContactInfo = document.querySelector('.chat-contact-info');
    if (chatContactInfo) {
        const oldAvatar = chatContactInfo.querySelector('img, .temp-avatar');
        if (oldAvatar) oldAvatar.remove();
        
        if (contact.avatar) {
            const img = document.createElement('img');
            img.src = contact.avatar;
            img.alt = contact.name;
            img.style.cssText = 'width:40px;height:40px;border-radius:50%;object-fit:cover;';
            img.onerror = () => {
                img.remove();
                createAvatarWithInitials(chatContactInfo, contact.name);
            };
            chatContactInfo.insertBefore(img, chatContactInfo.firstChild);
        } else {
            createAvatarWithInitials(chatContactInfo, contact.name);
        }
    }
    
    document.querySelectorAll('.contact-item').forEach(item => item.classList.remove('active'));
    document.querySelector(`[data-contact-id="${contactId}"]`)?.classList.add('active');
    
    renderMessages(contactId);
    scrollToBottom();
}

// ========================================
// RENDERIZAR MENSAJES
// ========================================
function renderMessages(contactId) {
    if (!chatMessages) return;
    chatMessages.innerHTML = '';
    
    const messages = messagesData[contactId] || [];
    messages.forEach(msg => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${msg.sent ? 'sent' : 'received'}`;
        messageDiv.innerHTML = `
            <div class="message-text">${msg.text}</div>
            <div class="message-time">${msg.time}</div>
        `;
        chatMessages.appendChild(messageDiv);
    });
}

// ========================================
// ENVIAR MENSAJE
// ========================================
function sendMessage() {
    if (!currentContactId || !messageInput || !messageInput.value.trim()) return;
    
    const messageText = messageInput.value.trim();
    const now = new Date();
    const time = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    if (!messagesData[currentContactId]) messagesData[currentContactId] = [];
    
    messagesData[currentContactId].push({ text: messageText, sent: true, time });
    
    const contact = contactsData.find(c => c.id === currentContactId);
    if (contact) {
        contact.message = messageText;
        contact.time = time;
    }
    
    renderMessages(currentContactId);
    renderContacts();
    messageInput.value = '';
    scrollToBottom();
    
    setTimeout(simulateResponse, 2000);
}

function simulateResponse() {
    if (!currentContactId) return;
    
    const responses = ['¡Claro que sí!', 'Perfecto, muchas gracias', 'Entendido', 'Ok, lo revisaré'];
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    const now = new Date();
    const time = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    messagesData[currentContactId].push({ text: randomResponse, sent: false, time });
    
    const contact = contactsData.find(c => c.id === currentContactId);
    if (contact) {
        contact.message = randomResponse;
        contact.time = time;
    }
    
    renderMessages(currentContactId);
    renderContacts();
    scrollToBottom();
}

function scrollToBottom() {
    if (chatMessages) chatMessages.scrollTop = chatMessages.scrollHeight;
}

// ========================================
// EVENTOS
// ========================================
function initNewChatButton() {
    if (!btnNewChat) return;
    btnNewChat.addEventListener('click', () => {
        const name = prompt('Ingresa el nombre del nuevo contacto:');
        if (!name || !name.trim()) return;
        
        const newContact = {
            id: contactsData.length + 1,
            name: name.trim(),
            message: 'Nuevo chat',
            avatar: null,
            time: 'Ahora',
            online: true
        };
        
        contactsData.unshift(newContact);
        messagesData[newContact.id] = [];
        renderContacts();
        openChat(newContact.id);
    });
}

function initSendButton() {
    if (btnSend) btnSend.addEventListener('click', sendMessage);
}

function initMessageInput() {
    if (messageInput) {
        messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }
}

function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const contactsSection = document.getElementById('contactsSection');
    const backBtn = document.getElementById('backBtn');
    
    if (mobileMenuBtn && mobileOverlay && contactsSection) {
        mobileMenuBtn.addEventListener('click', () => {
            contactsSection.classList.add('mobile-visible');
            mobileOverlay.classList.add('active');
        });
        
        mobileOverlay.addEventListener('click', () => {
            contactsSection.classList.remove('mobile-visible');
            mobileOverlay.classList.remove('active');
        });
        
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                if (chatActive && emptyState) {
                    chatActive.style.display = 'none';
                    emptyState.style.display = 'flex';
                    currentContactId = null;
                    document.querySelectorAll('.contact-item').forEach(item => {
                        item.classList.remove('active');
                    });
                }
            });
        }
        
        if (window.innerWidth <= 768 && contactsList) {
            contactsList.addEventListener('click', (e) => {
                if (e.target.closest('.contact-item')) {
                    setTimeout(() => {
                        contactsSection.classList.remove('mobile-visible');
                        mobileOverlay.classList.remove('active');
                    }, 300);
                }
            });
        }
    }
}

// ========================================
// INICIALIZAR TODO
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    applyContactImages();
    initDOMElements();
    initLogo();
    initUserAvatar();
    renderContacts();
    initNewChatButton();
    initSendButton();
    initMessageInput();
    initMobileMenu();
});