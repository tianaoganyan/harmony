// Typewriter Effect for Harmony Home
// Animates the hero tagline with a typing effect

document.addEventListener('DOMContentLoaded', function() {
  const taglineSpans = document.querySelectorAll('.tagline span');
  
  // Hide all spans initially
  taglineSpans.forEach(span => {
    span.style.opacity = '0';
  });
  
  // Typewriter settings
  const typingSpeed = 100; // milliseconds per character
  const wordPause = 400; // pause between words
  
  function typeWriter(element, text, delay) {
    return new Promise((resolve) => {
      element.style.opacity = '1';
      element.textContent = '';
      element.classList.add('typing');
      
      let charIndex = 0;
      
      const typeInterval = setInterval(() => {
        if (charIndex < text.length) {
          element.textContent += text.charAt(charIndex);
          charIndex++;
        } else {
          clearInterval(typeInterval);
          element.classList.remove('typing');
          setTimeout(resolve, wordPause);
        }
      }, typingSpeed);
    });
  }
  
  // Start the typewriter effect sequence
  async function startTyping() {
    const words = ['Find', 'your', 'harmony.'];
    
    for (let i = 0; i < taglineSpans.length; i++) {
      await typeWriter(taglineSpans[i], words[i], wordPause);
    }
  }
  
  // Start after a brief delay
  setTimeout(startTyping, 500);
});