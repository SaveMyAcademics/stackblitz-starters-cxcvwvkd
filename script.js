document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.querySelector('.theme-toggle');
  const chatToggle = document.querySelector('.chat-toggle');
  const chatSidebar = document.getElementById('chat-sidebar');
  const closeChatButton = document.querySelector('.close-chat');
  const sendChatMessageButton = document.getElementById('send-chat-message');
  const chatMessageInput = document.getElementById('chat-message-input');
  const chatMessagesContainer = document.getElementById('chat-messages');
  const streakCountElement = document.getElementById('streak-count');
  const ctaButton = document.querySelector('.cta-button');

  // --- Theme Toggle ---
  // Check for saved theme preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark-mode') {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode'); // Ensure light mode is default if no preference or 'light-mode'
  }

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
      localStorage.setItem('theme', 'dark-mode');
    } else {
      localStorage.setItem('theme', 'light-mode');
    }
    // Update theme toggle icon
    updateThemeToggleIcon();
  });

  function updateThemeToggleIcon() {
    if (document.body.classList.contains('dark-mode')) {
      themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
      themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
  }
  // Set initial icon
  updateThemeToggleIcon();


  // --- Chat Sidebar Toggle ---
  chatToggle.addEventListener('click', (event) => {
    event.stopPropagation(); // Prevent click from bubbling to document and closing immediately
    chatSidebar.classList.toggle('open');
  });

  closeChatButton.addEventListener('click', () => {
    chatSidebar.classList.remove('open');
  });

  // Close chat sidebar if clicking outside of chat and toggle button
  document.addEventListener('click', (event) => {
    if (chatSidebar.classList.contains('open') &&
        !chatSidebar.contains(event.target) &&
        !chatToggle.contains(event.target)) {
      chatSidebar.classList.remove('open');
    }
  });


  // --- Streak Counter (client-side simulation) ---
  let streak = parseInt(localStorage.getItem('studyStreak')) || 0;
  streakCountElement.textContent = streak;

  const lastStudyDate = localStorage.getItem('lastStudyDate');
  const today = new Date().toDateString();

  if (lastStudyDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayString = yesterday.toDateString();

    if (lastStudyDate === yesterdayString) {
      streak++;
    } else {
      streak = 1; // Reset or start new streak if not consecutive
    }
    localStorage.setItem('studyStreak', streak);
    localStorage.setItem('lastStudyDate', today);
    streakCountElement.textContent = streak;
  }


  // --- Global Chat Functionality (Client-side simulation) ---
  sendChatMessageButton.addEventListener('click', () => {
    sendMessage();
  });

  chatMessageInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
      sendMessage();
    }
  });

  function sendMessage() {
    const messageText = chatMessageInput.value.trim();
    if (messageText) {
      // For a real app, you'd send this to a server
      appendMessage('You', messageText, 'sent');
      chatMessageInput.value = '';

      // Simulate a response
      setTimeout(() => {
        appendMessage('StudyBuddy', `"${messageText}" - That's a great point! Keep the discussion going!`, 'received');
      }, 1500);
    }
  }

  function appendMessage(username, text, type) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', type);
    // Sanitize message text to prevent XSS if this was a real chat
    messageDiv.innerHTML = `<span class="username">${username}:</span> ${escapeHTML(text)}`;
    chatMessagesContainer.appendChild(messageDiv);
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
  }

  function escapeHTML(str) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  // Initial greeting in chat (only if it's empty)
  if (chatMessagesContainer.children.length <= 1) { // Check if only the initial bot message is there
     // Only add if not already present to prevent duplicates on refresh
     if (!chatMessagesContainer.querySelector('.message.received .username').textContent.includes('StudyBot')) {
        appendMessage('StudyBot', 'Hello! Welcome to the global study chat. Feel free to ask questions or share insights!', 'received');
     }
  }


  // --- CTA button scroll ---
  if (ctaButton) {
    ctaButton.addEventListener('click', (e) => {
      e.preventDefault();
      const cardsGrid = document.querySelector('.cards-grid');
      if (cardsGrid) {
        cardsGrid.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  }
});
```
