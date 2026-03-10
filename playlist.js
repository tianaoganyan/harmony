// Random Playlist Generator for Harmony Vibe Page
// Displays a random playlist name when button is clicked

document.addEventListener('DOMContentLoaded', function() {
  
  // playlist names
  const playlists = [
    'rock on',
    'turn back time',
    'a little lazy',
    'shower concert',
    'gym motivation',
    'procrastination station',
    'midnight thoughts',
    'road trip tunes',
    'coffee shop feels',
    'don\'t talk to me',
    'feeling myself',
    'chaotic energy',
    'soft and sad',
    'hype me up',
    'study mode',
    'existential crisis',
    'dance party',
    'nostalgia hits',
    'guilty pleasures',
    'pretending to work',
    'big mood',
    'six strings',
    'keys',
    'emotionally unavailable',
    'unhinged'
  ];
  
  // Get elements
  const generateBtn = document.getElementById('generateBtn');
  const playlistDisplay = document.getElementById('playlistDisplay');
  const playlistNameElement = playlistDisplay.querySelector('.playlist-name');
  
  // Click event for the button
  generateBtn.addEventListener('click', function() {
    // Get a random playlist name
    const randomIndex = Math.floor(Math.random() * playlists.length);
    const randomPlaylist = playlists[randomIndex];
    
    // Add animation - fade out
    playlistDisplay.style.opacity = '0';
    playlistDisplay.style.transform = 'scale(0.95)';
    
    // Wait for fade out, then change text and fade back in
    setTimeout(() => {
      playlistNameElement.textContent = randomPlaylist;
      playlistDisplay.style.opacity = '1';
      playlistDisplay.style.transform = 'scale(1)';
    }, 200);
    
    // Button click animation
    generateBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
      generateBtn.style.transform = 'scale(1)';
    }, 100);
  });
  
});