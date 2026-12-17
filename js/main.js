/* ============================================================
   SecureConnect — Main JavaScript
   Interactive 3D Hero, Navigation, Animations, Forms
   ============================================================ */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ============================================================
// DATA: Services, Projects, Testimonials
// ============================================================
const SERVICES = [
  {
    id: 'cftv',
    number: '01',
    icon: 'video',
    title: 'CFTV / Câmeras de Segurança',
    description: 'Instalação de câmeras IP, analógicas, PTZ, térmicas e fisheye. DVR/NVR com armazenamento local e nuvem. Monitoramento 24h via app.',
    features: ['Câmeras 4K/8K com IA', 'Detecção facial e de veículos', 'Armazenamento híbrido (local + nuvem)', 'Acesso remoto por smartphone', 'Visão noturna avançada'],
    link: 'servicos.html#cftv'
  },
  {
    id: 'alarmes',
    number: '02',
    icon: 'bell',
    title: 'Alarmes & Sensores',
    description: 'Sistemas de alarme monitorados com sensores de movimento, abertura, quebra de vidro, fumaça e inundação. Central com comunicação GPRS/Wi-Fi/Ethernet.',
    features: ['Sensores sem fio (bateria 3 anos)', 'Sirene interna e externa', 'App com armamento/desarme remoto', 'Notificações push em tempo real', 'Integração com CFTV'],
    link: 'servicos.html#alarmes'
  },
  {
    id: 'cerca',
    number: '03',
    icon: 'zap',
    title: 'Cerca Elétrica',
    description: 'Cerca elétrica perimetral com fios de aço inox, hastes isoladas e central de choque pulsativo. Certificada NR-10 e ABNT.',
    features: ['Fio de aço inox 304 (não enferruja)', 'Central com bateria de backup 24h', 'Alarme de corte/fuga de corrente', 'Sinalização visual (LED) e sonora', 'Garantia de 5 anos na estrutura'],
    link: 'servicos.html#cerca'
  },
  {
    id: 'acesso',
    number: '04',
    icon: 'key',
    title: 'Controle de Acesso',
    description: 'Fechaduras eletrônicas, leitores biométricos, RFID, keypad e reconhecimento facial. Integração com portaria remota e automação.',
    features: ['Biometria digital e facial', 'Cartões/tags RFID e NFC', 'App para abertura remota', 'Logs de acesso em nuvem', 'Integração com fechaduras smart'],
    link: 'servicos.html#acesso'
  },
  {
    id: 'cabeamento',
    number: '05',
    icon: 'cpu',
    title: 'Cabeamento Estruturado',
    description: 'Infraestrutura completa CAT5e, CAT6, CAT6a e Fibra Óptica. Patch panels, rack, organização e certificação Fluke.',
    features: ['Certificação Fluke DSX-8000', 'CAT6a para 10Gbps', 'Fibra monomodo/multimodo', 'Racks organizados e identificados', 'Documentação as-built completa'],
    link: 'servicos.html#cabeamento'
  },
  {
    id: 'wifi',
    number: '06',
    icon: 'wifi',
    title: 'Wi-Fi Corporativo & Residencial',
    description: 'Projeto de cobertura total com Access Points Ubiquiti, TP-Link Omada, MikroTik. Mesh, roaming contínuo, VLANs, captive portal.',
    features: ['Levantamento de site (heatmap)', 'Roaming rápido (802.11r/k/v)', 'VLANs para guests/IoT/Staff', 'Gerenciamento centralizado em nuvem', 'Garantia de cobertura 100%'],
    link: 'servicos.html#wifi'
  },
  {
    id: 'automacao',
    number: '07',
    icon: 'home',
    title: 'Automação Residencial',
    description: 'Smart home com protocolo Matter/Thread, Zigbee, Z-Wave. Iluminação, climatização, cortinas, áudio/vídeo, cenários e geofencing.',
    features: ['Compatível Alexa/Google Home/Apple Home', 'Protocolo Matter (futuro-proof)', 'Cenas e automações personalizadas', 'Controle por voz, app e painéis', 'Economia de energia até 30%'],
    link: 'servicos.html#automacao'
  }
];

const PROJECTS = [
  {
    id: 1,
    title: 'Condomínio Residencial Alto Padrão',
    location: 'Alphaville - SP',
    tags: ['CFTV 64 Câmeras', 'Cerca Elétrica 2km', 'Controle Acesso', 'Wi-Fi Áreas Comuns'],
    image: 'assets/projects/condominio-alphaville.jpg',
    category: 'Residencial'
  },
  {
    id: 2,
    title: 'Corporate Tower - Sede Empresa Tech',
    location: 'Vila Olímpia - SP',
    tags: ['Cabeamento CAT6a', 'Wi-Fi 6E Corporativo', 'CFTV IP 4K', 'Automação Salas'],
    image: 'assets/projects/corporate-tower.jpg',
    category: 'Corporativo'
  },
  {
    id: 3,
    title: 'Residência Inteligente Jardins',
    location: 'Jardins - SP',
    tags: ['Automação Matter', 'CFTV Discreto', 'Áudio Multiroom', 'Climatização Zonada'],
    image: 'assets/projects/residencia-jardins.jpg',
    category: 'Residencial'
  },
  {
    id: 4,
    title: 'Shopping Center Expansão',
    location: 'Campinas - SP',
    tags: ['CFTV 200+ Câmeras', 'Controle Acesso 50 Portas', 'Fibra Óptica 10km', 'Wi-Fi Público'],
    image: 'assets/projects/shopping-campinas.jpg',
    category: 'Comercial'
  },
  {
    id: 5,
    title: 'Indústria Farmacêutica',
    location: 'Hortolândia - SP',
    tags: ['CFTV Explosão-Prova', 'Cerca Elétrica Perimetral', 'Controle Acesso Biométrico', 'Rede Industrial'],
    image: 'assets/projects/industria-farma.jpg',
    category: 'Industrial'
  },
  {
    id: 6,
    title: 'Escola Internacional Bilíngue',
    location: 'Tamboré - SP',
    tags: ['CFTV com IA', 'Controle Acesso Catracas', 'Wi-Fi Alta Densidade', 'Alarme Incêndio'],
    image: 'assets/projects/escola-bilingue.jpg',
    category: 'Educação'
  }
];

