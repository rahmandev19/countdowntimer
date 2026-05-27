const result = document.getElementById('result'); 

setInterval(() => {
    const diff = new Date('2026-06-12T00:00:00').getTime() - Date.now();
    
    if (diff <= 0) {
        result.textContent = "The Olympics have started!";
        return; 
    }

    const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    result.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
}, 1000);