// Base de datos simulada de contactos
const contactsData = [
    {
        id: 1,
        name: 'Juanita',
        message: 'At vero eos et accusa',
        avatar: null, // Usará iniciales con gradiente
        time: '10:30',
        online: true
    },
    {
        id: 2,
        name: 'Alberto',
        message: 'blanditis praesentium',
        avatar: null,
        time: '09:15',
        online: true
    },
    {
        id: 3,
        name: 'Ignacio',
        message: 'officis debitis aut',
        avatar: null,
        time: 'Ayer',
        online: false
    },
    {
        id: 4,
        name: 'Cristian',
        message: 'Nam libero tempore',
        avatar: null,
        time: 'Ayer',
        online: false
    },
    {
        id: 5,
        name: 'María José',
        message: 'impedit quo minus id',
        avatar: null,
        time: '2/1',
        online: true
    },
    {
        id: 6,
        name: 'Gonzalo',
        message: 'At vero eos et accusa',
        avatar: null,
        time: '1/1',
        online: false
    },
    {
        id: 7,
        name: 'Juan Pablo',
        message: 'necessitatibus saepe',
        avatar: null,
        time: '28/12',
        online: false
    },
    {
        id: 8,
        name: 'Magdalena',
        message: 'ut et voluptates',
        avatar: null,
        time: '20/12',
        online: false
    }
];

// Configuración de imágenes (Opción 1: assets/images/)
const CONFIG = {
    imagesPath: 'assets/images/',
    currentUser: {
        name: 'Maria',
        avatar: 'maria.jpg',
        status: 'Activa ahora'
    },
    logo: {
        type: 'image', // 'image' o 'icon'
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
        'Magdalena': 'magdalena.jpg',
        'Martin':'perfil-martin.jpg'
    }
};
// Función helper para obtener ruta completa de imagen
function getImagePath(filename) {
    if (!filename) return null;
    return CONFIG.imagesPath + filename;
}

// Aplicar imágenes de configuración a contactos si existen
function applyContactImages() {
    if (typeof CONFIG !== 'undefined' && CONFIG.contactsWithImages) {
        contactsData.forEach(contact => {
            if (CONFIG.contactsWithImages[contact.name]) {
                contact.avatar = getImagePath(CONFIG.contactsWithImages[contact.name]);
            }
        });
    }
}

// Base de datos simulada de mensajes por contacto
const messagesData = {
    1: [
        { text: 'Hola! ¿Cómo estás?', sent: false, time: '10:25' },
        { text: 'Muy bien, gracias! ¿Y tú?', sent: true, time: '10:26' },
        { text: 'At vero eos et accusa', sent: false, time: '10:30' }
    ],
    2: [
        { text: 'Buenos días Alberto', sent: true, time: '09:10' },
        { text: 'blanditis praesentium', sent: false, time: '09:15' }
    ],
    3: [
        { text: 'Ignacio, necesito hablar contigo', sent: true, time: 'Ayer' },
        { text: 'officis debitis aut', sent: false, time: 'Ayer' }
    ],
    4: [
        { text: 'Cristian, ¿tienes tiempo?', sent: true, time: 'Ayer' },
        { text: 'Nam libero tempore', sent: false, time: 'Ayer' }
    ],
    5: [
        { text: '¿Cómo va el proyecto?', sent: true, time: '2/1' },
        { text: 'impedit quo minus id', sent: false, time: '2/1' }
    ],
    6: [
        { text: 'Gonzalo, ¿nos vemos mañana?', sent: true, time: '1/1' },
        { text: 'At vero eos et accusa', sent: false, time: '1/1' }
    ],
    7: [
        { text: 'Juan Pablo, revisa el documento', sent: true, time: '28/12' },
        { text: 'necessitatibus saepe', sent: false, time: '28/12' }
    ],
    8: [
        { text: 'Magdalena, gracias por tu ayuda', sent: true, time: '20/12' },
        { text: 'ut et voluptates', sent: false, time: '20/12' }
    ]
};

// Estado de la aplicación
let currentContactId = null;

// Elementos del DOM
let contactsList;
let btnNewChat;
let emptyState;
let chatActive;
let chatMessages;
let messageInput;
let btnSend;
let activeChatName;

// Inicializar elementos del DOM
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

