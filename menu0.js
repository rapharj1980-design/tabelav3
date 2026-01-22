// Aguarda o carregamento do DOM
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Scroll Suave para links internos
    const menuLinks = document.querySelectorAll('nav a[href^="#"], a.link[href^="#"]');
    
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 20,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Efeito de destaque ao passar o mouse nas seções
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.addEventListener('mouseenter', () => {
            section.style.borderColor = '#007AFF';
        });
        section.addEventListener('mouseleave', () => {
            section.style.borderColor = '#e5e5e5';
        });
    });

    // 3. Log de boas-vindas no console (opcional)
    console.log("Mcell - Sistema de Catálogo Carregado com Sucesso!");
});