const TESTIMONIALS = [
  {
    name: 'Roberto Almeida',
    role: 'Síndico - Condomínio Horizonte',
    text: 'Contratamos a SecureConnect para modernizar todo o sistema de segurança do condomínio. Desde o projeto até a instalação, tudo foi impecável. O suporte pós-venda é diferenciado — qualquer dúvida eles resolvem em minutos.',
    rating: 5,
    avatar: 'RA'
  },
  {
    name: 'Mariana Santos',
    role: 'Diretora de TI - TechFlow Solutions',
    text: 'Precisávamos de uma rede corporativa robusta para 200 colaboradores com Wi-Fi 6E, VLANs segregadas e gerenciamento centralizado. A equipe entregou no prazo, documentou tudo e ainda treinou nossa equipe interna. Recomendo de olhos fechados.',
    rating: 5,
    avatar: 'MS'
  },
  {
    name: 'Carlos Eduardo',
    role: 'Proprietário - Residência Jardins',
    text: 'Transformaram minha casa em uma smart home completa com Matter. Luzes, ar-condicionado, cortinas, som, câmeras — tudo integrado no Apple Home. A automação de "Chegada/ Saída" com geofencing funciona perfeitamente. Excelente custo-benefício.',
    rating: 5,
    avatar: 'CE'
  },
  {
    name: 'Fernanda Lima',
    role: 'Gerente Facilities - Shopping Norte',
    text: 'Gerenciamos um shopping com 300 lojas. A SecureConnect assumiu o CFTV, controle de acesso e cerca perimetral. Reduziram em 40% os falsos alarmes com IA nas câmeras. A equipe de plantão 24h já resolveu 3 incidentes críticos madrugada adentro. Parceria de confiança.',
    rating: 5,
    avatar: 'FL'
  }
];

