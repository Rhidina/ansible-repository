// Select HTML elements
const button = document.getElementById('action-btn');
const message = document.getElementById('message');

// Add a click event listener
button.addEventListener('click', () => {
  message.textContent = 'JavaScript is connected and working!';
});
