// Define the User, Chat, and Call classes first
class User {
    constructor(id, name, description) {
        this.id = id;
        this.name = name;
        this.description = description;
    }
}

class Chat {
    send(from, to, msg) {
        console.log(`${from.name} => ${to.name} : ${msg}`);
    }

    sendGroup(from, groupName, msg) {
        console.log(`${from.name} => ${groupName} : ${msg}`);
    }
    
    deleteFromMe(from) {
        console.log(`Message deleted for me (${from.name})`);
    }

    deleteFromEveryone(from) {
        console.log(`Message deleted for everyone by ${from.name}`);
    }
}

class Call {
    voice(from, to) {
        console.log(`${from.name} voice calling ${to.name}`);
    }

    video(from, to) {
        console.log(`${from.name} video calling ${to.name}`);
    }
    
    grpvoice(from, groupName) {
        console.log(`${from.name} Group voice calling ${groupName}`);
    }
    
    grpvideo(from, groupName) {
        console.log(`${from.name} Group video calling ${groupName}`);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const registrationModal = document.getElementById('registrationModal');
    const consoleContainer = document.querySelector('.console-container');
    const registerBtn = document.getElementById('registerBtn');
    const userNameInput = document.getElementById('userName');
    const userDescInput = document.getElementById('userDesc');
    const currentUserDisplay = document.getElementById('currentUser');
    
    // Tab elements
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const helpTabBtns = document.querySelectorAll('.help-tab-btn');
    const helpPanes = document.querySelectorAll('.help-pane');
    
    // Chat elements
    const chatInput = document.getElementById('chatInput');
    const chatOutput = document.getElementById('chatOutput');
    const sendBtn = document.getElementById('sendBtn');
    
    // Call elements
    const callInput = document.getElementById('callInput');
    const callOutput = document.getElementById('callOutput');
    const callBtn = document.getElementById('callBtn');
    
    // User and group data
    let currentUser = null;
    let userIdCounter = 1;
    const users = {}; // Will store all registered users
    const groups = {
        'Buddies': [],
        'Work': []
    };

    // Initialize chat and call instances
    const chat = new Chat();
    const call = new Call();

    // Show registration modal by default
    registrationModal.style.display = 'flex';
    consoleContainer.style.display = 'none';

    // Event Listeners
    registerBtn.addEventListener('click', registerUser);
    sendBtn.addEventListener('click', handleChatCommand);
    callBtn.addEventListener('click', handleCallCommand);
    
    // Handle Enter key in input fields
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleChatCommand();
    });
    
    callInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleCallCommand();
    });
    
    // Tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            switchTab(tabId);
        });
    });
    
    // Help tab switching
    helpTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const helpId = btn.getAttribute('data-help');
            switchHelpTab(helpId);
        });
    });

    // Functions
    function registerUser() {
        const name = userNameInput.value.trim();
        const description = userDescInput.value.trim();
        
        if (!name || !description) {
            alert('Please fill in all fields');
            return;
        }
        
        const userId = userIdCounter++;
        currentUser = new User(userId, name, description);
        users[userId] = { id: userId, name, description };
        
        // Add user to groups (for demo purposes)
        if (userId % 2 === 0) {
            groups.Work.push(userId);
        } else {
            groups.Buddies.push(userId);
        }
        
        // Update UI
        currentUserDisplay.textContent = `${name} (${description})`;
        registrationModal.style.display = 'none';
        consoleContainer.style.display = 'flex';
        
        // Update user and group lists
        updateUserAndGroupLists();
        
        // Show welcome message
        printToConsole(chatOutput, `Welcome to WhatsApp Console, ${name}!`, 'system');
        printToConsole(chatOutput, 'Type a message or check the help section below.', 'system');
    }
    
    function handleChatCommand() {
        const command = chatInput.value.trim();
        if (!command) return;
        
        // Add command to chat
        printToConsole(chatOutput, `> ${command}`, 'command');
        
        // Parse command
        const parts = command.split(' ');
        const cmd = parts[0].toLowerCase();
        const args = parts.slice(1);
        
        try {
            switch(cmd) {
                case 'send':
                    if (args.length < 2) throw new Error('Usage: send [to] [message]');
                    handleSend(currentUser.id, args[0], args.slice(1).join(' '));
                    break;
                case 'group':
                    if (args.length < 2) throw new Error('Usage: group [group] [message]');
                    handleGroup(currentUser.id, args[0], args.slice(1).join(' '));
                    break;
                case 'delete':
                    if (args.length < 1) throw new Error('Usage: delete [me|all]');
                    handleDelete(currentUser.id, args[0]);
                    break;
                case 'clear':
                    chatOutput.innerHTML = '';
                    break;
                case 'help':
                    showChatHelp();
                    break;
                default:
                    // If no command is recognized, treat it as a direct message to user 1 (for demo)
                    if (currentUser.id !== 1) {
                        handleSend(currentUser.id, '1', command);
                    } else {
                        handleSend(currentUser.id, '2', command);
                    }
            }
        } catch (error) {
            printToConsole(chatOutput, `Error: ${error.message}`, 'error');
        }
        
        // Clear input
        chatInput.value = '';
    }
    
    function handleCallCommand() {
        const command = callInput.value.trim();
        if (!command) return;
        
        // Add command to call log
        printToConsole(callOutput, `> ${command}`, 'command');
        
        // Parse command
        const parts = command.split(' ');
        const cmd = parts[0].toLowerCase();
        const args = parts.slice(1);
        
        try {
            switch(cmd) {
                case 'voice':
                    if (args.length < 1) throw new Error('Usage: voice [to]');
                    handleVoiceCall(currentUser.id, args[0]);
                    break;
                case 'video':
                    if (args.length < 1) throw new Error('Usage: video [to]');
                    handleVideoCall(currentUser.id, args[0]);
                    break;
                case 'gvoice':
                    if (args.length < 1) throw new Error('Usage: gvoice [group]');
                    handleGroupVoiceCall(currentUser.id, args[0]);
                    break;
                case 'gvideo':
                    if (args.length < 1) throw new Error('Usage: gvideo [group]');
                    handleGroupVideoCall(currentUser.id, args[0]);
                    break;
                case 'clear':
                    callOutput.innerHTML = '';
                    break;
                case 'help':
                    showCallHelp();
                    break;
                default:
                    throw new Error(`Unknown command: ${cmd}. Type 'help' for available commands.`);
            }
        } catch (error) {
            printToConsole(callOutput, `Error: ${error.message}`, 'error');
        }
        
        // Clear input
        callInput.value = '';
    }
    
    function handleSend(fromId, toId, message) {
        const from = users[fromId];
        const to = users[toId];
        
        if (!from) throw new Error('You are not registered');
        if (!to) throw new Error(`User not found: ${toId}`);
        
        chat.send(new User(from.id, from.name, from.description), 
                 new User(to.id, to.name, to.description), 
                 message);
        
        printToConsole(chatOutput, `You → ${to.name}: ${message}`, 'sent');
    }

    function handleGroup(fromId, groupName, message) {
        const from = users[fromId];
        const groupMembers = groups[groupName];
        
        if (!from) throw new Error('You are not registered');
        if (!groupMembers) throw new Error(`Group not found: ${groupName}`);
        
        chat.sendGroup(new User(from.id, from.name, from.description), 
                      groupName, 
                      message);
        
        printToConsole(chatOutput, `You → ${groupName}: ${message}`, 'sent');
    }

    function handleVoiceCall(fromId, toId) {
        const from = users[fromId];
        const to = users[toId];
        
        if (!from) throw new Error('You are not registered');
        if (!to) throw new Error(`User not found: ${toId}`);
        
        call.voice(new User(from.id, from.name, from.description), 
                  new User(to.id, to.name, to.description));
        
        printToConsole(callOutput, `📞 Calling ${to.name}...`, 'system');
    }

    function handleVideoCall(fromId, toId) {
        const from = users[fromId];
        const to = users[toId];
        
        if (!from) throw new Error('You are not registered');
        if (!to) throw new Error(`User not found: ${toId}`);
        
        call.video(new User(from.id, from.name, from.description), 
                  new User(to.id, to.name, to.description));
        
        printToConsole(callOutput, `📹 Video calling ${to.name}...`, 'system');
    }

    function handleGroupVoiceCall(fromId, groupName) {
        const from = users[fromId];
        const groupMembers = groups[groupName];
        
        if (!from) throw new Error('You are not registered');
        if (!groupMembers) throw new Error(`Group not found: ${groupName}`);
        
        call.grpvoice(new User(from.id, from.name, from.description), groupName);
        
        printToConsole(callOutput, `📞 Starting group voice call in ${groupName}...`, 'system');
    }

    function handleGroupVideoCall(fromId, groupName) {
        const from = users[fromId];
        const groupMembers = groups[groupName];
        
        if (!from) throw new Error('You are not registered');
        if (!groupMembers) throw new Error(`Group not found: ${groupName}`);
        
        call.grpvideo(new User(from.id, from.name, from.description), groupName);
        
        printToConsole(callOutput, `📹 Starting group video call in ${groupName}...`, 'system');
    }

    function handleDelete(fromId, type) {
        const from = users[fromId];
        if (!from) throw new Error('You are not registered');
        
        if (type === 'me') {
            chat.deleteFromMe(new User(from.id, from.name, from.description));
            printToConsole(chatOutput, `🗑️ You deleted messages for yourself`, 'system');
        } else if (type === 'all') {
            chat.deleteFromEveryone(new User(from.id, from.name, from.description));
            printToConsole(chatOutput, `🗑️ You deleted messages for everyone`, 'system');
        } else {
            throw new Error('Invalid delete type. Use "me" or "all"');
        }
    }

    function switchTab(tabId) {
        // Update active tab button
        tabBtns.forEach(btn => {
            if (btn.getAttribute('data-tab') === tabId) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        // Show active tab content
        tabContents.forEach(content => {
            if (content.id === `${tabId}Tab`) {
                content.classList.add('active');
            } else {
                content.classList.remove('active');
            }
        });
        
        // Focus the appropriate input
        if (tabId === 'chat') {
            chatInput.focus();
        } else {
            callInput.focus();
        }
    }
    
    function switchHelpTab(helpId) {
        // Update active help tab button
        helpTabBtns.forEach(btn => {
            if (btn.getAttribute('data-help') === helpId) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        // Show active help pane
        helpPanes.forEach(pane => {
            if (pane.id === `${helpId}Help`) {
                pane.classList.add('active');
            } else {
                pane.classList.remove('active');
            }
        });
    }
    
    function updateUserAndGroupLists() {
        const userList = document.getElementById('userList');
        const groupList = document.getElementById('groupList');
        
        // Update user list
        userList.innerHTML = '';
        Object.values(users).forEach(user => {
            if (user.id !== currentUser.id) {
                const userTag = document.createElement('span');
                userTag.className = 'user-tag';
                userTag.textContent = `${user.name} (${user.id})`;
                userList.appendChild(userTag);
            }
        });
        
        // Update group list
        groupList.innerHTML = '';
        Object.entries(groups).forEach(([groupName, members]) => {
            const groupTag = document.createElement('span');
            groupTag.className = 'group-tag';
            groupTag.textContent = groupName;
            groupList.appendChild(groupTag);
        });
    }
    
    function showChatHelp() {
        printToConsole(chatOutput, '\nChat Commands:', 'system');
        printToConsole(chatOutput, '  send [to] [message]    - Send a message to a user', 'system');
        printToConsole(chatOutput, '  group [group] [message] - Send a message to a group', 'system');
        printToConsole(chatOutput, '  delete [me|all]        - Delete your messages', 'system');
        printToConsole(chatOutput, '  clear                  - Clear the chat', 'system');
        printToConsole(chatOutput, '  help                   - Show this help message', 'system');
    }
    
    function showCallHelp() {
        printToConsole(callOutput, '\nCall Commands:', 'system');
        printToConsole(callOutput, '  voice [to]     - Make a voice call', 'system');
        printToConsole(callOutput, '  video [to]     - Make a video call', 'system');
        printToConsole(callOutput, '  gvoice [group] - Start group voice call', 'system');
        printToConsole(callOutput, '  gvideo [group] - Start group video call', 'system');
        printToConsole(callOutput, '  clear          - Clear the call log', 'system');
        printToConsole(callOutput, '  help           - Show this help message', 'system');
    }

    function printToConsole(outputElement, message, type = 'system') {
        const messageElement = document.createElement('div');
        messageElement.className = `message ${type}`;
        messageElement.textContent = message;
        outputElement.appendChild(messageElement);
        outputElement.scrollTop = outputElement.scrollHeight;
    }

    // Classes are now defined at the top of the file
});
