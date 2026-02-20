const birdLogoUrl = chrome.runtime.getURL("logo.png");

function replaceLogo() {
    const xLogoSvg = document.querySelector('h1 a svg');
    
    if (xLogoSvg) {
        xLogoSvg.style.display = 'none';
        
        const linkContainer = xLogoSvg.parentElement;
        if (!linkContainer.querySelector('.old-twitter-bird')) {
            const birdImg = document.createElement('img');
            birdImg.src = birdLogoUrl;
            birdImg.className = 'old-twitter-bird';
            
            birdImg.style.objectFit = 'contain';
            birdImg.style.width = '30px'; 
            birdImg.style.height = '30px';
            birdImg.style.display = 'block';
            
            linkContainer.appendChild(birdImg);
        }
    }
}

function replaceFavicon() {
    let favicons = document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"]');
    
    if (favicons.length > 0) {
        favicons.forEach(favicon => {
            if (favicon.href !== birdLogoUrl) {
                favicon.href = birdLogoUrl;
            }
        });
    }
}

// --- NUEVA FUNCIÓN PARA CAMBIAR EL TÍTULO ---
function replaceTitle() {
    // Si el título contiene " / X", lo cambiamos
    if (document.title.includes(' / X')) {
        document.title = document.title.replace(' / X', ' / Twitter');
    } 
    // Por si acaso la página carga solo como "X" en algún momento
    else if (document.title === 'X') {
        document.title = 'Twitter';
    }
}

// Ejecutamos las tres funciones una vez al cargar la página
replaceLogo();
replaceFavicon();
replaceTitle(); 

// El observador ahora también vigila y corrige el título constantemente
const observer = new MutationObserver(() => {
    replaceLogo();
    replaceFavicon();
    replaceTitle();
});

observer.observe(document.documentElement, { childList: true, subtree: true });