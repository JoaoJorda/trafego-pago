document.addEventListener('DOMContentLoaded', () => {
    
    // Verifica se estamos na página de listagem (blog.html)
    const blogGrid = document.getElementById('blog-grid');
    if (blogGrid) {
        carregarListaPosts();
    }

    // Verifica se estamos na página de artigo único (artigo.html)
    const postTitleElement = document.getElementById('post-title');
    if (postTitleElement) {
        carregarArtigoUnico();
    }
});

// Função para listar os posts no blog.html
async function carregarListaPosts() {
    try {
        // Tenta buscar o arquivo JSON
        const response = await fetch('posts.json');
        
        if (!response.ok) throw new Error("Não foi possível carregar os posts");

        const posts = await response.json();
        const container = document.getElementById('blog-grid');
        
        container.innerHTML = ''; // Limpa o loading

        // Cria o card para cada post
        posts.forEach(post => {
            const html = `
                <a href="artigo.html?id=${post.id}" class="group flex flex-col bg-white rounded-3xl overflow-hidden border border-neutral-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full">
                    <div class="h-56 overflow-hidden relative">
                        <img src="${post.imagem}" alt="${post.titulo}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                        <div class="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wide shadow-sm">
                            ${post.categoria}
                        </div>
                    </div>
                    <div class="p-8 flex flex-col flex-grow">
                        <h3 class="text-xl font-bold text-neutral-900 mb-3 group-hover:text-primary transition-colors leading-tight">
                            ${post.titulo}
                        </h3>
                        <p class="text-sm text-neutral-500 mb-6 line-clamp-3 flex-grow leading-relaxed">
                            ${post.resumo}
                        </p>
                        <div class="pt-6 border-t border-gray-50 mt-auto">
                            <span class="inline-flex items-center text-sm font-bold text-primary group-hover:gap-2 transition-all">
                                Ler estudo de caso 
                                <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                            </span>
                        </div>
                    </div>
                </a>
            `;
            container.innerHTML += html;
        });

    } catch (error) {
        console.error('Erro:', error);
        document.getElementById('blog-grid').innerHTML = `
            <div class="col-span-full text-center text-red-500 py-10">
                <p>Erro ao carregar os posts. (Se você estiver rodando localmente, use um Live Server)</p>
            </div>`;
    }
}

// Função para mostrar um post específico no artigo.html
async function carregarArtigoUnico() {
    // Pega o ID da URL (ex: artigo.html?id=1)
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));

    if (!id) return; // Se não tiver ID, não faz nada

    try {
        const response = await fetch('posts.json');
        const posts = await response.json();
        
        // Encontra o post com o ID correto
        const post = posts.find(p => p.id === id);

        if (post) {
            // Atualiza o título da aba do navegador
            document.title = `${post.titulo} | Plas Digital`;

            // Preenche os elementos HTML
            document.getElementById('post-category').textContent = post.categoria;
            document.getElementById('post-title').textContent = post.titulo;
            document.getElementById('post-image').src = post.imagem;
            
            // Injeta o conteúdo HTML (seguro para admin próprio)
            document.getElementById('post-content').innerHTML = post.conteudo;
        } else {
            document.getElementById('post-title').textContent = "Artigo não encontrado";
        }
    } catch (error) {
        console.error('Erro:', error);
    }
}