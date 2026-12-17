# 🎯 Brand Guide — Nexen

## Identidade da Marca

### Nome
**Nexen** — Soluções em Tecnologia

### Tagline
*Soluções em Tecnologia*

### Missão
Proteger pessoas e patrimônios através de tecnologia de ponta, instalação impecável e atendimento humanizado.

### Valores
- **Confiança** — Transparência em cada projeto
- **Excelência** — Padrão máximo em cada instalação
- **Inovação** — Tecnologia atualizada constantemente
- **Proximidade** — Atendimento próximo, não robótico

---

## Identidade Visual

### Logotipo
```
┌─────────────────────────────────────┐
│  ███  ███  ███  ███  ███  ███       │  ← Símbolo: Escudo + Conexão (3 nodos)
│  SecureConnect                      │  ← Wordmark: Inter Bold
│  Segurança que Conecta              │  ← Tagline: Inter Medium
└─────────────────────────────────────┘
```

**Conceito**: Escudo geométrico formado por 3 nodos conectados (representando: Segurança Física + Rede/Conectividade + Automação/Controle)

### Paleta de Cores

| Uso | Hex | RGB | Variável CSS |
|-----|-----|-----|--------------|
| **Primary Dark** | `#121212` | 18, 18, 18 | `--color-primary-dark` |
| **Primary** | `#1A1A1A` | 26, 26, 26 | `--color-primary` |
| **Primary Light** | `#2A2A2A` | 42, 42, 42 | `--color-primary-light` |
| **Accent Vermelho** | `#E31837` | 227, 24, 55 | `--color-accent` |
| **Accent Glow** | `#FF4D4D` | 255, 77, 77 | `--color-accent-glow` |
| **Secondary Vermelho** | `#E31837` | 227, 24, 55 | `--color-secondary` |
| **Surface** | `#111827` | 17, 24, 39 | `--color-surface` |
| **Surface Elevated** | `#1F2937` | 31, 41, 55 | `--color-surface-elevated` |
| **Text Primary** | `#F8FAFC` | 248, 250, 252 | `--color-text-primary` |
| **Text Secondary** | `#94A3B8` | 148, 163, 184 | `--color-text-secondary` |
| **Text Muted** | `#64748B` | 100, 116, 139 | `--color-text-muted` |
| **Border** | `#2D3A4F` | 45, 58, 79 | `--color-border` |
| **Success** | `#10B981` | 16, 185, 129 | `--color-success` |
| **Warning** | `#F59E0B` | 245, 158, 11 | `--color-warning` |
| **Error** | `#EF4444` | 239, 68, 68 | `--color-error` |

**Gradientes Principais**:
- `linear-gradient(135deg, #00D4FF 0%, #00FFC8 100%)` — Primary Gradient
- `linear-gradient(135deg, #0F172A 0%, #1E293B 100%)` — Dark Gradient
- `radial-gradient(ellipse at center, rgba(0,212,255,0.15) 0%, transparent 70%)` — Glow Effect

### Tipografia

| Elemento | Fonte | Peso | Tamanho |
|----------|-------|------|---------|
| **Display/Headers** | **Space Grotesk** | 700/600 | Clamp(2.5rem, 5vw, 4.5rem) |
| **Body** | **Inter** | 400/500/600 | 1rem (16px) |
| **UI/Small** | **Inter** | 500/600 | 0.875rem (14px) |
| **Code/Technical** | **JetBrains Mono** | 400 | 0.875rem |

**Scale Tipográfica** (fluid):
- `--text-xs`: 0.75rem
- `--text-sm`: 0.875rem
- `--text-base`: 1rem
- `--text-lg`: 1.125rem
- `--text-xl`: 1.25rem
- `--text-2xl`: 1.5rem
- `--text-3xl`: 2rem
- `--text-4xl`: 2.5rem
- `--text-5xl`: clamp(3rem, 6vw, 4.5rem)
- `--text-6xl`: clamp(4rem, 8vw, 6rem)

### Espaçamento (8px base)
`--space-1: 0.25rem` (4px) → `--space-32: 8rem` (128px)

### Border Radius
- `--radius-sm`: 4px
- `--radius-md`: 8px
- `--radius-lg`: 12px
- `--radius-xl`: 16px
- `--radius-2xl`: 24px
- `--radius-full`: 9999px

