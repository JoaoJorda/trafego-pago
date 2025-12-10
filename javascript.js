document.addEventListener('DOMContentLoaded', () => {
    loadBlogPosts();
});

async function loadBlogPosts() {
    const grid = document.getElementById('blog-grid');
    if (!grid) return;

    try {
        const response = await fetch('posts.json');
        if (!response.ok) throw new Error('Falha ao carregar posts');
        
        const originalPosts = await response.json();
        
        // Multiplicar posts para preencher 12 slots, conforme solicitado
        let displayPosts = [];
        while (displayPosts.length < 12) {
            displayPosts = displayPosts.concat(originalPosts);
        }
        displayPosts = displayPosts.slice(0, 12); // Garantir exatamente 12

        grid.innerHTML = displayPosts.map((post, index) => createBlogCard(post, index)).join('');
        
    } catch (error) {
        console.error('Erro:', error);
        grid.innerHTML = '<p style="color: #fff; text-align: center; grid-column: 1/-1;">Erro ao carregar o blog. Tente novamente mais tarde.</p>';
    }
}

function createBlogCard(post, index) {
    // Adiciona um pequeno delay na animação baseado no índice
    const delay = index * 0.1;
    
    return `
        <article class="blog-card" style="animation: fadeIn 0.5s ease-out ${delay}s backwards;">
            <div class="blog-image-container">
                <img src="${post.imagem}" alt="${post.titulo}" class="blog-image" loading="lazy">
            </div>
            <div class="blog-content">
                <span class="blog-tag">${post.categoria}</span>
                <h3 class="blog-title">${post.titulo}</h3>
                <p class="blog-excerpt">${post.resumo}</p>
                <a href="#" class="blog-link">
                    Ler artigo completo
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </a>
            </div>
        </article>
    `;
}

// Animação CSS para os cards (injetada dinamicamente se não existir)
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);