const ICONS = {
  video: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`,
  bell: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  zap: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  key: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3"/><circle cx="11" cy="11" r="2"/></svg>`,
  cpu: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="15" x2="4" y2="15"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="15" x2="23" y2="15"/></svg>`,
  wifi: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`,
  home: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`
};

const STAR_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;

// ============================================================
// THREE.JS 3D HERO SCENE
// ============================================================
class Hero3DScene {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    this.camera.position.set(0, 3, 8);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(this.canvas.clientWidth, this.canvas.clientHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;

    // Controls (subtle orbit for desktop)
    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.enablePan = false;
    this.controls.enableZoom = false;
    this.controls.minPolarAngle = Math.PI / 3;
    this.controls.maxPolarAngle = Math.PI / 1.8;
    this.controls.autoRotate = true;
    this.controls.autoRotateSpeed = 0.3;

    // Mouse parallax
    this.mouse = new THREE.Vector2(0, 0);
    this.targetRotation = new THREE.Euler(0, 0, 0);
    this.currentRotation = new THREE.Euler(0, 0, 0);

    this.objects = [];
    this.glowMeshes = [];

    this.init();
    this.createScene();
    this.bindEvents();
    this.animate();
  }

  init() {
    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    this.scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0x00ffff, 1.5);
    dirLight.position.set(5, 10, 7);
    this.scene.add(dirLight);

    const dirLight2 = new THREE.DirectionalLight(0x00ffc8, 1);
    dirLight2.position.set(-5, 5, -7);
    this.scene.add(dirLight2);

    // Point lights for glow
    const pointLight1 = new THREE.PointLight(0x00ffff, 2, 20);
    pointLight1.position.set(3, 3, 3);
    this.scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x00ffc8, 1.5, 15);
    pointLight2.position.set(-3, 2, -3);
    this.scene.add(pointLight2);

    // Fog for depth
    this.scene.fog = new THREE.FogExp2(0x0a0f1a, 0.08);
  }

  createScene() {
    this.createBuilding();
    this.createCameras();
    this.createNetworkCables();
    this.createAccessPoints();
    this.createSensors();
    this.createFence();
    this.createParticles();
  }

  // Main building structure
  createBuilding() {
    const buildingGroup = new THREE.Group();

    // Base platform
    const baseGeo = new THREE.BoxGeometry(6, 0.3, 4);
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.7,
      metalness: 0.2
    });
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.y = -0.15;
    buildingGroup.add(base);

    // Main building body
    const bodyGeo = new THREE.BoxGeometry(4.5, 3.5, 3);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      roughness: 0.5,
      metalness: 0.3
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = 1.6;
    buildingGroup.add(body);

    // Roof
    const roofGeo = new THREE.ConeGeometry(3.5, 1, 4);
    const roofMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.4,
      metalness: 0.5
    });
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.position.y = 3.85;
    roof.rotation.y = Math.PI / 4;
    buildingGroup.add(roof);

    // Windows (glowing)
    const windowMat = new THREE.MeshBasicMaterial({
      color: 0x00ffff,
      transparent: true,
      opacity: 0.6
    });

    for (let floor = 0; floor < 3; floor++) {
      for (let side = 0; side < 4; side++) {
        const winGeo = new THREE.PlaneGeometry(0.6, 0.5);
        const win = new THREE.Mesh(winGeo, windowMat.clone());

        const angle = (side / 4) * Math.PI * 2;
        const radius = 2.4;
        win.position.set(
          Math.sin(angle) * radius,
          0.5 + floor * 1.1,
          Math.cos(angle) * radius
        );
        win.lookAt(0, win.position.y, 0);
        buildingGroup.add(win);
        this.glowMeshes.push({ mesh: win, baseOpacity: 0.6, color: 0x00ffff });
      }
    }

    // Door
    const doorGeo = new THREE.PlaneGeometry(1, 1.8);
    const doorMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.3,
      metalness: 0.7
    });
    const door = new THREE.Mesh(doorGeo, doorMat);
    door.position.set(0, 1, 1.51);
    buildingGroup.add(door);

    this.scene.add(buildingGroup);
    this.objects.push({ mesh: buildingGroup, type: 'building', floatOffset: 0, floatSpeed: 0 });
  }

  // Security cameras
  createCameras() {
    const camPositions = [
      { pos: new THREE.Vector3(-2.5, 3.5, 2), rot: new THREE.Euler(0, -0.5, 0) },
      { pos: new THREE.Vector3(2.5, 3.5, 2), rot: new THREE.Euler(0, 0.5, 0) },
      { pos: new THREE.Vector3(0, 3.5, -2.2), rot: new THREE.Euler(0, Math.PI, 0) },
      { pos: new THREE.Vector3(-2.2, 2, 2.5), rot: new THREE.Euler(-0.3, -0.8, 0) },
      { pos: new THREE.Vector3(2.2, 2, 2.5), rot: new THREE.Euler(-0.3, 0.8, 0) }
    ];

    camPositions.forEach((cp, i) => {
      const camGroup = new THREE.Group();

      // Camera body
      const bodyGeo = new THREE.BoxGeometry(0.4, 0.3, 0.5);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        roughness: 0.4,
        metalness: 0.6
      });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      camGroup.add(body);

      // Lens
      const lensGeo = new THREE.CylinderGeometry(0.12, 0.15, 0.2, 16);
      const lensMat = new THREE.MeshPhysicalMaterial({
        color: 0x00ffff,
        transmission: 0.9,
        thickness: 0.1,
        roughness: 0,
        metalness: 0,
        clearcoat: 1
      });
      const lens = new THREE.Mesh(lensGeo, lensMat);
      lens.rotation.x = Math.PI / 2;
      lens.position.z = 0.35;
      camGroup.add(lens);

      // Lens glow
      const glowGeo = new THREE.SphereGeometry(0.18, 16, 16);
      const glowMat = new THREE.MeshBasicMaterial({
        color: 0x00ffff,
        transparent: true,
        opacity: 0.3
      });
      const glow = new THREE.Mesh(glowGeo, glowMat);
      glow.position.z = 0.4;
      camGroup.add(glow);
      this.glowMeshes.push({ mesh: glow, baseOpacity: 0.3, pulseSpeed: 1 + i * 0.3 });

      // Mounting arm
      const armGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.6, 8);
      const armMat = new THREE.MeshStandardMaterial({ color: 0x2d3a4f, roughness: 0.5, metalness: 0.7 });
      const arm = new THREE.Mesh(armGeo, armMat);
      arm.position.y = -0.45;
      camGroup.add(arm);

      camGroup.position.copy(cp.pos);
      camGroup.rotation.copy(cp.rot);

      this.scene.add(camGroup);
      this.objects.push({
        mesh: camGroup,
        type: 'camera',
        lens: lens,
        glow: glow,
        floatOffset: i * 0.5,
        floatSpeed: 0.5,
        swayAmount: 0.05
      });
    });
  }

  // Network cables with data flow
  createNetworkCables() {
    const cablePaths = [
      // From building to cameras
      { start: new THREE.Vector3(0, 1.5, 1.5), end: new THREE.Vector3(-2.5, 3.5, 2), color: 0x00ffff },
      { start: new THREE.Vector3(0, 1.5, 1.5), end: new THREE.Vector3(2.5, 3.5, 2), color: 0x00ffff },
      { start: new THREE.Vector3(0, 1.5, 1.5), end: new THREE.Vector3(0, 3.5, -2.2), color: 0x00ffff },
      // Ground cables
      { start: new THREE.Vector3(-2, -0.15, 0), end: new THREE.Vector3(-3.5, -0.15, 3), color: 0x00ffc8 },
      { start: new THREE.Vector3(2, -0.15, 0), end: new THREE.Vector3(3.5, -0.15, -3), color: 0x00ffc8 }
    ];

    cablePaths.forEach((cp, i) => {
      const curve = new THREE.QuadraticBezierCurve3(
        cp.start,
        new THREE.Vector3(
          (cp.start.x + cp.end.x) / 2,
          Math.max(cp.start.y, cp.end.y) + 0.5,
          (cp.start.z + cp.end.z) / 2
        ),
        cp.end
      );

      const points = curve.getPoints(20);
      const geo = new THREE.BufferGeometry().setFromPoints(points);

      // Cable tube
      const tubeGeo = new THREE.TubeGeometry(curve, 20, 0.03, 8, false);
      const tubeMat = new THREE.MeshStandardMaterial({
        color: cp.color,
        roughness: 0.3,
        metalness: 0.8,
        emissive: cp.color,
        emissiveIntensity: 0.2
      });
      const tube = new THREE.Mesh(tubeGeo, tubeMat);
      this.scene.add(tube);

      // Data flow particles
      const particleGeo = new THREE.BufferGeometry();
      const particleCount = 15;
      const positions = new Float32Array(particleCount * 3);
      const sizes = new Float32Array(particleCount);
      const progress = new Float32Array(particleCount);

      for (let j = 0; j < particleCount; j++) {
        progress[j] = j / particleCount;
        sizes[j] = 0.05 + Math.random() * 0.03;
      }
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      particleGeo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
      particleGeo.setAttribute('progress', new THREE.BufferAttribute(progress, 1));

      const particleMat = new THREE.PointsMaterial({
        color: cp.color,
        size: 0.08,
        transparent: true,
        opacity: 0.8,
        sizeAttenuation: true
      });

      const particles = new THREE.Points(particleGeo, particleMat);
      this.scene.add(particles);

      this.objects.push({
        type: 'cable',
        tube: tube,
        particles: particles,
        curve: curve,
        progress: progress,
        speed: 0.008 + i * 0.002,
        color: cp.color
      });
    });
  }

  // Wi-Fi Access Points
  createAccessPoints() {
    const apPositions = [
      new THREE.Vector3(-3, 2.5, 0),
      new THREE.Vector3(3, 2.5, 0),
      new THREE.Vector3(0, 2.5, -3)
    ];

    apPositions.forEach((pos, i) => {
      const apGroup = new THREE.Group();

      // AP body (square)
      const bodyGeo = new THREE.BoxGeometry(0.5, 0.1, 0.5);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        roughness: 0.4,
        metalness: 0.6
      });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      apGroup.add(body);

      // LED ring
      const ringGeo = new THREE.RingGeometry(0.2, 0.25, 32);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x00ffc8,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.6
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.08;
      apGroup.add(ring);
      this.glowMeshes.push({ mesh: ring, baseOpacity: 0.6, pulseSpeed: 1.5 + i * 0.4 });

      // Wi-Fi signal waves
      for (let w = 0; w < 3; w++) {
        const waveGeo = new THREE.RingGeometry(0.3 + w * 0.15, 0.35 + w * 0.15, 32);
        const waveMat = new THREE.MeshBasicMaterial({
          color: 0x00ffff,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.15
        });
        const wave = new THREE.Mesh(waveGeo, waveMat);
        wave.rotation.x = -Math.PI / 2;
        wave.position.y = 0.12 + w * 0.02;
        wave.userData = { baseScale: 1, waveIndex: w, delay: w * 0.3 };
        apGroup.add(wave);
        this.glowMeshes.push({ mesh: wave, baseOpacity: 0.15, wave: true, waveIndex: w });
      }

      apGroup.position.copy(pos);
      this.scene.add(apGroup);
      this.objects.push({ mesh: apGroup, type: 'ap', floatOffset: i * 0.7, floatSpeed: 0.4 });
    });
  }

  // Sensors (motion, door/window)
  createSensors() {
    const sensorPositions = [
      { pos: new THREE.Vector3(-2.2, 1.2, 1.5), type: 'motion' },
      { pos: new THREE.Vector3(2.2, 1.2, 1.5), type: 'motion' },
      { pos: new THREE.Vector3(-1.8, 0.5, 1.51), type: 'door' },
      { pos: new THREE.Vector3(1.8, 0.5, 1.51), type: 'door' },
      { pos: new THREE.Vector3(-2.25, 0.8, 0.5), type: 'window' },
      { pos: new THREE.Vector3(2.25, 0.8, 0.5), type: 'window' },
      { pos: new THREE.Vector3(-2.25, 0.8, -0.5), type: 'window' },
      { pos: new THREE.Vector3(2.25, 0.8, -0.5), type: 'window' }
    ];

    sensorPositions.forEach((sp, i) => {
      const sensorGroup = new THREE.Group();

      if (sp.type === 'motion') {
        // PIR sensor
        const bodyGeo = new THREE.BoxGeometry(0.3, 0.3, 0.15);
        const bodyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.4 });
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        sensorGroup.add(body);

        // Lens
        const lensGeo = new THREE.CylinderGeometry(0.08, 0.1, 0.1, 12);
        const lensMat = new THREE.MeshPhysicalMaterial({
          color: 0xff6b35,
          transmission: 0.8,
          roughness: 0,
          clearcoat: 1
        });
        const lens = new THREE.Mesh(lensGeo, lensMat);
        lens.rotation.x = Math.PI / 2;
        lens.position.z = 0.12;
        sensorGroup.add(lens);

        // Blink glow
        const glowGeo = new THREE.SphereGeometry(0.12, 8, 8);
        const glowMat = new THREE.MeshBasicMaterial({
          color: 0xff6b35,
          transparent: true,
          opacity: 0.4
        });
        const glow = new THREE.Mesh(glowGeo, glowMat);
        glow.position.z = 0.18;
        sensorGroup.add(glow);
        this.glowMeshes.push({ mesh: glow, baseOpacity: 0.4, blinkSpeed: 2 + i * 0.5, color: 0xff6b35 });
      } else if (sp.type === 'door') {
        // Door contact sensor (two parts)
        for (let p = 0; p < 2; p++) {
          const partGeo = new THREE.BoxGeometry(0.15, 0.4, 0.1);
          const partMat = new THREE.MeshStandardMaterial({ color: 0x2d3a4f, roughness: 0.5, metalness: 0.6 });
          const part = new THREE.Mesh(partGeo, partMat);
          part.position.x = (p - 0.5) * 0.2;
          sensorGroup.add(part);
        }
        // LED
        const ledGeo = new THREE.SphereGeometry(0.04, 8, 8);
        const ledMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
        const led = new THREE.Mesh(ledGeo, ledMat);
        led.position.set(0, 0.25, 0.08);
        sensorGroup.add(led);
        this.glowMeshes.push({ mesh: led, baseOpacity: 1, pulseSpeed: 1, color: 0x10b981 });
      } else {
        // Window sensor
        const bodyGeo = new THREE.BoxGeometry(0.2, 0.2, 0.1);
        const bodyMat = new THREE.MeshStandardMaterial({ color: 0x2d3a4f, roughness: 0.5, metalness: 0.6 });
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        sensorGroup.add(body);

        const ledGeo = new THREE.SphereGeometry(0.03, 8, 8);
        const ledMat = new THREE.MeshBasicMaterial({ color: 0x00ffff });
        const led = new THREE.Mesh(ledGeo, ledMat);
        led.position.z = 0.08;
        sensorGroup.add(led);
        this.glowMeshes.push({ mesh: led, baseOpacity: 0.8, pulseSpeed: 1.2, color: 0x00ffff });
      }

      sensorGroup.position.copy(sp.pos);
      this.scene.add(sensorGroup);
      this.objects.push({ mesh: sensorGroup, type: 'sensor', sensorType: sp.type, floatOffset: i * 0.3, floatSpeed: 0.3 });
    });
  }

  // Electric fence
  createFence() {
    const fenceGroup = new THREE.Group();

    // Posts
    const postGeo = new THREE.CylinderGeometry(0.05, 0.05, 2.5, 8);
    const postMat = new THREE.MeshStandardMaterial({ color: 0x2d3a4f, roughness: 0.6, metalness: 0.7 });

    const postPositions = [
      [-4, 0, -3], [4, 0, -3], [-4, 0, 3], [4, 0, 3],
      [-4, 0, 0], [4, 0, 0]
    ];

    postPositions.forEach((pp, i) => {
      const post = new THREE.Mesh(postGeo, postMat);
      post.position.set(pp[0], 1.25, pp[1]);
      fenceGroup.add(post);

      // Insulators
      for (let w = 0; w < 3; w++) {
        const insGeo = new THREE.TorusGeometry(0.08, 0.03, 8, 16);
        const insMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0 });
        const ins = new THREE.Mesh(insGeo, insMat);
        ins.position.set(pp[0], 0.5 + w * 0.5, pp[1]);
        ins.rotation.x = Math.PI / 2;
        fenceGroup.add(ins);
      }
    });

    // Wires with spark effect
    for (let w = 0; w < 3; w++) {
      const y = 0.5 + w * 0.5;
      const wireGeo = new THREE.BufferGeometry();
      const wirePoints = [];
      for (let x = -4; x <= 4; x += 0.2) {
        wirePoints.push(new THREE.Vector3(x, y, -3));
      }
      wireGeo.setFromPoints(wirePoints);
      const wireMat = new THREE.LineBasicMaterial({ color: 0x00ffff, transparent: true, opacity: 0.6 });
      const wire = new THREE.Line(wireGeo, wireMat);
      fenceGroup.add(wire);

      // Spark particles
      const sparkGeo = new THREE.BufferGeometry();
      const sparkCount = 20;
      const sparkPositions = new Float32Array(sparkCount * 3);
      const sparkLife = new Float32Array(sparkCount);
      const sparkSpeed = new Float32Array(sparkCount);

      for (let s = 0; s < sparkCount; s++) {
        sparkLife[s] = Math.random();
        sparkSpeed[s] = 0.01 + Math.random() * 0.02;
      }
      sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
      sparkGeo.setAttribute('life', new THREE.BufferAttribute(sparkLife, 1));
      sparkGeo.setAttribute('speed', new THREE.BufferAttribute(sparkSpeed, 1));

      const sparkMat = new THREE.PointsMaterial({
        color: 0xffff00,
        size: 0.08,
        transparent: true,
        opacity: 0.8,
        sizeAttenuation: true
      });
      const sparks = new THREE.Points(sparkGeo, sparkMat);
      fenceGroup.add(sparks);

      this.objects.push({
        type: 'fence',
        wire: wire,
        sparks: sparks,
        sparkPositions: sparkPositions,
        sparkLife: sparkLife,
        sparkSpeed: sparkSpeed,
        y: y,
        wireIndex: w
      });
    }

    fenceGroup.position.y = -0.15;
    this.scene.add(fenceGroup);
    this.objects.push({ mesh: fenceGroup, type: 'fence-group' });
  }

  // Ambient particles
  createParticles() {
    const particleGeo = new THREE.BufferGeometry();
    const count = 200;
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = Math.random() * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

      velocities[i * 3] = (Math.random() - 0.5) * 0.002;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.001;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.002;

      sizes[i] = 0.02 + Math.random() * 0.04;

      const colorChoice = Math.random();
      if (colorChoice < 0.5) {
        colors[i * 3] = 0; colors[i * 3 + 1] = 0.83; colors[i * 3 + 2] = 1; // cyan
      } else if (colorChoice < 0.75) {
        colors[i * 3] = 0; colors[i * 3 + 1] = 1; colors[i * 3 + 2] = 0.78; // mint
      } else {
        colors[i * 3] = 1; colors[i * 3 + 1] = 0.42; colors[i * 3 + 2] = 0.21; // orange
      }
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));
    particleGeo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.05,
      transparent: true,
      opacity: 0.4,
      sizeAttenuation: true,
      vertexColors: true
    });

    this.particles = new THREE.Points(particleGeo, particleMat);
    this.scene.add(this.particles);
  }

  bindEvents() {
    // Mouse move for parallax
    document.addEventListener('mousemove', (e) => {
      this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

      this.targetRotation.y = this.mouse.x * 0.15;
      this.targetRotation.x = this.mouse.y * 0.1;
    });

    // Touch for mobile
    document.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        this.mouse.x = (touch.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(touch.clientY / window.innerHeight) * 2 + 1;
        this.targetRotation.y = this.mouse.x * 0.15;
        this.targetRotation.x = this.mouse.y * 0.1;
      }
    }, { passive: true });

    // Resize
    window.addEventListener('resize', () => this.onResize());

    // Hide hint on interaction
    let hintHidden = false;
    const hideHint = () => {
      if (!hintHidden) {
        hintHidden = true;
        const hint = document.getElementById('hero-3d-hint');
        if (hint) hint.style.opacity = '0';
      }
    };
    this.canvas.addEventListener('mousedown', hideHint, { once: true });
    this.canvas.addEventListener('touchstart', hideHint, { once: true });
  }

  onResize() {
    const width = this.canvas.clientWidth;
    const height = this.canvas.clientHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    const time = performance.now() * 0.001;

    // Smooth camera rotation lerp
    this.currentRotation.x += (this.targetRotation.x - this.currentRotation.x) * 0.03;
    this.currentRotation.y += (this.targetRotation.y - this.currentRotation.y) * 0.03;
    this.camera.rotation.x = this.currentRotation.x;
    this.camera.rotation.y = this.currentRotation.y;

    // Auto-rotate when no mouse interaction
    if (Math.abs(this.mouse.x) < 0.01 && Math.abs(this.mouse.y) < 0.01) {
      this.controls.autoRotate = true;
    } else {
      this.controls.autoRotate = false;
    }
    this.controls.update();

    // Animate objects
    this.objects.forEach(obj => {
      switch (obj.type) {
        case 'camera':
          // Gentle floating
          obj.mesh.position.y = obj.mesh.position.y + Math.sin(time * obj.floatSpeed + obj.floatOffset) * 0.002;
          // Subtle sway
          obj.mesh.rotation.z = Math.sin(time * 0.3 + obj.floatOffset) * obj.swayAmount;
          // Lens glow pulse
          if (obj.glow) {
            obj.glow.material.opacity = obj.glowMeshes.find(g => g.mesh === obj.glow)?.baseOpacity * (0.7 + Math.sin(time * 2 + obj.floatOffset) * 0.3) ?? 0.3;
            obj.glow.scale.setScalar(0.9 + Math.sin(time * 2 + obj.floatOffset) * 0.1);
          }
          break;

        case 'cable':
          // Data flow animation
          const positions = obj.particles.geometry.attributes.position.array;
          const progress = obj.progress;
          const curve = obj.curve;

          for (let i = 0; i < progress.length; i++) {
            progress[i] += obj.speed;
            if (progress[i] > 1) progress[i] = 0;
            const point = curve.getPoint(progress[i]);
            positions[i * 3] = point.x;
            positions[i * 3 + 1] = point.y;
            positions[i * 3 + 2] = point.z;
          }
          obj.particles.geometry.attributes.position.needsUpdate = true;
          break;

        case 'ap':
          obj.mesh.position.y += Math.sin(time * obj.floatSpeed + obj.floatOffset) * 0.003;
          break;

        case 'sensor':
          obj.mesh.position.y += Math.sin(time * obj.floatSpeed + obj.floatOffset) * 0.002;
          break;

        case 'fence':
          // Spark animation
          const sparkPositions = obj.sparkPositions;
          const sparkLife = obj.sparkLife;
          const sparkSpeed = obj.sparkSpeed;

          for (let i = 0; i < sparkLife.length; i++) {
            sparkLife[i] += sparkSpeed[i];
            if (sparkLife[i] > 1) {
              sparkLife[i] = 0;
              sparkPositions[i * 3] = -4 + Math.random() * 8;
              sparkPositions[i * 3 + 1] = obj.y + (Math.random() - 0.5) * 0.1;
              sparkPositions[i * 3 + 2] = -3;
              sparkSpeed[i] = 0.015 + Math.random() * 0.02;
            }
            const life = sparkLife[i];
            const alpha = life < 0.1 ? life * 10 : (life > 0.9 ? (1 - life) * 10 : 1);
            sparkPositions[i * 3 + 1] = obj.y + Math.sin(time * 10 + i) * 0.02;
          }
          obj.sparks.geometry.attributes.position.needsUpdate = true;
          break;
      }
    });

    // Glow meshes animation
    this.glowMeshes.forEach(glow => {
      if (glow.pulseSpeed) {
        glow.mesh.material.opacity = glow.baseOpacity * (0.6 + Math.sin(time * glow.pulseSpeed) * 0.4);
        if (glow.mesh.scale) {
          glow.mesh.scale.setScalar(0.95 + Math.sin(time * glow.pulseSpeed) * 0.05);
        }
      }
      if (glow.blinkSpeed) {
        glow.mesh.material.opacity = glow.baseOpacity * (0.3 + (Math.sin(time * glow.blinkSpeed) > 0 ? 0.7 : 0));
      }
      if (glow.wave) {
        const scale = 1 + time * 0.5 + glow.waveIndex * 0.3;
        glow.mesh.scale.setScalar((scale % 2) + 0.5);
        glow.mesh.material.opacity = glow.baseOpacity * (1 - (scale % 2) * 0.5);
      }
    });

    // Particles
    if (this.particles) {
      const positions = this.particles.geometry.attributes.position.array;
      const velocities = this.particles.geometry.attributes.velocity.array;

      for (let i = 0; i < positions.length / 3; i++) {
        positions[i * 3] += velocities[i * 3];
        positions[i * 3 + 1] += velocities[i * 3 + 1];
        positions[i * 3 + 2] += velocities[i * 3 + 2];

        // Wrap around
        if (positions[i * 3] > 10) positions[i * 3] = -10;
        if (positions[i * 3] < -10) positions[i * 3] = 10;
        if (positions[i * 3 + 1] > 8) positions[i * 3 + 1] = 0;
        if (positions[i * 3 + 1] < 0) positions[i * 3 + 1] = 8;
        if (positions[i * 3 + 2] > 10) positions[i * 3 + 2] = -10;
        if (positions[i * 3 + 2] < -10) positions[i * 3 + 2] = 10;
      }
      this.particles.geometry.attributes.position.needsUpdate = true;
      this.particles.rotation.y += 0.0001;
    }

    this.renderer.render(this.scene, this.camera);
  }
}

// ============================================================
// UTILITY FUNCTIONS
// ============================================================
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function createElement(html) {
  const template = document.createElement('template');
  template.innerHTML = html.trim();
  return template.content.firstChild;
}

function countUp(element, target, duration = 2000) {
  let start = 0;
  const startTime = performance.now();
  const suffix = element.dataset.suffix || '';

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    element.textContent = current.toLocaleString('pt-BR') + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// ============================================================
// RENDER FUNCTIONS
// ============================================================
function renderServices() {
  const grid = $('#services-grid');
  if (!grid) return;

  SERVICES.forEach((service, i) => {
    const card = createElement(`
      <article class="card service-card reveal" style="animation-delay: ${i * 100}ms">
        <div class="card-icon">${ICONS[service.icon]}</div>
        <div class="service-number">${service.number}</div>
        <h3 class="service-title">${service.title}</h3>
        <p class="service-description">${service.description}</p>
        <ul class="service-features">
          ${service.features.map(f => `<li class="service-feature"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>${f}</li>`).join('')}
        </ul>
        <a href="${service.link}" class="service-link">
          Saiba mais
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </a>
      </article>
    `);
    grid.appendChild(card);
  });
}

function renderProjects() {
  const grid = $('#projects-grid');
  if (!grid) return;

  PROJECTS.forEach((project, i) => {
    const card = createElement(`
      <article class="project-card card reveal" style="animation-delay: ${i * 100}ms">
        <div class="project-image">
          <div style="width:100%;height:100%;background:linear-gradient(135deg,var(--color-primary-light),var(--color-surface-elevated));display:flex;align-items:center;justify-content:center;color:var(--color-text-muted);">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>
          </div>
          <div class="project-overlay">
            <div>
              <div class="project-tags">
                ${project.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
              </div>
              <h3 class="project-title">${project.title}</h3>
              <p class="project-location">${project.location}</p>
            </div>
          </div>
        </div>
        <div style="padding: var(--space-5);">
          <span class="project-tag" style="background:rgba(0,212,255,0.1);border-color:rgba(0,212,255,0.3);font-size:var(--text-xs);padding:var(--space-1) var(--space-3);border-radius:var(--radius-full);">${project.category}</span>
        </div>
      </article>
    `);
    grid.appendChild(card);
  });
}

function renderTestimonials() {
  const grid = $('#testimonials-grid');
  if (!grid) return;

  TESTIMONIALS.forEach((t, i) => {
    const card = createElement(`
      <article class="card testimonial-card reveal" style="animation-delay: ${i * 100}ms">
        <div class="testimonial-stars">${STAR_SVG.repeat(t.rating)}</div>
        <p class="testimonial-text">"${t.text}"</p>
        <div class="testimonial-author">
          <div class="testimonial-avatar">${t.avatar}</div>
          <div>
            <div class="testimonial-name">${t.name}</div>
            <div class="testimonial-role">${t.role}</div>
          </div>
        </div>
      </article>
    `);
    grid.appendChild(card);
  });
}

// ============================================================
// NAVIGATION
// ============================================================
function initNavigation() {
  const header = $('#header');
  const navToggle = $('#nav-toggle');
  const navMobile = $('#nav-mobile');
  const iconMenu = navToggle?.querySelector('.icon-menu');
  const iconClose = navToggle?.querySelector('.icon-close');

  // Scroll effect
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 50) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
    lastScroll = currentScroll;
  }, { passive: true });

  // Mobile menu toggle
  if (navToggle && navMobile) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMobile.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
      iconMenu.style.display = isOpen ? 'none' : 'block';
      iconClose.style.display = isOpen ? 'block' : 'none';
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    $$('.nav-mobile .nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMobile.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        iconMenu.style.display = 'block';
        iconClose.style.display = 'none';
        document.body.style.overflow = '';
      });
    });
  }

  // Active nav link highlighting
  const currentPage = document.body.dataset.page || 'home';
  $$('.nav-link').forEach(link => {
    if (link.dataset.page === currentPage) link.classList.add('active');
    else link.classList.remove('active');
  });
}

// ============================================================
// SCROLL REVEAL
// ============================================================
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  $$('.reveal').forEach(el => observer.observe(el));
}

// ============================================================
// STATS COUNTER
// ============================================================
function initStatsCounter() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        $$('.stat-value[data-count]').forEach(el => {
          const target = parseInt(el.dataset.count, 10);
          countUp(el, target);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const heroStats = $('.hero-stats');
  if (heroStats) observer.observe(heroStats);
}

// ============================================================
// BACK TO TOP
// ============================================================
function initBackToTop() {
  const btn = $('#back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) btn.classList.add('visible');
    else btn.classList.remove('visible');
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ============================================================
// WHATSAPP FLOAT
// ============================================================
function initWhatsAppFloat() {
  const float = $('#whatsapp-float');
  if (!float) return;

  // Show after 3 seconds
  setTimeout(() => {
    float.style.opacity = '1';
    float.style.transform = 'translateY(0)';
  }, 3000);
}

// ============================================================
// SMOOTH ANCHOR SCROLL
// ============================================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = $('#header')?.offsetHeight || 72;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        target.focus({ preventScroll: true });
      }
    });
  });
}

// ============================================================
// MAIN INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  // Set page identifier for nav highlighting
  const path = window.location.pathname;
  let page = 'home';
  if (path.includes('servicos')) page = 'servicos';
  else if (path.includes('sobre')) page = 'sobre';
  else if (path.includes('portfolio')) page = 'portfolio';
  else if (path.includes('contato')) page = 'contato';
  document.body.dataset.page = page;

  // Render dynamic content (serviços, projetos, depoimentos)
  renderServices();
  renderProjects();
  renderTestimonials();

  // Initialize modules que não dependem de internet
  initNavigation();
  initScrollReveal();
  initStatsCounter();
  initBackToTop();
  initWhatsAppFloat();
  initSmoothScroll();

  // Initialize 3D Hero Scene (só se houver suporte/internet)
  try {
    if (document.getElementById('hero-3d-canvas')) {
      new Hero3DScene('hero-3d-canvas');
    }
  } catch (e) {
    console.warn('Three.js não pôde ser carregado (sem internet ou CDN bloqueado).', e);
  }

  // Preload hero canvas (animação de partículas 2D, funciona offline)
  const heroCanvas = $('#hero-canvas');
  if (heroCanvas) {
    const ctx = heroCanvas.getContext('2d');
    let particles = [];

    function resizeHeroCanvas() {
      heroCanvas.width = heroCanvas.clientWidth * window.devicePixelRatio;
      heroCanvas.height = heroCanvas.clientHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

      particles = [];
      const count = Math.min(80, Math.floor(heroCanvas.clientWidth / 15));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * heroCanvas.clientWidth,
          y: Math.random() * heroCanvas.clientHeight,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          radius: 1 + Math.random() * 2,
          color: Math.random() > 0.5 ? 'rgba(0,212,255,' : 'rgba(0,255,200,',
          opacity: 0.1 + Math.random() * 0.3
        });
      }
    }

    function animateHeroCanvas() {
      const w = heroCanvas.clientWidth;
      const h = heroCanvas.clientHeight;

      ctx.clearRect(0, 0, w, h);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color + p.opacity + ')';
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0,212,255,${0.05 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animateHeroCanvas);
    }

    resizeHeroCanvas();
    animateHeroCanvas();
    window.addEventListener('resize', resizeHeroCanvas);
  }
});

// ============================================================
// SERVICE WORKER REGISTRATION (PWA)
// ============================================================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}