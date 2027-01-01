// script helped by the internet!!

const chatForm = document.getElementById('chatForm');
    const messageInput = document.getElementById('messageInput');
    const chatMessages = document.getElementById('chatMessages');
    const typingIndicator = document.getElementById('typingIndicator');

    const fakeReplies = [
     "Failed to query OpenAI"
    ];

   const botAvatarUrl = 'oracle.webp';

function appendMessage(text, type) {
  const msgDiv = document.createElement('div');
  msgDiv.classList.add('message', type);
  msgDiv.textContent = text;

  if (type === 'received') {
    const row = document.createElement('div');
    row.classList.add('message-row');

    const img = document.createElement('img');
    img.src = botAvatarUrl;
    img.alt = 'Avatar';
    img.classList.add('pfp');

    row.appendChild(img);
    row.appendChild(msgDiv);
    chatMessages.appendChild(row);
  } else {
    chatMessages.appendChild(msgDiv);
  }

  chatMessages.scrollTop = chatMessages.scrollHeight;
}


    function simulateFakeReply() {
      setTimeout(() => {
        typingIndicator.style.display = 'block';
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 600);

      setTimeout(() => {
        typingIndicator.style.display = 'none';
        const randomReply = fakeReplies[Math.floor(Math.random() * fakeReplies.length)];
        appendMessage(randomReply, 'received');
      }, 2200);
    }

    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = messageInput.value.trim();
      if (!text) return;

      appendMessage(text, 'sent');
      messageInput.value = '';
      simulateFakeReply();
    });