
// =========================================================================
// DADOS Duros (Hardcoded) para garantir funcionamento offline/local
// =========================================================================

const allLessons = [
    {
        "id": 1,
        "titulo": "Módulo 1: O Terreno (Intro)",
        "conteudo": "<h4>Fundamentos e Configuração</h4><p>Bem-vindo ao primeiro passo da sua jornada no Tráfego Pago. Antes de tentarmos vender qualquer coisa, precisamos preparar o terreno. A maioria das pessoas falha no Meta Ads não porque não sabe \"vender\", mas porque constrói sua casa em um terreno instável, sem as ferramentas corretas.</p><p>Neste módulo, vamos configurar a base profissional do seu negócio digital.</p>"
    },
    {
        "id": 2,
        "titulo": "Aula 01: A Lógica do Tráfego Pago",
        "conteudo": "<h4>1. O que é Tráfego Pago?</h4><p>Imagine que você tem uma loja incrível em uma rua sem saída, onde ninguém passa. O seu produto é ótimo, mas ninguém vê. O Tráfego é o fluxo de pessoas.</p><p><strong>Tráfego Orgânico:</strong> É como construir uma reputação boca a boca. É gratuito, mas demora. Exige tempo, constância e paciência.</p><p><strong>Tráfego Pago:</strong> É como alugar um outdoor na avenida mais movimentada da cidade ou pagar um panfleteiro para entregar seu convite na mão da pessoa certa. É acelerar o tempo com dinheiro. Você compra a atenção das pessoas.</p><hr><h4>2. A Batalha dos Gigantes: Meta Ads vs. Google Ads</h4><p>Uma dúvida comum é: \"Onde devo anunciar?\". Para responder, você precisa entender o comportamento do usuário.</p><h5>Google Ads = Intenção de Compra</h5><p>O Google é como as Páginas Amarelas (ou uma lista telefônica antiga). A pessoa entra lá porque já sabe o que quer. Ela digita: \"Comprar Tênis Nike 42\".</p><p><strong>Vantagem:</strong> O cliente já está com o cartão na mão.</p><p><strong>Desvantagem:</strong> É caro e a concorrência é alta, pois todo mundo quer esse cliente pronto.</p><h5>Meta Ads (Facebook e Instagram) = Geração de Atenção e Desejo</h5><p>O Meta é como um Shopping Center ou um Barzinho. Ninguém entra no Instagram \"querendo comprar uma furadeira\". As pessoas estão lá para ver fotos de amigos, memes e notícias. O seu anúncio precisa ser o \"interrompedor\". Você deve aparecer na frente da pessoa e criar o desejo que ela não sabia que tinha.</p><p><strong>Vantagem:</strong> Você cria a necessidade e escala muito mais (pois o volume de pessoas navegando é gigante).</p><p><strong>Poder:</strong> O Meta sabe quem você é, o que você curte, sua idade e seu comportamento. Isso permite uma segmentação assustadora de tão precisa.</p><p><strong>Resumo:</strong> O Google captura quem já quer comprar. O Meta convence quem ainda não sabe que quer. O ideal? Usar os dois.</p><hr><h4>3. O Grande Erro: Botão \"Turbinar\" vs. Gerenciador de Anúncios</h4><p>Aqui separamos os amadores dos profissionais.</p><h5>O Botão \"Turbinar\" (ou Promover)</h5><p>Aquele botão azul abaixo da sua postagem no Instagram.</p><p><strong>O que ele faz:</strong> O Facebook pega seu post e mostra para pessoas propensas a curtir e comentar.</p><p><strong>O problema:</strong> Curtida não paga boleto. Ele é limitado, não tem pixel avançado, não faz remarketing inteligente e custa caro pelo pouco resultado que entrega. Use apenas se quiser \"inflar o ego\" com likes.</p><h5>O Gerenciador de Anúncios (Ads Manager)</h5><p>É a cabine de comando do avião. Uma ferramenta acessada pelo computador (business.facebook.com).</p><p><strong>O que ele faz:</strong> Permite criar funis de vendas, rastrear quem colocou o produto no carrinho, fazer testes A/B, usar a API de conversões e otimizar para LUCRO, não para curtidas.</p><p><strong>Regra:</strong> Neste curso, nunca usaremos o botão Turbinar. Faremos tudo pelo Gerenciador.</p>"
    },
    {
        "id": 3,
        "titulo": "Aula 02: O Ecossistema Business Manager",
        "conteudo": "<p>Para anunciar profissionalmente, você precisa entender a hierarquia da ferramenta. Imagine que é uma estrutura empresarial:</p><h4>1. A Estrutura (A \"Boneca Russa\" do Facebook)</h4><ul><li><strong>Perfil Pessoal (Você):</strong> É o seu Facebook pessoal (CPF). Você precisa dele para fazer login, mas jamais deve anunciar diretamente por ele. Se ele for bloqueado, você perde tudo.</li><li><strong>Business Manager (BM) - A Empresa:</strong> É o CNPJ digital. É uma \"pasta\" que guarda todos os seus ativos. Você cria a BM vinculada ao seu perfil. Se uma conta de anúncios for bloqueada, a BM (a empresa) continua existindo e pode criar outras.</li><li><strong>Conta de Anúncios - A Carteira:</strong> É onde você cadastra o cartão de crédito e onde ficam as campanhas. É daqui que sai o dinheiro.</li><li><strong>Ativos (Páginas e Perfis) - A Vitrine:</strong> São a Fanpage do Facebook e o Perfil do Instagram que aparecerão nos anúncios.</li></ul><hr><h4>2. Criando sua BM</h4><p>O processo é simples:</p><ol><li>Acesse <a href=\"https://business.facebook.com/overview\" target=\"_blank\">business.facebook.com/overview</a>.</li><li>Clique em \"Criar Conta\".</li><li>Preencha com o nome da sua empresa e seu e-mail comercial.</li></ol><p>Pronto, você tem seu escritório virtual.</p><hr><h4>3. Segurança Blindada (Obrigatório)</h4><p>O Facebook bloqueia contas suspeitas com facilidade. Para evitar perder seu trabalho:</p><ul><li><strong>Autenticação de Dois Fatores (2FA):</strong> Ative isso no seu perfil pessoal e exija para todos na BM. Sem isso, o Facebook considera sua conta insegura.</li><li><strong>Administradores:</strong> Tenha pelo menos 2 administradores na sua BM (você e uma conta de confiança, como esposa/marido ou sócio). Se você perder acesso ao seu perfil, o outro administrador pode te salvar.</li></ul>"
    },
    {
        "id": 4,
        "titulo": "Aula 03: Rastreamento e Inteligência",
        "conteudo": "<p>Tráfego pago sem rastreamento é jogar dinheiro no lixo. Você precisa saber o que acontece depois do clique.</p><h4>1. O Pixel: O Espião do Site</h4><p>Imagine que você tem uma loja física e contrata um funcionário invisível que anota num caderno tudo o que os clientes fazem: \"O João entrou, pegou a camiseta vermelha, foi no provador, mas foi embora sem comprar\". No mundo digital, esse funcionário é o Pixel.</p><p>Ele é um código que instalamos no seu site. Ele avisa ao Facebook:</p><ul><li>Quem viu o produto (ViewContent).</li><li>Quem adicionou ao carrinho (AddToCart).</li><li>Quem comprou (Purchase).</li><li>Quem virou Lead (Lead).</li></ul><p>Sem o Pixel, o Facebook fica \"cego\" e não consegue encontrar mais compradores para você.</p><hr><h4>2. API de Conversões: A Evolução Necessária</h4><p>Antigamente, o Pixel bastava. Mas a Apple (iOS 14) e os bloqueadores de anúncios começaram a bloquear o Pixel (que funciona no navegador/celular do cliente).</p><p>A <strong>API de Conversões</strong> é a solução. Em vez de depender do celular do cliente enviar o dado, o Servidor do seu site envia o dado direto para o Servidor do Facebook. É uma conexão direta, \"blindada\" contra bloqueios da Apple.</p><p><strong>Estratégia:</strong> Usamos Pixel + API juntos. O que um não pegar, o outro pega. Isso garante a máxima inteligência.</p><hr><h4>3. Verificação de Domínio (A Escritura da Casa)</h4><p>Desde as atualizações de privacidade, o Facebook exige que você prove que é dono do site para onde está mandando o tráfego. Isso se chama Verificação de Domínio.</p><p><strong>Como fazer (Método DNS - Recomendado):</strong></p><ol><li>Na BM, vá em \"Segurança da Marca\" > \"Domínios\".</li><li>Adicione seu site (ex: sualoja.com.br).</li><li>O Facebook vai te dar um código (TXT Record).</li><li>Vá onde você comprou seu domínio (GoDaddy, Hostinger, Registro.br).</li><li>Nas configurações de DNS, crie uma entrada tipo TXT e cole o código.</li><li>Volte no Facebook e clique em \"Verificar\".</li></ol><hr><h4>4. Eventos Prioritários</h4><p>Após verificar o domínio, você precisa dizer ao Facebook quais são as 8 ações mais importantes para você (ex: 1º Compra, 2º Add Carrinho, 3º Ver Conteúdo). Isso é feito na aba \"Mensuração de Eventos Agregados\".</p>"
    },
    {
        "id": 5,
        "titulo": "Checklist Prático do Módulo 1",
        "conteudo": "<p>Ao final deste módulo, você deve ter:</p><ul><li>[ ] Abandonado o botão \"Turbinar\".</li><li>[ ] Criado sua BM (Business Manager) e Conta de Anúncios.</li><li>[ ] Ativado a autenticação de dois fatores.</li><li>[ ] Instalado o Pixel e a API no site.</li><li>[ ] Verificado o seu domínio.</li></ul><p>Agora que a casa está segura e o terreno preparado, no Módulo 2 vamos desenhar a estratégia de guerra: O Funil de Vendas.</p>"
    },
    {
        "id": 6,
        "titulo": "Módulo 2: A Estratégia (Intro)",
        "conteudo": "<h4>O Planejamento</h4><p>Agora que a parte técnica está resolvida (Pixel, API, BM), a maioria das pessoas corre para criar o anúncio. Não faça isso. Uma campanha de sucesso nasce no papel (ou na mente) antes de ir para a tela.</p><p>Neste módulo, vamos desenhar o Plano de Ataque.</p>"
    },
    {
        "id": 7,
        "titulo": "Aula 04: Funil de Vendas",
        "conteudo": "<h4>Dividindo a Batalha em Três Frentes</h4><p>O maior erro no tráfego pago é \"pedir em casamento no primeiro encontro\". Para evitar isso, dividimos o público em três temperaturas:</p><hr><h5>1. Topo de Funil (ToFu) - O Público Frio</h5><p><strong>Quem são:</strong> Pessoas que não te conhecem e nem sabem que têm um problema.</p><p><strong>Objetivo:</strong> Atrair a atenção e gerar consciência (Awareness).</p><p><strong>O que falar:</strong> Fale da DOR ou da CURIOSIDADE. Não fale do produto ainda.</p><h5>2. Meio de Funil (MoFu) - O Público Morno</h5><p><strong>Quem são:</strong> Pessoas que já te conhecem ou sabem que têm um problema.</p><p><strong>Objetivo:</strong> Envolver, educar e capturar o contato (Lead).</p><p><strong>O que falar:</strong> Fale da SOLUÇÃO e da AUTORIDADE.</p><h5>3. Fundo de Funil (BoFu) - O Público Quente</h5><p><strong>Quem são:</strong> Pessoas que estão com o cartão na mão.</p><p><strong>Objetivo:</strong> Converter (Venda).</p><p><strong>O que falar:</strong> Fale da OFERTA e da ESCASSEZ.</p>"
    },
    {
        "id": 8,
        "titulo": "Aula 05: A Estrutura da Campanha",
        "conteudo": "<h4>A Hierarquia do Gerenciador</h4><p>Imagine uma grande empresa:</p><ul><li><strong>Nível 1: Campanha (A Diretoria):</strong> Define a META GLOBAL (ex: QUERO VENDAS).</li><li><strong>Nível 2: Conjunto de Anúncios (Os Gerentes):</strong> Define QUEM vai trabalhar (Público), ONDE (Feed/Stories) e QUANTO vai gastar (Orçamento).</li><li><strong>Nível 3: Anúncio (O Vendedor):</strong> O criativo (Vídeo/Foto) e a Copy que convence o cliente.</li></ul>"
    },
    {
        "id": 9,
        "titulo": "Aula 06: Objetivos de Campanha",
        "conteudo": "<h4>Qual Escolher?</h4><p>O Facebook te dá exatamente o que você pede. Pedir errado é fatal.</p><hr><h5>1. Vendas vs. Tráfego</h5><p><strong>Objetivo de Tráfego:</strong> Você atrai \"clicadores curiosos\". Use apenas para levar pessoas a lerem um blog. NÃO serve para vender.</p><p><strong>Objetivo de Vendas:</strong> O algoritmo busca quem tem histórico de compra. É mais caro, mas gera resultado.</p><hr><h5>2. Leads vs. Mensagens</h5><p><strong>Cadastro (Formulário Nativo):</strong> Barato e rápido, mas qualidade baixa.</p><p><strong>Mensagens (WhatsApp):</strong> Alta intenção, mas exige atendimento rápido.</p><p><strong>Conversão (Site):</strong> Maior qualidade de todas.</p><hr><h5>3. Reconhecimento</h5><p>Serve para Branding (fazer a marca ser lembrada), mas raramente gera vendas imediatas para pequenos negócios.</p>"
    },
    {
        "id": 10,
        "titulo": "Checklist Prático do Módulo 2",
        "conteudo": "<p>Antes de ir para o próximo módulo, defina:</p><ul><li>[ ] Qual é o seu Funil? (Topo, Meio e Fundo)</li><li>[ ] Qual é o Objetivo principal da sua primeira campanha?</li><li>[ ] Desenhe no papel a estrutura: 1 Campanha -> Quantos Conjuntos? -> Quantos Anúncios em cada?</li></ul>"
    },
    {
        "id": 11,
        "titulo": "Módulo 3: A Arte do Anúncio (Intro)",
        "conteudo": "<h4>Criativos que Convertem</h4><p>Você pode ter o melhor produto do mundo e a melhor configuração de campanha. Se o seu anúncio for ignorado, você perdeu. O criativo é responsável por 70% a 80% do sucesso de uma campanha hoje.</p><p>Neste módulo, você vai aprender a criar anúncios que param o \"dedo nervoso\" do usuário e geram vendas.</p>"
    },
    {
        "id": 12,
        "titulo": "Aula 07: Anatomia de um Criativo",
        "conteudo": "<h4>Um anúncio não é apenas uma \"arte bonita\"</h4><p>Ele é uma ferramenta de vendas com uma estrutura lógica. Para criar um anúncio vencedor, você precisa dominar três etapas fundamentais:</p><hr><h5>1. O Gancho (Os 3 Segundos Iniciais)</h5><p>O feed do Instagram/Facebook é uma guerra de atenção. O usuário está em um \"transe\", rolando a tela (scrolling). Sua única missão nos primeiros 3 segundos é quebrar esse padrão.</p><p><strong>Técnicas de Interrupção de Padrão:</strong></p><ul><li><strong>Visual:</strong> Cores contrastantes, movimentos rápidos ou algo estranho na cena.</li><li><strong>Verbal:</strong> Começar com uma pergunta forte ou uma afirmação polêmica.</li></ul><p><em>Ex: \"Pare de jogar dinheiro fora com...\"</em><br><em>Ex: \"Você sabia que [Fato Curioso]?\"</em></p><p><strong>A Regra:</strong> Se o seu vídeo começa com uma introdução lenta (\"Olá, meu nome é João...\"), ele já fracassou. Vá direto ao ponto.</p><hr><h5>2. A Retenção (O Corpo do Anúncio)</h5><p>Você parou o scroll. Agora, como manter a pessoa assistindo até o final?</p><ul><li><strong>Legendas:</strong> 60% das pessoas assistem sem som. Legende seus vídeos.</li><li><strong>Dinâmica:</strong> Mude o ângulo da câmera ou coloque elementos na tela a cada 3 a 5 segundos. Vídeo parado dá sono.</li><li><strong>Conteúdo:</strong> Entregue a promessa feita no gancho. Mostre o produto em uso ou explique a solução.</li></ul><hr><h5>3. CTA (Chamada para Ação)</h5><p>Nunca assuma que o usuário sabe o que fazer. Você precisa dar uma ordem clara no final.</p><p><strong>Errado:</strong> Apenas colocar o logo da empresa.</p><p><strong>Certo:</strong> \"Clique em Saiba Mais para garantir seu desconto\" ou \"Toque no botão e fale comigo no WhatsApp\".</p><hr><h5>4. Formatos e Dimensões: Onde Anunciar?</h5><p>Não adianta criar um vídeo lindo se ele ficar cortado na tela do cliente. Respeite os formatos:</p><ul><li><strong>Formato Feed (Quadrado 1:1 ou Vertical Curto 4:5):</strong> Ocupa um bom espaço na tela. Ideal para Facebook e Feed do Instagram. Resolução: 1080x1080 ou 1080x1350.</li><li><strong>Formato Stories e Reels (Vertical Full Screen 9:16):</strong> Ocupa a tela inteira. É o formato mais imersivo e que mais cresce hoje. Resolução: 1080x1920.</li></ul><p><strong>Atenção à Zona de Segurança:</strong> Não coloque texto muito em cima (cabeçalho do perfil) nem muito embaixo (botões e comentários), senão o texto ficará ilegível.</p>"
    },
    {
        "id": 13,
        "titulo": "Aula 08: Copywriting para Anúncios",
        "conteudo": "<h4>Textos Persuasivos</h4><p>Copywriting (ou Copy) é a habilidade de escrever textos que vendem. No anúncio, a copy aparece na legenda (texto do post) e no roteiro do vídeo.</p><p>Para não travar na hora de escrever, use estes dois frameworks (modelos) clássicos:</p><hr><h5>1. Framework AIDA</h5><p>É o modelo mais antigo e funcional do marketing.</p><ul><li><strong>A - Atenção:</strong> O Gancho. Pare o scroll. (Ex: \"Cansado de dietas que não funcionam?\")</li><li><strong>I - Interesse:</strong> Fale do problema ou curiosidade. (Ex: \"A maioria das dietas falha porque restringem demais...\")</li><li><strong>D - Desejo:</strong> Mostre a transformação/benefício. (Ex: \"Imagine perder peso comendo o que gosta...\")</li><li><strong>A - Ação:</strong> O convite final. (Ex: \"Clique abaixo e veja o vídeo.\")</li></ul><hr><h5>2. Framework PAS (Problema - Agitação - Solução)</h5><p>Muito poderoso para vender \"alívio de dor\".</p><ul><li><strong>P - Problema:</strong> Identifique a dor. (Ex: \"Sua empresa tem leads, mas não consegue fechar vendas?\")</li><li><strong>A - Agitação:</strong> \"Cutuque a ferida\". (Ex: \"Isso não só queima seu dinheiro...\")</li><li><strong>S - Solução:</strong> Apresente seu produto como remédio. (Ex: \"Nosso CRM organiza isso automaticamente.\")</li></ul><hr><h5>3. Gatilhos Mentais (O tempero da Copy)</h5><p>Use com ética para acelerar a decisão:</p><ul><li><strong>Escassez:</strong> \"Apenas 5 vagas restantes.\"</li><li><strong>Urgência:</strong> \"Desconto válido até as 23h59 de hoje.\"</li><li><strong>Autoridade:</strong> \"Método aprovado por X especialistas\".</li><li><strong>Prova Social:</strong> \"Mais de 5.000 alunos satisfeitos\".</li></ul>"
    },
    {
        "id": 14,
        "titulo": "Aula 09: Tipos de Criativos para Testar",
        "conteudo": "<h4>O que funciona para o SEU público?</h4><p>Não existe \"o melhor criativo\". Existe o que funciona para o SEU público. Por isso, você deve testar variações. Aqui estão os 4 tipos obrigatórios:</p><hr><h5>1. Estático (Imagem Única)</h5><p>Muitos dizem que \"imagem morreu\", mas é mentira. Imagens funcionam muito bem para:</p><ul><li><strong>Ofertas Diretas:</strong> Foto do produto com o preço grande.</li><li><strong>Frases de Impacto:</strong> Fundo simples e uma frase forte.</li><li><strong>Checklists:</strong> Listas de benefícios fáceis de ler.</li></ul><hr><h5>2. Vídeo Nutella (ou Nugget)</h5><p>São trechos curtos (1 a 2 minutos) retirados de um vídeo maior. Gera muita autoridade e mostra que você domina o assunto.</p><p><strong>Dica:</strong> Coloque uma \"headline\" (título) no topo do vídeo adiantando o tema.</p><hr><h5>3. UGC (Conteúdo Gerado pelo Usuário)</h5><p>Este é o rei do tráfego atual. São vídeos que não parecem propaganda. Parecem um story de um amigo recomendando algo.</p><p><strong>Formatos:</strong> Unboxing, depoimento selfie, tutorial rápido.</p><p><strong>Segredo:</strong> Quanto mais \"amador\" e genuíno parecer, mais vende.</p><hr><h5>4. Carrossel</h5><p>Uma sequência de imagens ou vídeos no mesmo anúncio.</p><ul><li>Card 1: Gancho/Problema.</li><li>Card 2 e 3: Explicação/Conteúdo.</li><li>Card 4: Prova Social/Resultado.</li><li>Card 5: Chamada para Ação.</li></ul>"
    },
    {
        "id": 15,
        "titulo": "Checklist Prático do Módulo 3",
        "conteudo": "<p>Ao final deste módulo, você deve ter:</p><ul><li>[ ] Criar pelo menos 3 variações de criativos (1 Vídeo, 1 Imagem, 1 Carrossel).</li><li>[ ] Verificar se todos respeitam as dimensões (Feed vs Stories).</li><li>[ ] Aplicar o framework AIDA na legenda.</li><li>[ ] Garantir que o CTA está claro em todos os anúncios.</li></ul>"
    },
    {
        "id": 16,
        "titulo": "Módulo 4: Engenharia de Tráfego (Intro)",
        "conteudo": "<h4>Segmentação e Orçamento</h4><p>Você já tem a estratégia e os criativos. Agora, precisamos configurar a máquina para entregar essa mensagem para as pessoas certas, pagando o preço justo.</p><p>Neste módulo, você vai dominar a Engenharia de Públicos e a Gestão Financeira da campanha.</p>"
    },
    {
        "id": 17,
        "titulo": "Aula 10: Dominando os Públicos",
        "conteudo": "<h4>Quem vê seu anúncio</h4><p>Existem três categorias principais de públicos (Audiences):</p><hr><h5>1. Core Audiences (Públicos de Interesses / Salvos)</h5><p>Focado em <strong>Público Frio</strong>. Você diz ao Facebook quais características seu cliente tem (Interesses, Demografia, Geolocation).</p><p><em>Dica: Cuidado para não segmentar demais. Públicos muito pequenos encarecem o anúncio.</em></p><hr><h5>2. Custom Audiences (Públicos Personalizados)</h5><p>Este é o <strong>Pote de Ouro</strong>. São pessoas que JÁ te conhecem (Público Morno e Quente).</p><ul><li><strong>Site (Pixel):</strong> Visitantes, Abandonou Carrinho, Comprou.</li><li><strong>Lista de Clientes:</strong> Upload de emails/telefones.</li><li><strong>Redes Sociais:</strong> Envolvimento com Instagram/Facebook, Visualização de Vídeo.</li></ul><hr><h5>3. Lookalike Audiences (Públicos Semelhantes)</h5><p>Ferramenta de Escala. O Facebook encontra pessoas parecidas com seu melhor público.</p><p><strong>Estratégia:</strong> Comece testando o Lookalike 1% (mais parecido).</p>"
    },
    {
        "id": 18,
        "titulo": "Aula 11: Orçamento e Lances",
        "conteudo": "<h4>ABO vs. CBO</h4><p>Como você distribui o seu dinheiro?</p><hr><h5>1. ABO (Orçamento no Conjunto)</h5><p>Você define o valor para cada conjunto individualmente. É o modo \"Controle Manual\".</p><p><strong>Quando usar:</strong> Na fase de <strong>TESTES</strong>, para garantir que todos os públicos recebam verba igual.</p><hr><h5>2. CBO (Orçamento na Campanha)</h5><p>Você define o total na campanha e a IA decide quem recebe mais. É o modo \"Piloto Automático\".</p><p><strong>Quando usar:</strong> Na fase de <strong>ESCALA</strong>, quando você já sabe o que funciona.</p><hr><h5>3. Estratégia de Lances</h5><p><strong>Menor Custo (Padrão):</strong> Gaste todo meu orçamento e traga o máximo de resultados.</p><p><strong>Limite de Custo:</strong> Só pague até R$ X por venda. (Risco: o anúncio pode não rodar).</p>"
    },
    {
        "id": 19,
        "titulo": "Checklist Prático do Módulo 4",
        "conteudo": "<p>Checklist de Engenharia:</p><ul><li>[ ] <strong>Criar Públicos Personalizados:</strong> Envolvimento Instagram (365d), Visitantes Site (30d), Lista de Clientes.</li><li>[ ] <strong>Criar um Lookalike:</strong> 1% baseado no seu melhor público.</li><li>[ ] <strong>Definir Orçamento:</strong> ABO para testar novos públicos ou CBO para escalar os campeões.</li></ul>"
    },
    {
        "id": 20,
        "titulo": "Módulo 5: O Jogo do ROI (Intro)",
        "conteudo": "<h4>Gestão, Análise e Escala</h4><p>Parabéns! Sua campanha está no ar. Mas o trabalho do Gestor de Tráfego não termina no clique em \"Publicar\". Na verdade, ele começa agora.</p><p>O segredo do Meta Ads não é \"acertar de primeira\", mas saber consertar rápido o que deu errado e acelerar o que deu certo.</p>"
    },
    {
        "id": 21,
        "titulo": "Aula 12: O Método de Testes (Fase 1)",
        "conteudo": "<h4>Método Científico</h4><p>No tráfego, nós não \"achamos\" nada. Nós testamos tudo.</p><hr><h5>1. A Regra do 1-3-3</h5><p>Para validar um produto, use esta estrutura:</p><ul><li><strong>1 Campanha:</strong> Objetivo Vendas.</li><li><strong>3 Conjuntos:</strong> 3 públicos diferentes (Ex: Aberto, Interesse, Lookalike).</li><li><strong>3 Anúncios:</strong> Os MESMOS 3 criativos em cada conjunto (Ex: Vídeo, Imagem, Carrossel).</li></ul><hr><h5>2. Isolamento de Variáveis</h5><p>Nunca teste duas coisas ao mesmo tempo. Se mudar o público e o criativo juntos, você não saberá o que funcionou.</p><hr><h5>3. O Tempo de Maturação</h5><p><strong>Regra das 48h:</strong> Não mexa em nada nas primeiras 48h. O algoritmo precisa aprender. Pausar cedo demais é jogar dinheiro fora.</p>"
    },
    {
        "id": 22,
        "titulo": "Aula 13: Métricas Essenciais",
        "conteudo": "<h4>Como ler o relatório</h4><p>Não se perca nas colunas. Foque no que importa:</p><hr><h5>1. Métricas de Fundo (Primárias)</h5><p>Dizem se você está lucrando.</p><ul><li><strong>ROAS:</strong> Retorno sobre investimento (Quanto voltou para cada R$1).</li><li><strong>CPA (Custo por Aquisição):</strong> Quanto custou a venda?</li></ul><hr><h5>2. Métricas de Meio (Secundárias)</h5><p>Dizem por que vendeu (ou não).</p><ul><li><strong>CTR (Taxa de Cliques):</strong> Atratividade. (Abaixo de 1% no Feed é ruim).</li><li><strong>CPC (Custo por Clique):</strong> Competitividade.</li></ul><hr><h5>3. Métricas de Topo (Saúde)</h5><ul><li><strong>CPM:</strong> Custo por 1000 impressões.</li><li><strong>Frequência:</strong> Quantas vezes a pessoa viu. Acima de 4 cansa o público.</li></ul>"
    },
    {
        "id": 23,
        "titulo": "Aula 14: Otimização e Tomada de Decisão (Fase 2)",
        "conteudo": "<h4>Cuidando do Jardim</h4><p>Otimizar é cortar as folhas secas.</p><hr><h5>1. O Corte (Matando os \"Ladrões de ROI\")</h5><p>Após 3-7 dias, pause sem dó os anúncios que gastaram muito e não venderam. O orçamento irá para os vencedores.</p><hr><h5>2. A Refinação (Breakdown)</h5><p>Use o \"Detalhamento\" para descobrir quem compra (Idade, Gênero, Região) e foque neles no próximo teste.</p>"
    },
    {
        "id": 24,
        "titulo": "Aula 15: Escala e Rotina (Fase 3)",
        "conteudo": "<h4>Escalar é gastar melhor</h4><hr><h5>1. Escala Vertical (Subir Orçamento)</h5><p>Não aumente tudo de uma vez. <strong>Regra dos 20%:</strong> Aumente apenas 20% a cada 3 dias para não resetar a aprendizagem.</p><hr><h5>2. Escala Horizontal</h5><p>Duplique a campanha vencedora para Novos Públicos ou lance Novos Criativos para o mesmo público.</p>"
    },
    {
        "id": 25,
        "titulo": "Checklist Prático do Módulo 5",
        "conteudo": "<h4>Rotina de Manutenção</h4><p>Não vire escravo da tela:</p><ul><li><strong>Todo Dia (15 min):</strong> Olhar CPA/ROAS e responder comentários.</li><li><strong>Toda Semana (1h):</strong> Fazer cortes de criativos ruins, subir novos testes e aplicar a regra dos 20% na escala.</li></ul>"
    }
];

