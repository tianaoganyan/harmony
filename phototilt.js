// 3D Tilt Effect for Harmony Home
// Makes photos tilt in 3D based on mouse position

document.addEventListener('DOMContentLoaded', function() {
  
  // Get all three photos
  const photos = document.querySelectorAll('.photo-one, .photo-two, .photo-three');
  
  photos.forEach(photo => {
    
    // Mouse move event - creates the tilt effect
    photo.addEventListener('mousemove', function(e) {
      // Get the position of the mouse relative to the image
      const rect = photo.getBoundingClientRect();
      const x = e.clientX - rect.left; // Mouse X position within the image
      const y = e.clientY - rect.top;  // Mouse Y position within the image
      
      // Calculate the center of the image
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Calculate rotation angles based on mouse position
      // The further from center, the more tilt
      const rotateX = ((y - centerY) / centerY) * -90; // Max 10 degrees tilt
      const rotateY = ((x - centerX) / centerX) * 90;  // Max 10 degrees tilt
      
      // Apply the 3D transform
      photo.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
      
      // Add a subtle glow effect
      photo.style.boxShadow = `
        0 10px 24px rgba(0, 0, 0, 0.45),
        0 0 30px rgba(76, 58, 16, 0.4)
      `;
    });
    
    // Mouse leave event - reset the image
    photo.addEventListener('mouseleave', function() {
      // Smoothly return to original position
      photo.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
      photo.style.boxShadow = '0 10px 24px rgba(0, 0, 0, 0.45)';
    });
    
    // Mouse enter event - slight zoom
    photo.addEventListener('mouseenter', function() {
      photo.style.cursor = 'pointer';
    });
    
  });
  
});