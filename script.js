document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const openModalBtn = document.querySelector('.btn-open');
    const closeModalBtn = document.querySelector('.btn-close');
    const modalOverlay = document.querySelector('.modal-overlay');
    const modal = document.querySelector('.modal');
    
    // Abrir modal
    openModalBtn.addEventListener('click', function() {
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Evitar scroll cuando el modal está abierto
    });
    
    // Cerrar modal con el botón X
    closeModalBtn.addEventListener('click', function() {
        closeModal();
    });
    
    // Cerrar modal al hacer clic fuera del contenido
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });
    
    // Cerrar modal con la tecla Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });
    
    // Función para cerrar el modal
    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restaurar scroll
        
        // Añadir una pequeña animación de salida
        modal.style.animation = 'none';
        setTimeout(() => {
            modal.style.animation = '';
        }, 10);
    }
    
    // Botones dentro del modal
    const modalPrimaryBtn = document.querySelector('.btn-primary');
    const modalSecondaryBtn = document.querySelector('.btn-secondary');
    
    // Acciones para los botones del modal
    modalPrimaryBtn.addEventListener('click', function() {
        alert('¡Gracias por aceptar! El modal se cerrará ahora.');
        closeModal();
    });
    
    modalSecondaryBtn.addEventListener('click', function() {
        alert('Esta es una demostración de un modal interactivo. Puedes personalizarlo según tus necesidades.');
    });
    
    // Efecto adicional: animación al pasar el mouse sobre los elementos del modal
    const modalFeatures = document.querySelectorAll('.feature');
    
    modalFeatures.forEach(feature => {
        feature.addEventListener('mouseenter', function() {
            const icon = this.querySelector('i');
            icon.style.transform = 'scale(1.2)';
            icon.style.transition = 'transform 0.3s ease';
        });
        
        feature.addEventListener('mouseleave', function() {
            const icon = this.querySelector('i');
            icon.style.transform = 'scale(1)';
        });
    });
    
    // Efecto de sonido (opcional) al abrir/cerrar el modal
    const playSound = (type) => {
        // Crear contexto de audio
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        if (type === 'open') {
            // Sonido de apertura (tono ascendente)
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.3);
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
        } else if (type === 'close') {
            // Sonido de cierre (tono descendente)
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.3);
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
        }
    };
    
    // Añadir sonidos a los eventos (opcional, comentado por defecto)
    // openModalBtn.addEventListener('click', () => playSound('open'));
    // closeModalBtn.addEventListener('click', () => playSound('close'));
});