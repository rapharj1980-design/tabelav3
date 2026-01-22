// Aguarda o carregamento do DOM
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Scroll Suave para links internos
    const menuLinks = document.querySelectorAll('nav a[href^="#"], a.link[href^="#"]');
    
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            // Remove o '#' para usar como seletor
            const targetElement = document.querySelector(targetId); 
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 20, // Offset para não cobrir com o menu fixo (caso adicione)
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Efeito de destaque ao passar o mouse nas seções
    // Adiciona feedback visual que a seção é um "card clicável"
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.addEventListener('mouseenter', () => {
            // Destaca a borda quando interage
            section.style.borderColor = '#007AFF'; 
        });
        section.addEventListener('mouseleave', () => {
            // Retorna ao normal
            section.style.borderColor = '#333'; 
        });
    });

    // 3. Log de boas-vindas no console (opcional, para desenvolvedor)
    console.log("Mcell - Sistema de Catálogo Carregado com Sucesso!");
});