### Sombras
- `--shadow-sm`: `0 1px 2px rgba(0,0,0,0.3)`
- `--shadow-md`: `0 4px 12px rgba(0,0,0,0.4)`
- `--shadow-lg`: `0 12px 32px rgba(0,0,0,0.5)`
- `--shadow-glow`: `0 0 40px rgba(0, 212, 255, 0.3)`
- `--shadow-glow-strong`: `0 0 80px rgba(0, 212, 255, 0.4)`

### Transições
- `--transition-fast`: 150ms ease-out
- `--transition-base`: 250ms ease-out
- `--transition-slow`: 400ms ease-out
- `--transition-spring`: 500ms cubic-bezier(0.34, 1.56, 0.64, 1)

---

## Componentes de UI

### Botões

**Primary** — Gradiente cyan, texto dark, hover glow
```css
.btn-primary {
  background: linear-gradient(135deg, var(--color-accent), var(--color-accent-glow));
  color: var(--color-primary-dark);
  font-weight: 600;
  padding: 0.875rem 2rem;
  border-radius: var(--radius-lg);
  transition: var(--transition-base);
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-glow);
}
```

**Secondary** — Outline cyan, hover fill
**Ghost** — Transparente, texto cyan, hover background sutil

### Cards
- Background: `var(--color-surface-elevated)`
- Border: `1px solid var(--color-border)`
- Border-radius: `var(--radius-xl)`
- Hover: Border accent, translateY(-4px), shadow-lg

### Inputs
- Dark background, border `var(--color-border)`
- Focus: Border accent, ring glow
- Label flutuante

### Badges/Chips
- Pill shape, accent background 15% opacity, accent text

---

## Animações & Micro-interactions

| Elemento | Animação |
|----------|----------|
| **Page Load** | Fade up stagger (100ms delay each) |
| **Scroll Reveal** | IntersectionObserver + translateY(30px) → 0 |
| **Hover Cards** | translateY(-4px) + border glow |
| **Buttons** | scale(1.02) press, translateY(-2px) hover |
| **Nav Links** | Underline slide from center |
| **3D Hero** | Continuous float + mouse parallax |
| **Stats Counter** | CountUp on scroll into view |

---

## Ícones
- **Biblioteca**: Lucide Icons (SVG, 24px base)
- **Estilo**: Outline, 2px stroke, round caps
- **Cores**: `currentColor` (herda do texto)

---

## Fotografia/Ilustração
- **Estilo**: Dark tech, neon cyan accents
- **3D Hero**: Cena isométrica low-poly com:
  - Casa/edifício central
  - Câmeras (emissão de feixes de luz cyan)
  - Cabos de rede (pulsando data flow)
  - Roteadores/Access Points (ondas Wi-Fi animadas)
  - Sensores/alarmes (piscando sutil)
  - Cerca elétrica (faíscas estilizadas)
- **Interação**: Mouse move = camera orbit suave + elementos reagem proximidade

---

## Voice & Tone

| Situação | Tom |
|----------|-----|
| **Headlines** | Direto, confiante, técnico mas acessível |
| **Body Copy** | Explicativo, benefícios > features, empatia |
| **CTAs** | Ação clara, urgência sutil ("Proteja agora") |
| **Error/Empty** | Útil, não culpabiliza, próximo passo claro |
| **WhatsApp/Contato** | Humano, rápido, "Olá! Como podemos ajudar?" |

---

## Aplicações do Logo

| Variação | Uso |
|----------|-----|
| **Full Color** | Header, Hero, Footer, Favicon |
| **White/Monochrome** | Sobre fundos escuros/fotos |
| **Icon Only** | Favicon, App icon, Social avatar |
| **Horizontal** | Header desktop |
| **Stacked** | Mobile header, Footer, Documentos |

**Clear Space**: Mínimo 1x altura do "S" do escudo ao redor

---

## Checklist de Entrega

- [x] Brand Guide (este arquivo)
- [ ] Logo SVG (múltiplas variações)
- [ ] Favicon package (16, 32, 48, 192, 512px + maskable)
- [ ] Open Graph / Social share template (1200x630px)
- [ ] Email signature template
- [ ] Business card design (frente/verso)
- [ ] Uniform/vehicle wrap mockup
- [ ] Presentation template (PowerPoint/Google Slides)