const blogPosts = [
    {
        "id": 1,
        "titulo": "Como a IA reduziu o CAC em 40%",
        "categoria": "Case de Sucesso",
        "imagem": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
        "resumo": "Análise detalhada de como agentes de IA otimizaram o orçamento de marketing.",
        "conteudo": "<h3>O Desafio</h3><p>Muitas empresas sofrem com o aumento constante do Custo de Aquisição de Clientes (CAC) no Meta Ads. A saturação dos públicos e a alta concorrência tornam o leilão cada vez mais caro.</p><h3>A Solução com IA</h3><p>Implementamos agentes de IA para monitorar as campanhas 24/7. Diferente de um gestor humano, a IA consegue analisar milhares de variáveis em tempo real e pausar criativos ruins em questão de minutos, não dias.</p><ul><li><strong>Otimização de Orçamento:</strong> A IA moveu verba para os conjuntos de anúncios com melhor ROAS automaticamente.</li><li><strong>Criação de Variações:</strong> Utilizamos IA generativa para criar 50 variações de copy por semana.</li></ul><h3>Resultados</h3><p>Em 30 dias, o CAC caiu de R$ 45,00 para R$ 27,00, permitindo escalar o orçamento sem perder eficiência.</p>"
    },
    {
        "id": 2,
        "titulo": "Fim das Planilhas Manuais",
        "categoria": "Automação",
        "imagem": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
        "resumo": "Integração WhatsApp + CRM para atualizar leads em tempo real.",
        "conteudo": "<h3>O Problema da Latência</h3><p>Leads que preenchem formulários no Facebook esperam contato imediato. Estátisticas mostram que a chance de conversão cai 80% após 5 minutos de espera.</p><h3>A Automação</h3><p>Criamos um fluxo onde:</p><ol><li>O lead preenche o formulário no Meta Ads.</li><li>O Zapier captura os dados e envia para o CRM.</li><li>Uma automação de WhatsApp dispara uma mensagem de saudação personalizada imediatamente.</li></ol><h3>Impacto</h3><p>A equipe comercial parou de perder tempo copiando e colando dados de planilhas e focou 100% em vender. A taxa de agendamento de reuniões subiu 35%.</p>"
    },
    {
        "id": 3,
        "titulo": "R$ 150k em 30 dias: Base Morta",
        "categoria": "Estratégia",
        "imagem": "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80",
        "resumo": "Estratégia exata usada para reativar clientes antigos com IA.",
        "conteudo": "<h3>O Tesouro Escondido</h3><p>Quase toda empresa tem uma lista de leads antigos que não compraram ou clientes inativos. Essa é a 'Base Morta'.</p><h3>A Estratégia de Reativação</h3><p>Não adianta enviar um e-mail genérico. Usamos uma abordagem de 'Oferta Irrecusável' combinada com tráfego pago para Custom Audience (Lista de Clientes).</p><p>Subimos a lista no Facebook e criamos um anúncio específico: 'Sentimos sua falta'. Ao mesmo tempo, uma automação enviou um SMS com um cupom exclusivo.</p><h3>O Resultado</h3><p>Com um investimento de apenas R$ 2.000 em mídia, recuperamos R$ 150.000 em vendas de clientes que já conheciam a marca, mas estavam adormecidos.</p>"
    },
    {
        "id": 4,
        "titulo": "A Nova Era do Tráfego Pago",
        "categoria": "Tendências",
        "imagem": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80",
        "resumo": "Por que o gestor de tráfego tradicional está perdendo espaço para algoritmos.",
        "conteudo": "<h3>O Fim da Microgestão</h3><p>Antigamente, o gestor de tráfego precisava segmentar idade, gênero, interesses e comportamentos manualmente. Hoje, o algoritmo do Meta (Advantage+) faz isso melhor que qualquer humano.</p><h3>O Novo Papel do Gestor</h3><p>O gestor de tráfego moderno não é um 'apertador de botões', mas um <strong>Estrategista de Criativos</strong> e um <strong>Analista de Dados</strong>.</p><p>O foco mudou da ferramenta para o marketing. Quem entende de copy, oferta e funil de vendas está dominando o mercado, enquanto quem só sabe configurar pixel está ficando obsoleto.</p>"
    }
];