// Inicializar logo según configuración
function initLogo() {
    const logoContainer = document.getElementById('logoContainer');
    if (!logoContainer) return;
    
    if (CONFIG.logo.type === 'image' && CONFIG.logo.src) {
        // Usar imagen
        const img = document.createElement('img');
        img.src = getImagePath(CONFIG.logo.src);
        img.alt = 'Logo';
        img.className = 'logo-image';
        
        // Fallback si la imagen no carga
        img.onerror = function() {
            this.remove();
            const icon = document.createElement('i');
            icon.className = 'fas fa-handshake';
            logoContainer.appendChild(icon);
        };
        
        logoContainer.appendChild(img);
    } else {
        // Usar icono de Font Awesome
        const icon = document.createElement('i');
        icon.className = CONFIG.logo.icon || 'fas fa-handshake';
        logoContainer.appendChild(icon);
    }
}

// Inicializar avatar del usuario según configuración
function initUserAvatar() {
    const userAvatar = document.getElementById('userAvatar');
    const userAvatarContainer = document.getElementById('userAvatarContainer');
    const userName = document.getElementById('userName');
    
    if (!userAvatar || !userAvatarContainer) return;
    
    // Actualizar nombre
    if (userName) {
        userName.textContent = CONFIG.currentUser.name;
    }
    
    if (CONFIG.currentUser.avatar) {
        // Intentar cargar imagen
        userAvatar.src = getImagePath(CONFIG.currentUser.avatar);
        userAvatar.style.display = 'block';
        
        // Fallback si la imagen no carga
        userAvatar.onerror = function() {
            this.style.display = 'none';
            userAvatarContainer.style.background = getAvatarColor(CONFIG.currentUser.name);
            userAvatarContainer.style.display = 'flex';
            userAvatarContainer.style.alignItems = 'center';
            userAvatarContainer.style.justifyContent = 'center';
            userAvatarContainer.style.color = 'white';
            userAvatarContainer.style.fontWeight = 'bold';
            userAvatarContainer.style.fontSize = '18px';
            userAvatarContainer.textContent = getInitials(CONFIG.currentUser.name);
        };
    } else {
        // Usar iniciales directamente
        userAvatar.style.display = 'none';
        userAvatarContainer.style.background = getAvatarColor(CONFIG.currentUser.name);
        userAvatarContainer.style.display = 'flex';
        userAvatarContainer.style.alignItems = 'center';
        userAvatarContainer.style.justifyContent = 'center';
        userAvatarContainer.style.color = 'white';
        userAvatarContainer.style.fontWeight = 'bold';
        userAvatarContainer.style.fontSize = '18px';
        userAvatarContainer.textContent = getInitials(CONFIG.currentUser.name);
    }
}

// Funciones auxiliares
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
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
}

// Crear avatar con iniciales
function createAvatarWithInitials(container, name) {
    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'temp-avatar';
    avatarDiv.style.width = '40px';
    avatarDiv.style.height = '40px';
    avatarDiv.style.borderRadius = '50%';
    avatarDiv.style.background = getAvatarColor(name);
    avatarDiv.style.display = 'flex';
    avatarDiv.style.alignItems = 'center';
    avatarDiv.style.justifyContent = 'center';
    avatarDiv.style.color = 'white';
    avatarDiv.style.fontWeight = 'bold';
    avatarDiv.style.fontSize = '16px';
    avatarDiv.textContent = getInitials(name);
    
    container.insertBefore(avatarDiv, container.firstChild);
}

// Renderizar lista de contactos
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
        
        const nameDiv = document.createElement('div');
        nameDiv.className = 'contact-name';
        nameDiv.textContent = contact.name;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = 'contact-message';
        messageDiv.textContent = contact.message;
        
        contentDiv.appendChild(nameDiv);
        contentDiv.appendChild(messageDiv);
        
        const timeDiv = document.createElement('div');
        timeDiv.className = 'contact-time';
        timeDiv.textContent = contact.time;
        
        contactItem.appendChild(avatarDiv);
        contactItem.appendChild(contentDiv);
        contactItem.appendChild(timeDiv);
        
        // Event listener para abrir chat
        contactItem.addEventListener('click', () => openChat(contact.id));
        
        contactsList.appendChild(contactItem);
    });
}

