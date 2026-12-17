# 🏠 SecureConnect — Site da Empresa de Segurança & Redes

Site completo e moderno para empresa de instalação de sistemas de segurança e redes internas. Zero dependências de build — HTML, CSS e JavaScript puro.

## 📁 Estrutura

```
secureconnect/
├── index.html              # Página inicial (Hero 3D interativo)
├── servicos.html           # Página de serviços (7 especialidades)
├── sobre.html              # Quem somos / Missão e valores
├── portfolio.html          # Projetos realizados (com filtro)
├── contato.html            # Formulário de orçamento + WhatsApp
├── css/
│   └── main.css            # Design system completo
├── js/
│   └── main.js             # Navegação, animações, Three.js 3D
├── assets/                 # Imagens, ícones, logo
├── sw.js                   # Service Worker (PWA / offline)
├── manifest.json           # Manifesto PWA
├── netlify.toml            # Configuração Netlify
├── BRAND_GUIDE.md          # Guia de identidade visual
└── README.md               # Este arquivo
```

## 🚀 Como colocar online (Grátis)

### Opção A: Netlify Drop (Recomendado — mais rápido)
1. Acesse [netlify.com/drop](https://app.netlify.com/drop)
2. Arraste a pasta `secureconnect` para a área de upload
3. Pronto! Seu site estará online com um link tipo `https://seu-site.netlify.app`
4. Você pode renomear o site nas configurações do Netlify

### Opção B: GitHub Pages
1. Crie um repositório no GitHub chamado `secureconnect`
2. Faça upload de todos os arquivos desta pasta
3. Vá em **Settings > Pages** > Source: `Deploy from a branch` > `main`
4. Seu site ficará disponível em `https://seuusuario.github.io/secureconnect/`

### Opção C: Vercel
1. Acesse [vercel.com](https://vercel.com)
2. Importe a pasta ou conecte ao GitHub
3. Deploy automático em segundos

## 🛠️ Personalização

### Cores e marca
Edite `BRAND_GUIDE.md` para referência e `css/main.css` para ajustar cores, fontes e espaçamento.

### WhatsApp
Substitua `5511999999999` pelo número real da empresa em todos os arquivos HTML.

### Endereço e contato
Atualize as informações no rodapé (footer) de cada página e na página `contato.html`.

### Formulário de contato
O formulário em `contato.html` simula envio por enquanto. Para receber e-mails reais, conecte a um serviço como:
- [Formspree](https://formspree.io)
- [Netlify Forms](https://docs.netlify.com/forms/setup/)
- [EmailJS](https://www.emailjs.com)

### Imagens 3D
O hero usa Three.js via CDN. Para adicionar modelos 3D reais (`.gltf` ou `.glb`), instale o carregador `GLTFLoader` e substitua a cena gerada proceduralmente em `js/main.js`.

## 📱 Recursos incluídos

- ✅ Design responsivo (mobile-first)
- ✅ Animação 3D interativa no hero (Three.js)
- ✅ Menu mobile com navegação suave
- ✅ Scroll reveal (animação ao rolar)
- ✅ Contador animado de estatísticas
- ✅ Filtro de projetos no portfólio
- ✅ Modal de detalhes de projeto
- ✅ WhatsApp flutuante
- ✅ PWA (funciona offline, instalável)
- ✅ Otimizado para SEO (meta tags, Open Graph)
- ✅ Acessibilidade (ARIA, foco visível, navegação por teclado)

## 📄 Licença

Uso livre para a empresa SecureConnect.