// =========================================================================
// LÓGICA DO APLICATIVO
// =========================================================================

document.addEventListener('DOMContentLoaded', () => {
    loadBlogPosts();
    renderLessons();
});

// Navegação Global
window.navigateTo = function (index) {
    const allButtons = document.querySelectorAll('.lesson-btn');
    const targetBtn = Array.from(allButtons).find(btn => parseInt(btn.dataset.index) === index);

    if (targetBtn && allLessons[index]) {
        openLesson(allLessons[index], targetBtn, index);
    }
}

function normalizeString(str) {
    if (!str) return "";
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

// 1. Renderizar Aulas (Usando dados estáticos, sem fetch)
function renderLessons() {
    const listContainer = document.getElementById('lessons-list');

    if (!listContainer) return;

    listContainer.innerHTML = '';
    let activeModuleList = null;

    allLessons.forEach((lesson, index) => {
        const titleNormalized = normalizeString(lesson.titulo);
        // CORREÇÃO: Checklists não podem ser considerados cabeçalhos de módulo.
        // A lógica agora exige que comece exatamente com "modulo".
        const isModuleHeader = titleNormalized.startsWith('modulo');

        if (isModuleHeader) {
            const moduleContainer = document.createElement('div');
            moduleContainer.className = 'module-container';

            const header = document.createElement('div');
            header.className = 'module-header';
            header.innerHTML = `
                <span>${lesson.titulo}</span>
                <svg class="arrow-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
            `;

            const thisModuleList = document.createElement('div');
            thisModuleList.className = 'module-lessons';

            activeModuleList = thisModuleList;

            header.onclick = () => {
                thisModuleList.classList.toggle('open');
                header.classList.toggle('open');
            };

            moduleContainer.appendChild(header);
            moduleContainer.appendChild(thisModuleList);
            listContainer.appendChild(moduleContainer);

            // Abre o primeiro módulo por padrão
            if (index === 0) {
                thisModuleList.classList.add('open');
                header.classList.add('open');
            }
        }

        const btn = document.createElement('button');
        btn.className = 'lesson-btn';
        btn.dataset.index = index;

        const isChecklist = titleNormalized.includes('checklist');
        const icon = isChecklist ? '✅' : '📝';

        if (isModuleHeader) {
            btn.innerHTML = `<span style="font-size:0.8em; opacity:0.7;">Intro</span>`;
            btn.classList.add('is-intro');
        } else {
            btn.innerHTML = `<span style="margin-right:8px;">${icon}</span> ${lesson.titulo}`;
        }

        btn.onclick = () => openLesson(lesson, btn, index);

        if (activeModuleList) {
            activeModuleList.appendChild(btn);
        } else {
            listContainer.appendChild(btn);
        }
    });

    // Abrir a primeira aula automaticamente
    if (allLessons.length > 0) {
        const firstBtn = listContainer.querySelector('.lesson-btn');
        if (firstBtn) {
            setTimeout(() => {
                openLesson(allLessons[0], firstBtn, 0);
            }, 100);
        }
    }
}

// 2. Abrir Aula
function openLesson(lesson, btnElement, currentIndex) {
    const display = document.getElementById('lesson-display');
    if (!display) return;

    // Atualiza Sidebar
    document.querySelectorAll('.lesson-btn').forEach(b => b.classList.remove('active'));
    if (btnElement) {
        btnElement.classList.add('active');

        // Garante que o módulo pai esteja aberto
        const parentList = btnElement.closest('.module-lessons');
        if (parentList && !parentList.classList.contains('open')) {
            parentList.classList.add('open');
            const parentHeader = parentList.previousElementSibling;
            if (parentHeader) parentHeader.classList.add('open');
        }
    }

    // Animação de Troca
    display.style.opacity = '0';

    setTimeout(() => {
        // Gera botões de navegação
        const prevIndex = currentIndex - 1;
        const nextIndex = currentIndex + 1;

        // Estilo inline para remover a margem antiga e borda, já que o container pai (lesson-sticky-footer) cuidará disso
        let navButtons = '<div class="lesson-nav" style="margin-top: 0; padding-top: 0; border-top: none;">';

        if (prevIndex >= 0) {
            navButtons += `<button class="nav-btn prev" onclick="window.navigateTo(${prevIndex})">← Aula Anterior</button>`;
        } else {
            navButtons += `<div></div>`;
        }

        if (nextIndex < allLessons.length) {
            navButtons += `<button class="nav-btn next" onclick="window.navigateTo(${nextIndex})">Próxima Aula →</button>`;
        }

        navButtons += '</div>';

        // NOVA ESTRUTURA: Wrapper de Rolagem + Footer Fixo
        display.innerHTML = `
            <div class="lesson-content-scroll">
                <div class="lesson-header-area">
                    <span class="lesson-breadcrumbs">Módulo > ${lesson.titulo}</span>
                    <h3>${lesson.titulo}</h3>
                </div>
                <div class="lesson-body animate-fadeIn">
                    ${lesson.conteudo}
                </div>
            </div>
            <div class="lesson-sticky-footer">
                ${navButtons}
            </div>
        `;

        // Ajustes de Layout para suportar rolagem interna
        // Forçamos o display a ser Flex Column para que os filhos (scroll e footer) ocupem o espaço corretamente
        display.style.height = '100%';
        display.style.display = 'flex';
        display.style.flexDirection = 'column';

        display.style.opacity = '1';

        // Scroll Inteligente
        const scrollContainer = display.querySelector('.lesson-content-scroll');
        if (window.innerWidth > 768) {
            // Desktop: Rola apenas a área interna do novo wrapper
            if (scrollContainer) scrollContainer.scrollTop = 0;
        } else {
            // Mobile: Rola a página até onde o conteúdo começa
            if (display) {
                display.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }

    }, 200);
}


// 3. Blog (Renderização Estática)
function loadBlogPosts() {
    const grid = document.getElementById('blog-grid');
    if (!grid) return;

    let displayPosts = [];
    while (displayPosts.length < 12) {
        displayPosts = displayPosts.concat(blogPosts);
    }
    displayPosts = displayPosts.slice(0, 12);

    grid.innerHTML = displayPosts.map((post, index) => createBlogCard(post, index)).join('');
}

function createBlogCard(post, index) {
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

const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);