// Abrir chat con un contacto
function openChat(contactId) {
    if (!emptyState || !chatActive || !activeChatName) return;
    
    currentContactId = contactId;
    const contact = contactsData.find(c => c.id === contactId);
    
    if (!contact) return;
    
    // Ocultar estado vacío y mostrar chat
    emptyState.style.display = 'none';
    chatActive.style.display = 'flex';
    
    // Actualizar información del chat activo
    activeChatName.textContent = contact.name;
    
    // Limpiar el contenedor del avatar
    const chatContactInfo = document.querySelector('.chat-contact-info');
    if (!chatContactInfo) return;
    
    // Limpiar avatar anterior
    const oldAvatar = chatContactInfo.querySelector('img, .temp-avatar');
    if (oldAvatar) {
        oldAvatar.remove();
    }
    
    if (contact.avatar) {
        // Tiene imagen configurada - intentar cargarla
        const img = document.createElement('img');
        img.src = contact.avatar;
        img.alt = contact.name;
        img.style.width = '40px';
        img.style.height = '40px';
        img.style.borderRadius = '50%';
        img.style.objectFit = 'cover';
        
        // Fallback si la imagen no carga
        img.onerror = function() {
            this.remove();
            createAvatarWithInitials(chatContactInfo, contact.name);
        };
        
        chatContactInfo.insertBefore(img, chatContactInfo.firstChild);
    } else {
        // No tiene imagen - usar iniciales
        createAvatarWithInitials(chatContactInfo, contact.name);
    }
    
    // Marcar contacto como activo
    document.querySelectorAll('.contact-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-contact-id="${contactId}"]`).classList.add('active');
    
    // Renderizar mensajes
    renderMessages(contactId);
    
    // Hacer scroll al final
    scrollToBottom();
}

// Renderizar mensajes del chat
function renderMessages(contactId) {
    if (!chatMessages) return;
    
    chatMessages.innerHTML = '';
    const messages = messagesData[contactId] || [];
    
    messages.forEach(msg => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${msg.sent ? 'sent' : 'received'}`;
        
        const textDiv = document.createElement('div');
        textDiv.className = 'message-text';
        textDiv.textContent = msg.text;
        
        const timeDiv = document.createElement('div');
        timeDiv.className = 'message-time';
        timeDiv.textContent = msg.time;
        
        messageDiv.appendChild(textDiv);
        messageDiv.appendChild(timeDiv);
        
        chatMessages.appendChild(messageDiv);
    });
}

// Enviar mensaje
function sendMessage() {
    if (!currentContactId || !messageInput || !messageInput.value.trim()) return;
    
    const messageText = messageInput.value.trim();
    const now = new Date();
    const time = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    // Agregar mensaje a la base de datos
    if (!messagesData[currentContactId]) {
        messagesData[currentContactId] = [];
    }
    
    messagesData[currentContactId].push({
        text: messageText,
        sent: true,
        time: time
    });
    
    // Actualizar último mensaje en la lista de contactos
    const contact = contactsData.find(c => c.id === currentContactId);
    if (contact) {
        contact.message = messageText;
        contact.time = time;
    }
    
    // Renderizar mensajes actualizados
    renderMessages(currentContactId);
    renderContacts();
    
    // Limpiar input
    messageInput.value = '';
    
    // Scroll al final
    scrollToBottom();
    
    // Simular respuesta automática después de 2 segundos
    setTimeout(() => {
        simulateResponse();
    }, 2000);
}

// Simular respuesta automática
function simulateResponse() {
    if (!currentContactId) return;
    
    const responses = [
        '¡Claro que sí!',
        'Perfecto, muchas gracias',
        'Entendido',
        'Ok, lo revisaré',
        'Excelente idea',
        'De acuerdo',
        'Lo vemos mañana entonces'
    ];
    
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    const now = new Date();
    const time = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    messagesData[currentContactId].push({
        text: randomResponse,
        sent: false,
        time: time
    });
    
    // Actualizar último mensaje en contacto
    const contact = contactsData.find(c => c.id === currentContactId);
    if (contact) {
        contact.message = randomResponse;
        contact.time = time;
    }
    
    renderMessages(currentContactId);
    renderContacts();
    scrollToBottom();
}

// Scroll al final del chat
function scrollToBottom() {
    if (!chatMessages) return;
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Evento: Botón Nuevo Chat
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

// Evento: Enviar mensaje
function initSendButton() {
    if (!btnSend) return;
    btnSend.addEventListener('click', sendMessage);
}

// Evento: Enter para enviar mensaje
function initMessageInput() {
    if (!messageInput) return;
    
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
}

// Inicializar aplicación
document.addEventListener('DOMContentLoaded', () => {
    // 1. Aplicar configuración de imágenes
    applyContactImages();
    
    // 2. Inicializar elementos del DOM
    initDOMElements();
    
    // 3. Inicializar logo según configuración
    initLogo();
    
    // 4. Inicializar avatar del usuario según configuración
    initUserAvatar();
    
    // 5. Renderizar contactos
    renderContacts();
    
    // 6. Inicializar eventos
    initNewChatButton();
    initSendButton();
    initMessageInput();
    
    // 7. Abrir primer chat automáticamente (opcional)
    // openChat(1);
});