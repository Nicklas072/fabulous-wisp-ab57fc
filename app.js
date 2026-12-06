// Ensure page always starts at top (0, 0) upon opening/reloading if no section hash is in URL
if (typeof window !== 'undefined' && !window.location.hash) {
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
}

// Ícono vectorial de báscula de mostrador para tarjetas y animación de vuelo hacia el nav
const CARD_BASCULA_SVG = `
    <svg viewBox="0 0 24 24" class="card-heart-svg card-scale-svg" aria-hidden="true">
        <path d="M4 4.5h16l-1.3 2H5.3L4 4.5Z" />
        <path d="M12 6.5v2" />
        <path d="M6.5 8.5h11a1.5 1.5 0 0 1 1.48 1.26l1.3 8.5A1.5 1.5 0 0 1 18.8 20H5.2a1.5 1.5 0 0 1-1.48-1.74l1.3-8.5A1.5 1.5 0 0 1 6.5 8.5Z" />
        <circle cx="12" cy="14.5" r="3.4" />
        <path d="M12 14.5l1.8-1.8" />
        <circle cx="12" cy="14.5" r="0.65" fill="currentColor" stroke="none" />
    </svg>
`;

// Helper para renderizar la pastilla minimalista con báscula "+ Pesar" / "✓ Pesado" en las tarjetas
const createCardWeighButton = (item) => `
    <button type="button" class="card-heart-btn card-weigh-pill" data-id="${item.id}" aria-label="Pesar ${item.name} en mi balanza" title="Agregar a mi balanza">
        ${CARD_BASCULA_SVG}
        <span class="weigh-pill-default">+ Pesar</span>
        <span class="weigh-pill-active">✓ Pesado</span>
    </button>
`;

// --- Scroll handler with requestAnimationFrame and passive listener ---
let lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0;
let ticking = false;

const updateScrollState = () => {
    if (lastScrollY > 50) {
        document.body.classList.add('scrolled');
    } else {
        document.body.classList.remove('scrolled');
    }

    // Control dinámico del toldo blanco y negro:
    // Permanece oculto en el Hero para no duplicar el toldo de la foto, y se despliega con animación al salir del Hero
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        const heroRect = heroSection.getBoundingClientRect();
        // Punto de aparición calibrado para activarse apenas un poco más abajo en el scroll
        const triggerPoint = Math.min(window.innerHeight * 0.40, heroSection.offsetHeight * 0.48);
        if (heroRect.bottom <= triggerPoint || lastScrollY > 430) {
            document.body.classList.add('past-hero');
        } else {
            document.body.classList.remove('past-hero');
        }
    }

    ticking = false;
};

const onScroll = () => {
    lastScrollY = window.scrollY;
    if (!ticking) {
        window.requestAnimationFrame(updateScrollState);
        ticking = true;
    }
};

window.addEventListener('scroll', onScroll, { passive: true });

// Initialize Lucide Icons and AOS
document.addEventListener('DOMContentLoaded', () => {
    if (!window.location.hash) {
        window.scrollTo(0, 0);
    }
    lucide.createIcons();
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 50
        });
    }

    // Add ready class to body to trigger rollout animation
    setTimeout(() => {
        document.body.classList.add('ready');
    }, 50);

    // Initial check for scroll state on load
    lastScrollY = window.scrollY;
    updateScrollState();
});

// --- Tarifas por Categoría (USD por Kilo) ---
const CATEGORY_RATES = {
    platos: 16.50,
    fuentes: 29.50,
    vasos: 29.50,
    tazas: 29.50,
    bowls: 29.50,
    ensaladeras: 29.50
};

const CATEGORY_LABELS = {
    todos: 'Todas las piezas',
    platos: 'Platos',
    tazas: 'Tazas',
    vasos: 'Vasos',
    bowls: 'Bowls',
    ensaladeras: 'Ensaladeras',
    fuentes: 'Fuentes'
};

const getRateForCategory = (cat) => CATEGORY_RATES[cat] || 16.50;

// --- Catálogo de Piezas Oficial BasKula ---
const CATALOG_ITEMS = [
    {
        id: 'ensaladera-nautica',
        name: 'Ensaladera Náutica',
        shortName: 'Ensaladera Náutica',
        category: 'ensaladeras',
        weight: 0.955,
        img: 'images/cutouts/ensaladera-nautica.webp?v=20261201_b',
        images: ['images/cutouts/ensaladera-nautica.webp?v=20261201_b'],
        dimensions: 'Ø 25 cm · Alto 9.5 cm',
        finish: 'Esmaltado Brillante Vítreo',
        story: 'Ensaladera artesanal portuguesa de perfil abierto con franjas azul marino pintadas a mano sobre base blanca.'
    },
    {
        id: 'plato-principal-coral',
        name: 'Plato Principal Coral',
        shortName: 'Plato Principal Coral',
        category: 'platos',
        weight: 0.840,
        img: 'images/cutouts/plato-principal-coral.webp?v=20261201_b',
        images: ['images/cutouts/plato-principal-coral.webp?v=20261201_b'],
        dimensions: 'Ø 27 cm · Alto 2.2 cm',
        finish: 'Esmaltado Satinado Suave',
        story: 'Plato playo de inspiración mediterránea con corona floral pincelada a mano en tonos coral y terracota.'
    },
    {
        id: 'taza-tiramisu',
        name: 'Taza Tiramisú',
        shortName: 'Taza Tiramisú',
        category: 'tazas',
        weight: 0.285,
        img: 'images/cutouts/taza-tiramisu.webp?v=20261127',
        images: ['images/cutouts/taza-tiramisu.webp?v=20261127']
    },
    {
        id: 'bowl-oliva-perlado',
        name: 'Bowl Oliva Perlado',
        shortName: 'Bowl Oliva Perlado',
        category: 'bowls',
        weight: 1.410,
        img: 'images/cutouts/bowl-oliva-perlado.webp?v=20261127',
        images: ['images/cutouts/bowl-oliva-perlado.webp?v=20261127']
    },
    {
        id: 'plato-hondo-ave-vintage',
        name: 'Plato Hondo Ave Vintage',
        shortName: 'Plato Hondo Ave',
        category: 'platos',
        weight: 0.585,
        shelfScale: 1.04,
        img: 'images/cutouts/plato-hondo-ave-vintage.webp?v=20261127',
        images: ['images/cutouts/plato-hondo-ave-vintage.webp?v=20261127']
    },
    {
        id: 'vaso-galleta',
        name: 'Vaso Galleta Rayas',
        shortName: 'Vaso Galleta',
        category: 'vasos',
        weight: 0.385,
        img: 'images/cutouts/vaso-galleta.webp?v=20261127',
        images: ['images/cutouts/vaso-galleta.webp?v=20261127']
    },
    {
        id: 'bowl-mini-lk-lutus-rojo',
        name: 'Bowl Mini LK Lutus Rojo',
        shortName: 'Bowl Mini LK Rojo',
        category: 'bowls',
        weight: 0.265,
        img: 'images/cutouts/bowl-mini-lk-lutus-rojo.webp?v=20261127',
        images: ['images/cutouts/bowl-mini-lk-lutus-rojo.webp?v=20261127']
    },
    {
        id: 'plato-postre-egipto',
        name: 'Plato Postre Egipto',
        shortName: 'Plato Postre Egipto',
        category: 'platos',
        weight: 0.510,
        img: 'images/cutouts/plato-postre-egipto.webp?v=20261127',
        images: ['images/cutouts/plato-postre-egipto.webp?v=20261127']
    },
    {
        id: 'bowl-nevado-rojo',
        name: 'Bowl Nevado Rojo',
        shortName: 'Bowl Nevado Rojo',
        category: 'bowls',
        weight: 0.465,
        img: 'images/cutouts/bowl-nevado-rojo.webp?v=20261129_b',
        images: ['images/cutouts/bowl-nevado-rojo.webp?v=20261129_b']
    },
    {
        id: 'taza-nautica',
        name: 'Taza Náutica',
        shortName: 'Taza Náutica',
        category: 'tazas',
        weight: 0.330,
        img: 'images/cutouts/taza-nautica.webp?v=20261125',
        images: ['images/cutouts/taza-nautica.webp?v=20261125'],
        dimensions: 'Ø 9 cm · Alto 11 cm',
        finish: 'Esmaltado Brillante Vítreo',
        story: 'Mug cerámico con asa ergonómica y franjas verticales azul marino, ideal para café, té o infusiones.'
    },
    {
        id: 'plato-principal-burdeos-perlado',
        name: 'Plato Principal Burdeos Perlado',
        shortName: 'Plato Principal Burdeos',
        category: 'platos',
        weight: 0.900,
        img: 'images/cutouts/plato-principal-burdeos-perlado.webp?v=20261127',
        images: ['images/cutouts/plato-principal-burdeos-perlado.webp?v=20261127']
    },
    {
        id: 'bowl-galleta',
        name: 'Bowl Galleta',
        shortName: 'Bowl Galleta',
        category: 'bowls',
        weight: 0.440,
        img: 'images/cutouts/bowl-galleta.webp?v=20261125',
        images: ['images/cutouts/bowl-galleta.webp?v=20261125'],
        dimensions: 'Ø 15 cm · Alto 7.5 cm',
        finish: 'Esmaltado Satinado Bicolor',
        story: 'Bowl artesanal en tono rosa terracota con franjas crema verticales, cálido y versátil para servir o disfrutar en la mesa.'
    },
    {
        id: 'ensaladera-coral-bicolor',
        name: 'Ensaladera Coral Bicolor',
        shortName: 'Ensaladera Coral',
        category: 'ensaladeras',
        weight: 1.250,
        img: 'images/cutouts/ensaladera-coral-bicolor.webp?v=20261127',
        images: ['images/cutouts/ensaladera-coral-bicolor.webp?v=20261127']
    },
    {
        id: 'plato-postre-nevado-rojo',
        name: 'Plato Postre Nevado Rojo',
        shortName: 'Plato Postre Nevado Rojo',
        category: 'platos',
        weight: 0.650,
        img: 'images/cutouts/plato-postre-nevado-rojo.webp?v=20261127',
        images: ['images/cutouts/plato-postre-nevado-rojo.webp?v=20261127']
    },
    {
        id: 'bowl-hondo-tiramisu',
        name: 'Bowl Hondo Tiramisú',
        shortName: 'Bowl Hondo Tiramisú',
        category: 'bowls',
        weight: 0.540,
        img: 'images/cutouts/bowl-hondo-tiramisu.webp?v=20261127',
        images: ['images/cutouts/bowl-hondo-tiramisu.webp?v=20261127']
    },
    {
        id: 'vaso-coral',
        name: 'Vaso Coral',
        shortName: 'Vaso Coral',
        category: 'vasos',
        weight: 0.325,
        img: 'images/cutouts/vaso-coral.webp?v=20261127',
        images: ['images/cutouts/vaso-coral.webp?v=20261127']
    },
    {
        id: 'plato-principal-egipto',
        name: 'Plato Principal Egipto',
        shortName: 'Plato Principal Egipto',
        category: 'platos',
        weight: 0.770,
        img: 'images/cutouts/plato-principal-egipto.webp?v=20261127',
        images: ['images/cutouts/plato-principal-egipto.webp?v=20261127']
    },
    {
        id: 'bowl-lk-lutus-blanco',
        name: 'Bowl LK Lutus Blanco',
        shortName: 'Bowl LK Lutus Blanco',
        category: 'bowls',
        weight: 0.630,
        img: 'images/cutouts/bowl-lk-lutus-blanco.webp?v=20261127',
        images: ['images/cutouts/bowl-lk-lutus-blanco.webp?v=20261127']
    },
    {
        id: 'plato-hondo-oliva-perlado',
        name: 'Plato Hondo Oliva Perlado',
        shortName: 'Plato Hondo Oliva',
        category: 'platos',
        weight: 0.995,
        img: 'images/cutouts/plato-hondo-oliva-perlado.webp?v=20261127',
        images: ['images/cutouts/plato-hondo-oliva-perlado.webp?v=20261127']
    },
    {
        id: 'bowl-tiramisu',
        name: 'Bowl Tiramisú',
        shortName: 'Bowl Tiramisú',
        category: 'bowls',
        weight: 0.380,
        img: 'images/cutouts/bowl-tiramisu.webp?v=20261204',
        images: ['images/cutouts/bowl-tiramisu.webp?v=20261204'],
        dimensions: 'Ø 14.5 cm · Alto 7 cm',
        finish: 'Esmaltado Brillante Vítreo',
        story: 'Bowl cerámico de tonos cacao y crema con trazo ondulado artesanal en contraste, cálido y acogedor para desayunos o postres.'
    },
    {
        id: 'plato-postre-coral',
        name: 'Plato Postre Coral',
        shortName: 'Plato Postre Coral',
        category: 'platos',
        weight: 0.490,
        img: 'images/cutouts/plato-postre-coral.webp?v=20261201_b',
        images: ['images/cutouts/plato-postre-coral.webp?v=20261201_b'],
        dimensions: 'Ø 21 cm · Alto 2 cm',
        finish: 'Esmaltado Satinado Suave',
        story: 'Plato de postre de inspiración mediterránea con flor central y trazos radiales pincelados a mano en tonos coral y terracota.'
    },
    {
        id: 'ensaladera-tiramisu',
        name: 'Ensaladera Tiramisú',
        shortName: 'Ensaladera Tiramisú',
        category: 'ensaladeras',
        weight: 1.150,
        img: 'images/cutouts/ensaladera-tiramisu.webp?v=20261127',
        images: ['images/cutouts/ensaladera-tiramisu.webp?v=20261127']
    },
    {
        id: 'plato-principal-ave-vintage',
        name: 'Plato Principal Ave Vintage',
        shortName: 'Plato Principal Ave',
        category: 'platos',
        weight: 0.772,
        img: 'images/cutouts/plato-principal-ave-vintage.webp?v=20261127',
        images: ['images/cutouts/plato-principal-ave-vintage.webp?v=20261127']
    },
    {
        id: 'bowl-nevado-verde',
        name: 'Bowl Nevado Verde',
        shortName: 'Bowl Nevado Verde',
        category: 'bowls',
        weight: 0.445,
        img: 'images/cutouts/bowl-nevado-verde.webp?v=20261201_b',
        images: ['images/cutouts/bowl-nevado-verde.webp?v=20261201_b']
    },
    {
        id: 'frutero-coral-bicolor',
        name: 'Frutero Coral Líneas Bicolor',
        shortName: 'Frutero Coral',
        category: 'bowls',
        weight: 0.315,
        shelfScale: 1.18,
        img: 'images/cutouts/frutero-coral-bicolor.webp?v=20261127',
        images: ['images/cutouts/frutero-coral-bicolor.webp?v=20261127']
    },
    {
        id: 'plato-postre-burdeos-perlado',
        name: 'Plato Postre Burdeos Perlado',
        shortName: 'Plato Postre Burdeos',
        category: 'platos',
        weight: 0.515,
        img: 'images/cutouts/plato-postre-burdeos-perlado.webp?v=20261127',
        images: ['images/cutouts/plato-postre-burdeos-perlado.webp?v=20261127']
    },
    {
        id: 'bowl-grande-galleta',
        name: 'Bowl Grande Galleta Rayas',
        shortName: 'Bowl Grande Galleta',
        category: 'bowls',
        weight: 1.125,
        img: 'images/cutouts/bowl-grande-galleta.webp?v=20261127',
        images: ['images/cutouts/bowl-grande-galleta.webp?v=20261127']
    },
    {
        id: 'plato-pan-oliva-perlado',
        name: 'Plato de Pan Oliva Perlado',
        shortName: 'Plato Pan Oliva',
        category: 'platos',
        weight: 0.445,
        img: 'images/cutouts/plato-pan-oliva-perlado.webp?v=20261127',
        images: ['images/cutouts/plato-pan-oliva-perlado.webp?v=20261127']
    },
    {
        id: 'ensaladera-lk-lutus-rojo',
        name: 'Ensaladera LK Lutus Rojo',
        shortName: 'Ensaladera LK Rojo',
        category: 'ensaladeras',
        weight: 1.200,
        img: 'images/cutouts/ensaladera-lk-lutus-rojo.webp?v=20261127',
        images: ['images/cutouts/ensaladera-lk-lutus-rojo.webp?v=20261127']
    },
    {
        id: 'plato-principal-nevado-rojo',
        name: 'Plato Principal Nevado Rojo',
        shortName: 'Plato Principal Nevado Rojo',
        category: 'platos',
        weight: 0.710,
        img: 'images/cutouts/plato-principal-nevado-rojo.webp?v=20261127',
        images: ['images/cutouts/plato-principal-nevado-rojo.webp?v=20261127']
    },
    {
        id: 'bowl-mini-tiramisu',
        name: 'Bowl Mini Tiramisú',
        shortName: 'Bowl Mini Tiramisú',
        category: 'bowls',
        weight: 0.205,
        img: 'images/cutouts/bowl-mini-tiramisu.webp?v=20261127',
        images: ['images/cutouts/bowl-mini-tiramisu.webp?v=20261127']
    },
    {
        id: 'plato-postre-tiramisu',
        name: 'Plato Postre Tiramisú',
        shortName: 'Plato Postre Tiramisú',
        category: 'platos',
        weight: 0.490,
        img: 'images/cutouts/plato-postre-tiramisu.webp?v=20261127',
        images: ['images/cutouts/plato-postre-tiramisu.webp?v=20261127']
    },
    {
        id: 'panera-verde-perlada',
        name: 'Panera Verde Perlada',
        shortName: 'Panera Verde Perlada',
        category: 'bowls',
        weight: 0.695,
        img: 'images/cutouts/panera-verde-perlada.webp?v=20261125',
        images: ['images/cutouts/panera-verde-perlada.webp?v=20261125'],
        dimensions: 'Ø 19 cm · Alto 8.5 cm',
        finish: 'Esmaltado Verde Salvia Perlado',
        story: 'Panera y fuente honda en tono verde oliva suave con delicado borde perlado en relieve, ideal para panificados o servir en la mesa.'
    },
    {
        id: 'plato-postre-ave-vintage',
        name: 'Plato Postre Ave Vintage',
        shortName: 'Plato Postre Ave',
        category: 'platos',
        weight: 0.530,
        img: 'images/cutouts/plato-postre-ave-vintage.webp?v=20261127',
        images: ['images/cutouts/plato-postre-ave-vintage.webp?v=20261127']
    },
    {
        id: 'bowl-burdeos-perlado',
        name: 'Bowl Burdeos Perlado',
        shortName: 'Bowl Burdeos Perlado',
        category: 'bowls',
        weight: 0.475,
        img: 'images/cutouts/bowl-burdeos-perlado.webp?v=20261127',
        images: ['images/cutouts/bowl-burdeos-perlado.webp?v=20261127']
    },
    {
        id: 'plato-principal-tiramisu',
        name: 'Plato Principal Tiramisú',
        shortName: 'Plato Principal Tiramisú',
        category: 'platos',
        weight: 0.715,
        img: 'images/cutouts/plato-principal-tiramisu.webp?v=20261127',
        images: ['images/cutouts/plato-principal-tiramisu.webp?v=20261127']
    },
    {
        id: 'bowl-mini-lk-lutus-blanco',
        name: 'Bowl Mini LK Lutus Blanco',
        shortName: 'Bowl Mini LK Blanco',
        category: 'bowls',
        weight: 0.265,
        img: 'images/cutouts/bowl-mini-lk-lutus-blanco.webp?v=20261127',
        images: ['images/cutouts/bowl-mini-lk-lutus-blanco.webp?v=20261127']
    },
    {
        id: 'plato-postre-oliva-perlado',
        name: 'Plato Postre Oliva Perlado',
        shortName: 'Plato Postre Oliva',
        category: 'platos',
        weight: 0.507,
        img: 'images/cutouts/plato-postre-oliva-perlado.webp?v=20261127',
        images: ['images/cutouts/plato-postre-oliva-perlado.webp?v=20261127']
    },
    {
        id: 'bowl-caracola-ceniza',
        name: 'Bowl Caracola Ceniza',
        shortName: 'Bowl Caracola Ceniza',
        category: 'bowls',
        weight: 0.500,
        img: 'images/cutouts/bowl-caracola-ceniza.webp?v=20261129_b',
        images: ['images/cutouts/bowl-caracola-ceniza.webp?v=20261129_b']
    },
    {
        id: 'bowl-esmaltado-fino',
        name: 'Bowl Esmaltado Fino',
        shortName: 'Bowl Esmaltado Fino',
        category: 'bowls',
        weight: 0.385,
        img: 'images/cutouts/bowl-esmaltado-fino.webp?v=20261129_b',
        images: ['images/cutouts/bowl-esmaltado-fino.webp?v=20261129_b']
    },
    {
        id: 'bowl-lk-mini-azul',
        name: 'Bowl LK Mini Azul',
        shortName: 'Bowl LK Mini Azul',
        category: 'bowls',
        weight: 0.270,
        img: 'images/cutouts/bowl-lk-mini-azul.webp?v=20261129_b',
        images: ['images/cutouts/bowl-lk-mini-azul.webp?v=20261129_b']
    },
    {
        id: 'bowl-lk-mini-verde',
        name: 'Bowl LK Mini Verde',
        shortName: 'Bowl LK Mini Verde',
        category: 'bowls',
        weight: 0.270,
        img: 'images/cutouts/bowl-lk-mini-verde.webp?v=20261129_b',
        images: ['images/cutouts/bowl-lk-mini-verde.webp?v=20261129_b']
    },
    {
        id: 'bowl-wt-mate',
        name: 'Bowl Wt Mate',
        shortName: 'Bowl Wt Mate',
        category: 'bowls',
        weight: 0.410,
        img: 'images/cutouts/bowl-wt-mate.webp?v=20261129_b',
        images: ['images/cutouts/bowl-wt-mate.webp?v=20261129_b']
    },
    {
        id: 'bowlcito-rayas-calidas',
        name: 'Bowlcito a Rayas Cálidas',
        shortName: 'Bowlcito Rayas Cálidas',
        category: 'bowls',
        weight: 0.210,
        img: 'images/cutouts/bowlcito-rayas-calidas.webp?v=20261129_b',
        images: ['images/cutouts/bowlcito-rayas-calidas.webp?v=20261129_b']
    },
    {
        id: 'bowlcito-rayas-rosa',
        name: 'Bowlcito a Rayas Rosa',
        shortName: 'Bowlcito Rayas Rosa',
        category: 'bowls',
        weight: 0.210,
        img: 'images/cutouts/bowlcito-rayas-rosa.webp?v=20261129_b',
        images: ['images/cutouts/bowlcito-rayas-rosa.webp?v=20261129_b']
    },
    {
        id: 'bowlcito-rayas-verdes',
        name: 'Bowlcito a Rayas Verdes',
        shortName: 'Bowlcito Rayas Verdes',
        category: 'bowls',
        weight: 0.210,
        img: 'images/cutouts/bowlcito-rayas-verdes.webp?v=20261129_b',
        images: ['images/cutouts/bowlcito-rayas-verdes.webp?v=20261129_b']
    },
    {
        id: 'ensaladera-alta-circular',
        name: 'Ensaladera Alta Circular',
        shortName: 'Ensaladera Alta Circular',
        category: 'ensaladeras',
        weight: 1.455,
        img: 'images/cutouts/ensaladera-alta-circular.webp?v=20261129_b',
        images: ['images/cutouts/ensaladera-alta-circular.webp?v=20261129_b']
    },
    {
        id: 'ensaladera-bordes-onda',
        name: 'Ensaladera Bordes Onda',
        shortName: 'Ensaladera Bordes Onda',
        category: 'ensaladeras',
        weight: 0.915,
        img: 'images/cutouts/ensaladera-bordes-onda.webp?v=20261129_b',
        images: ['images/cutouts/ensaladera-bordes-onda.webp?v=20261129_b']
    },
    {
        id: 'ensaladera-relieves-esmaltada',
        name: 'Ensaladera con Relieves Esmaltada',
        shortName: 'Ensaladera Relieves Esm.',
        category: 'ensaladeras',
        weight: 1.010,
        img: 'images/cutouts/ensaladera-relieves-esmaltada.webp?v=20261129_b',
        images: ['images/cutouts/ensaladera-relieves-esmaltada.webp?v=20261129_b']
    },
    {
        id: 'ensaladera-relieves-mate',
        name: 'Ensaladera con Relieves Mate',
        shortName: 'Ensaladera Relieves Mate',
        category: 'ensaladeras',
        weight: 1.035,
        img: 'images/cutouts/ensaladera-relieves-mate.webp?v=20261129_b',
        images: ['images/cutouts/ensaladera-relieves-mate.webp?v=20261129_b']
    },
    {
        id: 'ensaladera-manchas',
        name: 'Ensaladera de Manchas',
        shortName: 'Ensaladera de Manchas',
        category: 'ensaladeras',
        weight: 1.105,
        img: 'images/cutouts/ensaladera-manchas.webp?v=20261129_b',
        images: ['images/cutouts/ensaladera-manchas.webp?v=20261129_b']
    },
    {
        id: 'ensaladera-esmaltada',
        name: 'Ensaladera Esmaltada',
        shortName: 'Ensaladera Esmaltada',
        category: 'ensaladeras',
        weight: 1.410,
        img: 'images/cutouts/ensaladera-esmaltada.webp?v=20261129_b',
        images: ['images/cutouts/ensaladera-esmaltada.webp?v=20261129_b']
    },
    {
        id: 'ensaladera-verde-mate',
        name: 'Ensaladera Verde Mate',
        shortName: 'Ensaladera Verde Mate',
        category: 'ensaladeras',
        weight: 1.010,
        img: 'images/cutouts/ensaladera-verde-mate.webp?v=20261129_b',
        images: ['images/cutouts/ensaladera-verde-mate.webp?v=20261129_b']
    },
    {
        id: 'fuente-wt-perlada',
        name: 'Fuente Wt Perlada',
        shortName: 'Fuente Wt Perlada',
        category: 'fuentes',
        weight: 2.070,
        img: 'images/cutouts/fuente-wt-perlada.webp?v=20261129_b',
        images: ['images/cutouts/fuente-wt-perlada.webp?v=20261129_b']
    },
    {
        id: 'plato-hondo-egipto',
        name: 'Plato Hondo Egipto',
        shortName: 'Plato Hondo Egipto',
        category: 'platos',
        weight: 0.786,
        img: 'images/cutouts/plato-hondo-egipto.webp?v=20261129_b',
        images: ['images/cutouts/plato-hondo-egipto.webp?v=20261129_b']
    },
    {
        id: 'plato-hondo-verde-claro',
        name: 'Plato Hondo Verde Claro',
        shortName: 'Plato Hondo Verde Claro',
        category: 'platos',
        weight: 0.610,
        shelfScale: 1.04,
        img: 'images/cutouts/plato-hondo-verde-claro.webp?v=20261129_b',
        images: ['images/cutouts/plato-hondo-verde-claro.webp?v=20261129_b']
    },
    {
        id: 'fuente-morberg',
        name: 'Fuente Morberg',
        shortName: 'Fuente Morberg',
        category: 'fuentes',
        weight: 0.935,
        img: 'images/cutouts/fuente-morberg.webp?v=20261201',
        images: ['images/cutouts/fuente-morberg.webp?v=20261201']
    },
    {
        id: 'platito-i-love-u',
        name: 'Platito I♥U',
        shortName: 'Platito I♥U',
        category: 'platos',
        weight: 0.185,
        shelfScale: 0.62,
        img: 'images/cutouts/platito-i-love-u.webp?v=20261201',
        images: ['images/cutouts/platito-i-love-u.webp?v=20261201']
    },
    {
        id: 'platito-lineado',
        name: 'Platito Lineado',
        shortName: 'Platito Lineado',
        category: 'platos',
        weight: 0.220,
        shelfScale: 0.62,
        img: 'images/cutouts/platito-lineado.webp?v=20261201',
        images: ['images/cutouts/platito-lineado.webp?v=20261201']
    },
    {
        id: 'plato-postre-bicolor',
        name: 'Plato Postre Bicolor',
        shortName: 'Plato Postre Bicolor',
        category: 'platos',
        weight: 0.475,
        img: 'images/cutouts/plato-postre-bicolor.webp?v=20261201',
        images: ['images/cutouts/plato-postre-bicolor.webp?v=20261201']
    },
    {
        id: 'taza-lineada-rosa',
        name: 'Taza Lineada Rosa',
        shortName: 'Taza Lineada Rosa',
        category: 'tazas',
        weight: 0.390,
        img: 'images/cutouts/taza-lineada-rosa.webp?v=20261201',
        images: ['images/cutouts/taza-lineada-rosa.webp?v=20261201']
    },
    {
        id: 'taza-media-esmaltada',
        name: 'Taza Media Esmaltada',
        shortName: 'Taza Media Esmaltada',
        category: 'tazas',
        weight: 0.420,
        img: 'images/cutouts/taza-media-esmaltada.webp?v=20261201',
        images: ['images/cutouts/taza-media-esmaltada.webp?v=20261201']
    },
    {
        id: 'taza-plato-cafe-rosa',
        name: 'Taza y Plato Café Rosa',
        shortName: 'Taza y Plato Café Rosa',
        category: 'tazas',
        weight: 0.380,
        shelfScale: 0.70,
        img: 'images/cutouts/taza-plato-cafe-rosa.webp?v=20261201',
        images: ['images/cutouts/taza-plato-cafe-rosa.webp?v=20261201']
    },
    {
        id: 'taza-plato-cafe-verde',
        name: 'Taza y Plato Café Verde',
        shortName: 'Taza y Plato Café Verde',
        category: 'tazas',
        weight: 0.385,
        shelfScale: 0.70,
        img: 'images/cutouts/taza-plato-cafe-verde.webp?v=20261201',
        images: ['images/cutouts/taza-plato-cafe-verde.webp?v=20261201']
    },
    {
        id: 'tazas-i-love-u',
        name: 'Taza I♥U',
        shortName: 'Taza I♥U',
        category: 'tazas',
        weight: 0.350,
        img: 'images/cutouts/tazas-i-love-u.webp?v=20261201',
        images: ['images/cutouts/tazas-i-love-u.webp?v=20261201']
    },
    {
        id: 'vacito-cafe-blanco',
        name: 'Vasito Café Blanco',
        shortName: 'Vasito Café Blanco',
        category: 'vasos',
        weight: 0.115,
        shelfScale: 0.48,
        img: 'images/cutouts/vacito-cafe-blanco.webp?v=20261201',
        images: ['images/cutouts/vacito-cafe-blanco.webp?v=20261201']
    },
    {
        id: 'vacito-cafe-negro',
        name: 'Vasito Café Negro',
        shortName: 'Vasito Café Negro',
        category: 'vasos',
        weight: 0.115,
        shelfScale: 0.48,
        img: 'images/cutouts/vacito-cafe-negro.webp?v=20261201',
        images: ['images/cutouts/vacito-cafe-negro.webp?v=20261201']
    },
    {
        id: 'vaso-corazoncito',
        name: 'Vaso Corazoncito ♥',
        shortName: 'Vaso Corazoncito ♥',
        category: 'vasos',
        weight: 0.185,
        img: 'images/cutouts/vaso-corazoncito.webp?v=20261201',
        images: ['images/cutouts/vaso-corazoncito.webp?v=20261201']
    },
    {
        id: 'bowl-bordes-azules-esmaltado',
        name: 'Bowl Bordes Azules Esmaltado',
        shortName: 'Bowl Bordes Azules',
        category: 'bowls',
        weight: 0.300,
        img: 'images/cutouts/bowl-bordes-azules-esmaltado.webp?v=20261201_b',
        images: ['images/cutouts/bowl-bordes-azules-esmaltado.webp?v=20261201_b']
    },
    {
        id: 'plato-sitio-wt',
        name: 'Plato de Sitio Wt',
        shortName: 'Plato de Sitio Wt',
        category: 'platos',
        weight: 1.190,
        shelfScale: 1.12,
        img: 'images/cutouts/plato-sitio-wt.webp?v=20261201_b',
        images: ['images/cutouts/plato-sitio-wt.webp?v=20261201_b']
    },
    {
        id: 'plato-postre-bordes-irregulares',
        name: 'Plato Postre Bordes Irregulares',
        shortName: 'Plato Postre Irregulares',
        category: 'platos',
        weight: 0.495,
        img: 'images/cutouts/plato-postre-bordes-irregulares.webp?v=20261201_b',
        images: ['images/cutouts/plato-postre-bordes-irregulares.webp?v=20261201_b']
    },
    {
        id: 'plato-postre-esmaltado-negro',
        name: 'Plato Postre Esmaltado Negro',
        shortName: 'Plato Postre Negro',
        category: 'platos',
        weight: 0.495,
        img: 'images/cutouts/plato-postre-esmaltado-negro.webp?v=20261201_b',
        images: ['images/cutouts/plato-postre-esmaltado-negro.webp?v=20261201_b']
    },
    {
        id: 'plato-postre-perlado-fino',
        name: 'Plato Postre Perlado Fino',
        shortName: 'Plato Postre Perlado Fino',
        category: 'platos',
        weight: 0.540,
        img: 'images/cutouts/plato-postre-perlado-fino.webp?v=20261201_b',
        images: ['images/cutouts/plato-postre-perlado-fino.webp?v=20261201_b']
    },
    {
        id: 'plato-principal-perlado-fino',
        name: 'Plato Principal Perlado Fino',
        shortName: 'Plato Principal Perlado Fino',
        category: 'platos',
        weight: 0.755,
        img: 'images/cutouts/plato-principal-perlado-fino.webp?v=20261201_b',
        images: ['images/cutouts/plato-principal-perlado-fino.webp?v=20261201_b']
    },
    {
        id: 'taza-medio-esmaltar',
        name: 'Taza Medio Esmaltar',
        shortName: 'Taza Medio Esmaltar',
        category: 'tazas',
        weight: 0.420,
        img: 'images/cutouts/taza-medio-esmaltar.webp?v=20261201_b',
        images: ['images/cutouts/taza-medio-esmaltar.webp?v=20261201_b']
    },
    {
        id: 'bowl-nautico',
        name: 'Bowl Náutico',
        shortName: 'Bowl Náutico',
        category: 'bowls',
        weight: 0.335,
        img: 'images/cutouts/bowl-nautico.webp?v=20261201_b',
        images: ['images/cutouts/bowl-nautico.webp?v=20261201_b']
    },
    {
        id: 'plato-postre-nautico',
        name: 'Plato Postre Náutico',
        shortName: 'Plato Postre Náutico',
        category: 'platos',
        weight: 0.585,
        img: 'images/cutouts/plato-postre-nautico.webp?v=20261201_b',
        images: ['images/cutouts/plato-postre-nautico.webp?v=20261201_b']
    },
    {
        id: 'plato-principal-nautico',
        name: 'Plato Principal Náutico',
        shortName: 'Plato Principal Náutico',
        category: 'platos',
        weight: 0.790,
        img: 'images/cutouts/plato-principal-nautico.webp?v=20261201_b',
        images: ['images/cutouts/plato-principal-nautico.webp?v=20261201_b']
    },
    {
        id: 'bowl-biscocho-crema',
        name: 'Bowl Biscocho Crema',
        shortName: 'Bowl Biscocho Crema',
        category: 'bowls',
        weight: 0.710,
        img: 'images/cutouts/bowl-biscocho-crema.webp?v=20261201_b',
        images: ['images/cutouts/bowl-biscocho-crema.webp?v=20261201_b']
    },
    {
        id: 'plato-principal-biscocho-crema',
        name: 'Plato Principal Biscocho Crema',
        shortName: 'Plato Biscocho Crema',
        category: 'platos',
        weight: 0.910,
        img: 'images/cutouts/plato-principal-biscocho-crema.webp?v=20261201_b',
        images: ['images/cutouts/plato-principal-biscocho-crema.webp?v=20261201_b']
    },
    {
        id: 'frutero-coral-multicolor',
        name: 'Frutero Coral Multicolor',
        shortName: 'Frutero Coral Multicolor',
        category: 'ensaladeras',
        weight: 1.010,
        img: 'images/cutouts/frutero-coral-multicolor.webp?v=20261201_b',
        images: ['images/cutouts/frutero-coral-multicolor.webp?v=20261201_b']
    },
    {
        id: 'plato-hondo-hat-principal',
        name: 'Plato Hondo Hat Principal',
        shortName: 'Plato Hondo Hat',
        category: 'platos',
        weight: 1.010,
        img: 'images/cutouts/plato-hondo-hat-principal.webp?v=20261201_b',
        images: ['images/cutouts/plato-hondo-hat-principal.webp?v=20261201_b']
    },
    {
        id: 'plato-hondo-hat-postre',
        name: 'Plato Hondo Hat Postre',
        shortName: 'Plato Hondo Hat Postre',
        category: 'platos',
        weight: 0.460,
        img: 'images/cutouts/plato-hondo-hat-postre.webp?v=20261201_b',
        images: ['images/cutouts/plato-hondo-hat-postre.webp?v=20261201_b']
    },
    {
        id: 'plato-postre-nevado-verde',
        name: 'Plato Postre Nevado Verde',
        shortName: 'Plato Postre Nevado Verde',
        category: 'platos',
        weight: 0.650,
        img: 'images/cutouts/plato-postre-nevado-verde.webp?v=20261201_b',
        images: ['images/cutouts/plato-postre-nevado-verde.webp?v=20261201_b']
    },
    {
        id: 'plato-principal-nevado-verde',
        name: 'Plato Principal Nevado Verde',
        shortName: 'Plato Principal Nevado Verde',
        category: 'platos',
        weight: 0.955,
        img: 'images/cutouts/plato-principal-nevado-verde.webp?v=20261201_b',
        images: ['images/cutouts/plato-principal-nevado-verde.webp?v=20261201_b']
    }
];

// --- Persistencia del Pesaje (Carrito / Mini-Báscula en Nav) ---
const STORAGE_KEY = 'baskula_basket_v2';
let basket = [];
try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) basket = parsed;
    }
} catch (err) {
    basket = [];
}

const saveBasket = () => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(basket));
    } catch (err) {
        // ignore storage quota errors
    }
};

// --- DOM Elements ---
const scaleNeedle = document.getElementById('scale-needle');
const scaleTrayAssembly = document.getElementById('scale-tray-assembly');
const scaleStackedItems = document.getElementById('scale-stacked-items');
const scaleDigitalVal = document.getElementById('scale-digital-val');
const scaleDigitalTotal = document.getElementById('scale-digital-total');
const basketItemsList = document.getElementById('basket-items-list');
const totalWeightDisplay = document.getElementById('total-weight-display');
const totalPriceDisplay = document.getElementById('total-price-display');
const basketPiecesPill = document.getElementById('basket-pieces-pill');
const btnToggleBasketDrawer = document.getElementById('btn-toggle-basket-drawer');
const btnCloseBasketDrawer = document.getElementById('btn-close-basket-drawer');
const basketDrawerPanel = document.getElementById('basket-drawer-panel');
const btnReset = document.getElementById('btn-reset');
const btnCheckout = document.getElementById('btn-checkout');

// Nav Mini-Báscula Elements (Present in both index.html and catalogo.html)
const navScaleWidget = document.getElementById('nav-scale-widget');
const navScaleCount = document.getElementById('nav-scale-count');
const navScaleWeight = document.getElementById('nav-scale-weight');

// Mobile Sticky Mini-Báscula Dock (catalogo.html)
const mobileScaleDock = document.getElementById('mobile-scale-dock');
const mobileScaleDockTitle = document.getElementById('mobile-scale-dock-title');
const mobileScaleDockMeta = document.getElementById('mobile-scale-dock-meta');
const mobileScaleDockBtn = document.getElementById('mobile-scale-dock-btn');
let lastMobileDockCount = -1;

// Alacena Elements
const alacenaShelvesStage = document.getElementById('alacena-shelves-stage');
const alacenaFilterBar = document.getElementById('alacena-filter-bar');
const alacenaRateBadge = document.getElementById('alacena-rate-badge');

// Checkout Modal Elements
const checkoutModal = document.getElementById('checkout-modal');
const modalClose = document.getElementById('modal-close');
const modalDoneBtn = document.getElementById('modal-done-btn');
const modalWeight = document.getElementById('modal-weight');
const modalPrice = document.getElementById('modal-price');
const modalItemsList = document.getElementById('modal-items-list');
const whatsappLink = document.getElementById('whatsapp-link');

// WhatsApp business config
const WHATSAPP_NUMBER = '59893658477';

// Drawer Menu Elements
const menuToggle = document.getElementById('menu-toggle');
const drawerClose = document.getElementById('drawerClose');
const drawerOverlay = document.getElementById('drawerOverlay');
const sidebarDrawer = document.getElementById('sidebarDrawer');

// --- Drawer Navigation Logic ---
if (menuToggle && sidebarDrawer && drawerOverlay) {
    const openDrawer = () => {
        sidebarDrawer.classList.add('open');
        drawerOverlay.classList.add('open');
        document.body.classList.add('drawer-open');
    };

    const closeDrawer = () => {
        sidebarDrawer.classList.remove('open');
        drawerOverlay.classList.remove('open');
        document.body.classList.remove('drawer-open');
    };

    menuToggle.addEventListener('click', openDrawer);
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    drawerOverlay.addEventListener('click', closeDrawer);

    const drawerLinks = sidebarDrawer.querySelectorAll('.drawer-link, .drawer-link-secondary');
    drawerLinks.forEach(link => {
        link.addEventListener('click', closeDrawer);
    });
}

// Format currency helper
const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(val);
};

// --- Active State for Alacena ---
let activeCategory = 'todos';
let lastAddedItemId = null;

const COLLECTION_MATCHERS = [
    ['nautica', 'nautica'],
    ['coral', 'coral'],
    ['galleta', 'galleta'],
    ['oliva-perlado', 'oliva-perlado'],
    ['verde-perlada', 'oliva-perlado'],
    ['tiramisu', 'tiramisu'],
    ['ave-vintage', 'ave-vintage'],
    ['nevado-rojo', 'nevado-rojo'],
    ['nevado-verde', 'nevado-verde'],
    ['egipto', 'egipto'],
    ['burdeos-perlado', 'burdeos-perlado'],
    ['lk-lutus', 'lucie-kaas']
];

const getItemCollection = (item) => {
    const found = COLLECTION_MATCHERS.find(([key]) => item.id.includes(key));
    return found ? found[1] : item.id;
};

const getPieceScaleTier = (item) => {
    if (item.category === 'ensaladeras' || item.category === 'fuentes') {
        return item.weight >= 0.85 ? 'xl' : 'lg';
    }
    if (item.category === 'platos') {
        return item.weight >= 0.70 ? 'lg' : 'md';
    }
    if (item.category === 'bowls') {
        if (item.weight >= 0.65) return 'lg';
        return item.weight >= 0.35 ? 'md' : 'sm';
    }
    return 'sm'; // tazas y vasos
};

// --- Renderizado de Estantes en la Alacena Boutique ---
const renderAlacenaShelves = () => {
    if (!alacenaShelvesStage) return;

    const filtered = activeCategory === 'todos'
        ? CATALOG_ITEMS
        : CATALOG_ITEMS
            .filter(item => item.category === activeCategory)
            .sort((a, b) => {
                const colCmp = getItemCollection(a).localeCompare(getItemCollection(b));
                return colCmp !== 0 ? colCmp : a.name.localeCompare(b.name);
            });

    // 4 artículos por fila en escritorio; 3 en móvil; 2 en pantallas muy angostas
    const getItemsPerRow = () => {
        const winW = typeof window !== 'undefined' ? window.innerWidth : 1200;
        return winW <= 420 ? 2 : (winW <= 768 ? 3 : 4);
    };
    const ITEMS_PER_ROW = getItemsPerRow();
    const shelves = [];
    for (let i = 0; i < filtered.length; i += ITEMS_PER_ROW) {
        shelves.push(filtered.slice(i, i + ITEMS_PER_ROW));
    }

    alacenaShelvesStage.innerHTML = '';

    const alacenaInterior = document.getElementById('alacena-interior');
    if (alacenaInterior) {
        alacenaInterior.classList.toggle('single-shelf-mode', shelves.length <= 1);
    }

    shelves.forEach((shelfItems, shelfIdx) => {
        if (shelfItems.length === 0) return;

        const rowEl = document.createElement('div');
        rowEl.className = 'boutique-shelf-row';
        rowEl.setAttribute('data-shelf-index', shelfIdx);

        const itemsTrack = document.createElement('div');
        itemsTrack.className = 'boutique-shelf-track';

        const labelsTrack = document.createElement('div');
        labelsTrack.className = 'boutique-shelf-labels';

        shelfItems.forEach((item) => {
            const inBasket = basket.find(b => b.id === item.id);
            const qtyInBasket = inBasket ? inBasket.qty : 0;
            const scaleTier = getPieceScaleTier(item);

            const slot = document.createElement('div');
            slot.className = `shelf-piece-tile${qtyInBasket > 0 ? ' has-qty' : ''}`;
            slot.setAttribute('data-id', item.id);
            slot.setAttribute('data-category', item.category);
            slot.setAttribute('data-scale-tier', scaleTier);
            if (typeof item.shelfScale === 'number') {
                slot.style.setProperty('--piece-scale', String(item.shelfScale));
            }
            slot.setAttribute('role', 'button');
            slot.setAttribute('tabindex', '0');
            slot.setAttribute('aria-label', `Agregar ${item.name} a la báscula`);

            slot.innerHTML = `
                <div class="gallery-piece-frame" data-id="${item.id}">
                    <div class="passepartout-container">
                        ${qtyInBasket > 0 ? `<span class="piece-qty-badge" title="En tu balanza">×${qtyInBasket}</span>` : ''}
                        <span class="shelf-contact-shadow" aria-hidden="true"></span>
                        <img src="${item.img}" alt="${item.name} — Cerámica artesanal portuguesa por kilo en BasKula" class="gallery-photo" loading="lazy" decoding="async" draggable="false" width="320" height="320">
                    </div>
                </div>
            `;

            const labelTag = document.createElement('div');
            labelTag.className = `shelf-label-tag${qtyInBasket > 0 ? ' has-qty' : ''}`;
            labelTag.setAttribute('data-id', item.id);
            labelTag.innerHTML = `
                <div class="gallery-caption">
                    <div class="gallery-caption-meta">
                        <span class="gallery-item-name">${item.shortName}</span>
                        <span class="gallery-item-price">${Math.round(item.weight * 1000)}g</span>
                    </div>
                    <button type="button" class="gallery-quick-add-btn" data-action="quick-add" data-id="${item.id}" aria-label="Agregar ${item.name} directo a la báscula" title="Poner en la báscula">
                        <i data-lucide="plus"></i>
                    </button>
                </div>
            `;

            itemsTrack.appendChild(slot);
            labelsTrack.appendChild(labelTag);
        });

        const plankEl = document.createElement('div');
        plankEl.className = 'boutique-oak-plank';

        rowEl.appendChild(itemsTrack);
        rowEl.appendChild(plankEl);
        rowEl.appendChild(labelsTrack);
        alacenaShelvesStage.appendChild(rowEl);
    });

    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
};

// --- Interacción en el Estante (Click en foto, etiqueta o '+' agrega directo a la báscula) ---
if (alacenaShelvesStage) {
    alacenaShelvesStage.addEventListener('click', (e) => {
        if (e.target.closest('.card-heart-btn')) return;

        const quickAddBtn = e.target.closest('[data-action="quick-add"]');
        if (quickAddBtn) {
            e.preventDefault();
            e.stopPropagation();
            const id = quickAddBtn.getAttribute('data-id');
            addItemToScale(id, 1, quickAddBtn);
            return;
        }

        const tileOrLabel = e.target.closest('.shelf-piece-tile, .shelf-label-tag');
        if (tileOrLabel) {
            const id = tileOrLabel.getAttribute('data-id');
            addItemToScale(id, 1, tileOrLabel);
        }
    });

    // Re-renderizar filas si cambia el breakpoint (4 / 3 / 2 columnas) al redimensionar o rotar
    let lastShelfCols = (typeof window !== 'undefined')
        ? (window.innerWidth <= 420 ? 2 : (window.innerWidth <= 768 ? 3 : 4))
        : 4;
    window.addEventListener('resize', () => {
        const nextCols = window.innerWidth <= 420 ? 2 : (window.innerWidth <= 768 ? 3 : 4);
        if (nextCols !== lastShelfCols) {
            lastShelfCols = nextCols;
            renderAlacenaShelves();
        }
    }, { passive: true });

    alacenaShelvesStage.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            const tile = e.target.closest('.shelf-piece-tile');
            if (tile && !e.target.closest('[data-action="quick-add"]')) {
                e.preventDefault();
                addItemToScale(tile.getAttribute('data-id'), 1, tile);
            }
        }
    });
}

// --- Filtros de Categoría en la Cornisa ---
if (alacenaFilterBar) {
    alacenaFilterBar.addEventListener('click', (e) => {
        const tab = e.target.closest('.alacena-filter-tab');
        if (!tab) return;

        const category = tab.getAttribute('data-category');
        activeCategory = category;

        alacenaFilterBar.querySelectorAll('.alacena-filter-tab').forEach(t => {
            const isAct = t === tab;
            t.classList.toggle('active', isAct);
            t.setAttribute('aria-selected', isAct ? 'true' : 'false');
        });

        if (alacenaRateBadge) {
            if (category === 'todos') {
                alacenaRateBadge.innerHTML = `Platos <strong>$16.50/kg</strong> · Bowls/Tazas/Vasos/Ensaladeras/Fuentes <strong>$29.50/kg</strong>`;
            } else {
                const rate = getRateForCategory(category);
                alacenaRateBadge.innerHTML = `<strong>$${rate.toFixed(2)}/kg</strong>`;
            }
        }

        renderAlacenaShelves();
    });
}

// ==========================================================================
// UNIVERSAL LIGHTBOX (Visor de Fotos en Pantalla Completa)
// ==========================================================================
const openLightbox = (imgSrc, title = '') => {
    if (!imgSrc) return;
    let lb = document.getElementById('baskula-lightbox');
    if (!lb) {
        lb = document.createElement('div');
        lb.id = 'baskula-lightbox';
        lb.className = 'baskula-lightbox';
        lb.setAttribute('role', 'dialog');
        lb.setAttribute('aria-modal', 'true');
        lb.setAttribute('aria-label', 'Visor de foto ampliada');
        lb.innerHTML = `
            <div class="baskula-lightbox-content">
                <button type="button" class="baskula-lightbox-close" id="baskula-lightbox-close" aria-label="Cerrar visor">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                <img src="" alt="" class="baskula-lightbox-img" id="baskula-lightbox-img">
                <div class="baskula-lightbox-caption" id="baskula-lightbox-caption"></div>
            </div>
        `;
        document.body.appendChild(lb);

        const closeBtn = lb.querySelector('#baskula-lightbox-close');
        const closeLb = () => {
            lb.classList.remove('open');
            document.removeEventListener('keydown', lb._onEsc);
        };
        const onEsc = (e) => {
            if (e.key === 'Escape') closeLb();
        };

        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeLb();
        });
        lb.addEventListener('click', (e) => {
            if (e.target === lb || e.target.classList.contains('baskula-lightbox-content')) {
                closeLb();
            }
        });
        lb._close = closeLb;
        lb._onEsc = onEsc;
    }

    const lbImg = document.getElementById('baskula-lightbox-img');
    const lbCaption = document.getElementById('baskula-lightbox-caption');
    if (lbImg) {
        lbImg.src = imgSrc;
        lbImg.alt = title;
    }
    if (lbCaption) lbCaption.textContent = title;

    lb.classList.add('open');
    document.addEventListener('keydown', lb._onEsc);
};

// --- Lógica de Pesaje, Apilado Físico en el Platillo y Mini-Contador Nav ---
const addItemToScale = (itemId, qtyToAdd = 1, sourceBtn = null) => {
    const catalogItem = CATALOG_ITEMS.find(i => i.id === itemId);
    if (!catalogItem) return;

    const rate = getRateForCategory(catalogItem.category);
    const existing = basket.find(b => b.id === catalogItem.id);

    if (existing) {
        existing.qty += qtyToAdd;
        existing.rate = rate;
        existing.weight = catalogItem.weight;
        existing.img = catalogItem.img;
    } else {
        basket.push({
            id: catalogItem.id,
            name: catalogItem.name,
            shortName: catalogItem.shortName,
            category: catalogItem.category,
            weight: catalogItem.weight,
            rate: rate,
            img: catalogItem.img,
            qty: qtyToAdd
        });
    }

    lastAddedItemId = catalogItem.id;

    if (sourceBtn && (sourceBtn.classList.contains('gallery-quick-add-btn') || sourceBtn.classList.contains('tile-quick-add-btn') || sourceBtn.classList.contains('btn-edge-quick-add'))) {
        sourceBtn.classList.add('just-added');
        setTimeout(() => sourceBtn.classList.remove('just-added'), 650);
    }

    updateScale();
    renderAlacenaShelves();

    const scaleWidget = document.getElementById('analog-scale-widget');
    if (scaleWidget) {
        scaleWidget.classList.remove('scale-spring-rock');
        void scaleWidget.offsetWidth;
        scaleWidget.classList.add('scale-spring-rock');
    }
};

const changeBasketItemQty = (itemId, delta) => {
    const idx = basket.findIndex(b => b.id === itemId);
    if (idx === -1) return;
    basket[idx].qty += delta;
    if (basket[idx].qty <= 0) {
        basket.splice(idx, 1);
    }
    lastAddedItemId = null;
    updateScale();
    renderAlacenaShelves();

    const scaleWidget = document.getElementById('analog-scale-widget');
    if (scaleWidget) {
        scaleWidget.classList.remove('scale-spring-rock');
        void scaleWidget.offsetWidth;
        scaleWidget.classList.add('scale-spring-rock');
    }
};

const resetScale = () => {
    basket = [];
    lastAddedItemId = null;
    if (basketDrawerPanel) basketDrawerPanel.classList.remove('open');
    if (btnToggleBasketDrawer) btnToggleBasketDrawer.setAttribute('aria-expanded', 'false');
    updateScale();
    renderAlacenaShelves();

    const scaleWidget = document.getElementById('analog-scale-widget');
    if (scaleWidget) {
        scaleWidget.classList.remove('scale-spring-rock');
        void scaleWidget.offsetWidth;
        scaleWidget.classList.add('scale-spring-rock');
    }
};

if (btnReset) btnReset.addEventListener('click', resetScale);

// Toggle collapsible drawer of weighed items
if (btnToggleBasketDrawer && basketDrawerPanel) {
    btnToggleBasketDrawer.addEventListener('click', () => {
        const isOpen = basketDrawerPanel.classList.toggle('open');
        btnToggleBasketDrawer.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
}
if (btnCloseBasketDrawer && basketDrawerPanel) {
    btnCloseBasketDrawer.addEventListener('click', () => {
        basketDrawerPanel.classList.remove('open');
        if (btnToggleBasketDrawer) btnToggleBasketDrawer.setAttribute('aria-expanded', 'false');
    });
}

// Clicking Nav Mini-Báscula on catalogo.html toggles the weighed items list or scrolls to scale
if (navScaleWidget && navScaleWidget.tagName === 'BUTTON') {
    navScaleWidget.addEventListener('click', () => {
        if (basket.length > 0 && basketDrawerPanel) {
            basketDrawerPanel.classList.add('open');
            if (btnToggleBasketDrawer) btnToggleBasketDrawer.setAttribute('aria-expanded', 'true');
        }
        const simEl = document.getElementById('simulador');
        if (simEl) simEl.scrollIntoView({ behavior: 'smooth' });
    });
}

// Mobile Sticky Mini-Báscula Dock: scroll suave a la tarjeta de la báscula y auto-ocultado cuando ya está visible
if (mobileScaleDock) {
    const scrollToScaleDashboard = () => {
        const scaleCard = document.querySelector('#scale-dashboard .scale-console-card') || document.getElementById('analog-scale-widget') || document.getElementById('scale-dashboard');
        if (!scaleCard) return;
        const navOffset = 82;
        const targetY = Math.max(0, scaleCard.getBoundingClientRect().top + window.scrollY - navOffset);
        window.scrollTo({ top: targetY, behavior: 'smooth' });
    };
    if (mobileScaleDockBtn) {
        mobileScaleDockBtn.addEventListener('click', scrollToScaleDashboard);
    }
    const dockInfo = mobileScaleDock.querySelector('.mobile-scale-dock__info');
    if (dockInfo) {
        dockInfo.addEventListener('click', scrollToScaleDashboard);
    }
    const scaleDashboardEl = document.getElementById('scale-dashboard');
    if (scaleDashboardEl && typeof IntersectionObserver !== 'undefined') {
        const dockObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                mobileScaleDock.classList.toggle('is-hidden-near-scale', entry.isIntersecting);
            });
        }, { threshold: 0.12 });
        dockObserver.observe(scaleDashboardEl);
    }
}

// Renderizado ordenado en columnas sobre el platillo de la báscula (apilado por artículo)
const renderStackedTrayItems = () => {
    if (!scaleStackedItems) return;
    scaleStackedItems.innerHTML = '';
    if (!basket || basket.length === 0) return;

    const widget = document.getElementById('analog-scale-widget');
    const styleId = widget ? (widget.getAttribute('data-scale-style') || 'classic') : 'classic';
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
    const maxCols = isMobile ? (styleId === 'digital' ? 3 : 2) : (styleId === 'digital' ? 4 : 3);
    const MAX_STACK_HEIGHT = isMobile ? 3 : 4;

    const visibleStacks = basket.slice(-maxCols);
    const overflowCount = Math.max(0, basket.length - maxCols);

    const colsWrap = document.createElement('div');
    colsWrap.className = 'tray-stack-columns';

    visibleStacks.forEach((item) => {
        const col = document.createElement('div');
        col.className = `tray-stack-col cat-${item.category || 'platos'}`;

        const visibleQty = Math.min(item.qty, MAX_STACK_HEIGHT);
        const stepPx = isMobile ? 3 : ((item.category === 'platos' || item.category === 'fuentes') ? 5 : 7);

        for (let i = 0; i < visibleQty; i += 1) {
            const img = document.createElement('img');
            img.src = item.img;
            img.alt = '';
            img.className = 'tray-stacked-piece';
            if (item.id === lastAddedItemId && i === visibleQty - 1) {
                img.classList.add('piece-drop-in');
            }
            img.style.setProperty('--stack-y', `${-(i * stepPx)}px`);
            img.style.zIndex = String(i + 1);
            img.draggable = false;
            col.appendChild(img);
        }

        if (item.qty > MAX_STACK_HEIGHT) {
            const countBadge = document.createElement('span');
            countBadge.className = 'tray-stack-count';
            countBadge.textContent = `×${item.qty}`;
            countBadge.style.bottom = `${(visibleQty - 1) * stepPx + (isMobile ? 16 : 30)}px`;
            col.appendChild(countBadge);
        }

        colsWrap.appendChild(col);
    });

    scaleStackedItems.appendChild(colsWrap);

    if (overflowCount > 0) {
        const overflowEl = document.createElement('span');
        overflowEl.className = 'tray-overflow-pill';
        overflowEl.textContent = `+${overflowCount} más`;
        scaleStackedItems.appendChild(overflowEl);
    }
};

let lastKnownScaleWeight = 0;

const getNeedleAngleForWeight = (weight) => {
    const safeWeight = Math.max(0, weight);
    // Todos los diales analógicos están calibrados a 60° por kg (6 kg = 360° vuelta completa)
    return safeWeight * 60;
};

// Update all scale readouts, needle, tray stack, and Nav Mini-Báscula
const updateScale = () => {
    let totalWeight = 0;
    let totalPrice = 0;
    let totalPieces = 0;

    basket.forEach(item => {
        const isFixed = item.pricingType === 'fixed';
        const rate = isFixed ? 0 : (item.rate || getRateForCategory(item.category));
        const w = isFixed ? 0 : ((item.weight || 0) * item.qty);
        const p = isFixed ? ((item.price || 0) * item.qty) : (w * rate);
        totalWeight += w;
        totalPrice += p;
        totalPieces += item.qty;
    });

    saveBasket();

    // Update Nav Mini-Báscula Widget (works on both index.html and catalogo.html)
    if (navScaleCount) {
        navScaleCount.textContent = String(totalPieces);
        navScaleCount.classList.toggle('has-items', totalPieces > 0);
    }
    if (navScaleWeight) {
        navScaleWeight.textContent = `${totalWeight.toFixed(2)} kg`;
    }
    if (navScaleWidget) {
        navScaleWidget.classList.toggle('has-items', totalPieces > 0);
    }

    // Update Mobile Sticky Mini-Báscula Dock
    if (mobileScaleDock) {
        mobileScaleDock.classList.toggle('has-items', totalPieces > 0);
        if (mobileScaleDockTitle && mobileScaleDockMeta) {
            if (totalPieces === 0) {
                mobileScaleDockTitle.textContent = 'Tocá cualquier pieza para pesarla';
                mobileScaleDockMeta.textContent = 'Se suma directo a tu báscula abajo';
            } else {
                mobileScaleDockTitle.textContent = `${totalPieces === 1 ? '1 pieza' : `${totalPieces} piezas`} · ${totalWeight.toFixed(2)} kg`;
                mobileScaleDockMeta.textContent = `Estimado ${formatCurrency(totalPrice)}`;
            }
        }
        if (lastMobileDockCount !== -1 && totalPieces > lastMobileDockCount) {
            mobileScaleDock.classList.remove('mobile-scale-dock--pulse');
            void mobileScaleDock.offsetWidth;
            mobileScaleDock.classList.add('mobile-scale-dock--pulse');
        }
        lastMobileDockCount = totalPieces;
    }

    // If we are on index.html (no scale DOM), we're done
    if (!basketItemsList) return;

    if (basketPiecesPill) {
        basketPiecesPill.textContent = totalPieces === 1 ? '1 pieza' : `${totalPieces} piezas`;
    }

    basketItemsList.innerHTML = '';

    if (basket.length === 0) {
        basketItemsList.innerHTML = '<li class="empty-basket-message">La balanza está vacía. Tocá una cerámica o el botón <strong>+</strong> para pesarla.</li>';
        if (btnCheckout) btnCheckout.disabled = true;
    } else {
        if (btnCheckout) btnCheckout.disabled = false;

        basket.forEach(item => {
            const isFixed = item.pricingType === 'fixed';
            const rate = isFixed ? 0 : (item.rate || getRateForCategory(item.category));
            const itemTotalWeight = isFixed ? 0 : ((item.weight || 0) * item.qty);
            const itemTotalPrice = isFixed ? ((item.price || 0) * item.qty) : (itemTotalWeight * rate);

            const li = document.createElement('li');
            li.className = 'basket-item';
            li.innerHTML = `
                <div class="basket-item-info">
                    <img src="${item.img || 'images/cutouts/plato-verde-musgo.webp'}" alt="" class="basket-item-thumb">
                    <div>
                        <span class="basket-item-name">${item.shortName || item.name}</span>
                        <span class="basket-item-weight">${isFixed ? 'Pieza especial · Precio único' : `${itemTotalWeight.toFixed(2)} kg · $${rate.toFixed(2)}/kg`}</span>
                    </div>
                </div>
                <div class="basket-item-actions">
                    <div class="basket-qty-controls">
                        <button type="button" class="btn-qty-mini" data-id="${item.id}" data-delta="-1" aria-label="Restar unidad">-</button>
                        <span>${item.qty}</span>
                        <button type="button" class="btn-qty-mini" data-id="${item.id}" data-delta="1" aria-label="Sumar unidad">+</button>
                    </div>
                    <strong class="basket-item-price">${formatCurrency(itemTotalPrice)}</strong>
                </div>
            `;
            basketItemsList.appendChild(li);
        });

        basketItemsList.querySelectorAll('.btn-qty-mini').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = btn.getAttribute('data-id');
                const delta = parseInt(btn.getAttribute('data-delta'), 10);
                changeBasketItemQty(id, delta);
            });
        });
    }

    lastKnownScaleWeight = totalWeight;

    if (totalWeightDisplay) totalWeightDisplay.textContent = `${totalWeight.toFixed(2)} kg`;
    if (totalPriceDisplay) totalPriceDisplay.textContent = formatCurrency(totalPrice);
    if (scaleDigitalVal) scaleDigitalVal.textContent = totalWeight.toFixed(2);
    if (scaleDigitalTotal) scaleDigitalTotal.textContent = formatCurrency(totalPrice);

    // Rotate Scale Needle calibrated to each dial's 0-5kg tick positions (continuous multi-lap above 5kg)
    if (scaleNeedle) {
        const widget = document.getElementById('analog-scale-widget');
        const activeModelId = widget ? (widget.getAttribute('data-scale-style') || 'classic') : 'classic';
        const rotationAngle = getNeedleAngleForWeight(totalWeight, activeModelId);
        scaleNeedle.style.transform = `rotate(${rotationAngle}deg)`;
    }

    renderStackedTrayItems(totalWeight);
};

// Initialize Alacena & Scale on load
renderAlacenaShelves();
updateScale();

// --- Selector de Básculas por Época ---
const initScaleModelSwitcher = () => {
    const widget = document.getElementById('analog-scale-widget');
    const bodyImg = document.getElementById('scale-body-img');
    const prevBtn = document.getElementById('scale-prev-btn');
    const nextBtn = document.getElementById('scale-next-btn');
    const eraNameEl = document.getElementById('scale-era-name');
    const dotsContainer = document.getElementById('scale-era-dots');
    if (!widget || !bodyImg) return;

    const SCALE_MODELS = [
        { id: 'classic', label: 'Almacén Clásica · Atemporal', img: 'images/scale-body.webp?v=20261125_dial6kg' },
        { id: 'retro', label: 'Cocina Retro · Años 50', img: 'images/scale-retro-50s.webp?v=20261125_dial6kg' },
        { id: 'antique', label: 'Botica de Bronce · Siglo XIX', img: 'images/scale-antique-brass.webp?v=20261125_dial6kg' },
        { id: 'rustic', label: 'Feria & Campo · Rústica', img: 'images/scale-rustic-market.webp?v=20261125_dial6kg' },
        { id: 'digital', label: 'Digital Boutique · Moderna', img: 'images/scale-digital-modern.webp' },
    ];

    const SCALE_PREF_KEY = 'baskula_scale_model';
    let currentIdx = 0;
    try {
        const savedId = localStorage.getItem(SCALE_PREF_KEY);
        const found = SCALE_MODELS.findIndex(m => m.id === savedId);
        if (found >= 0) currentIdx = found;
    } catch (err) {
        // ignore storage errors
    }

    const renderDots = () => {
        if (!dotsContainer) return;
        dotsContainer.innerHTML = '';
        SCALE_MODELS.forEach((m, idx) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = `scale-era-dot${idx === currentIdx ? ' active' : ''}`;
            dot.setAttribute('aria-label', m.label);
            dot.setAttribute('aria-selected', idx === currentIdx ? 'true' : 'false');
            dot.addEventListener('click', () => applyModel(idx, true));
            dotsContainer.appendChild(dot);
        });
    };

    const applyModel = (idx, animate = false) => {
        currentIdx = (idx + SCALE_MODELS.length) % SCALE_MODELS.length;
        const model = SCALE_MODELS[currentIdx];

        const swap = () => {
            widget.setAttribute('data-scale-style', model.id);
            bodyImg.src = model.img;
            bodyImg.alt = `Báscula ${model.label}`;
            if (eraNameEl) eraNameEl.textContent = model.label;
            if (scaleNeedle && !model.isDigital) {
                scaleNeedle.style.transform = `rotate(${getNeedleAngleForWeight(lastKnownScaleWeight, model.id)}deg)`;
            }
            renderDots();
            renderStackedTrayItems();
            try {
                localStorage.setItem(SCALE_PREF_KEY, model.id);
            } catch (err) {
                // ignore storage errors
            }
        };

        if (animate) {
            widget.classList.add('scale-switching');
            setTimeout(() => {
                swap();
                widget.classList.remove('scale-switching');
            }, 150);
        } else {
            swap();
        }
    };

    if (prevBtn) prevBtn.addEventListener('click', () => applyModel(currentIdx - 1, true));
    if (nextBtn) nextBtn.addEventListener('click', () => applyModel(currentIdx + 1, true));

    applyModel(currentIdx, false);
};
initScaleModelSwitcher();

// --- Checkout / Store Visit Modal Logic ---
if (btnCheckout) {
    btnCheckout.addEventListener('click', () => {
        let totalWeight = 0;
        let totalPrice = 0;

        if (modalItemsList) modalItemsList.innerHTML = '';

        basket.forEach(item => {
            const rate = item.rate || getRateForCategory(item.category);
            const itemTotalWeight = item.weight * item.qty;
            const itemTotalPrice = itemTotalWeight * rate;
            totalWeight += itemTotalWeight;
            totalPrice += itemTotalPrice;

            const row = document.createElement('div');
            row.className = 'modal-item-row';
            row.innerHTML = `
                <span>${item.name} (×${item.qty} · ${itemTotalWeight.toFixed(2)} kg)</span>
                <span>${formatCurrency(itemTotalPrice)}</span>
            `;
            if (modalItemsList) modalItemsList.appendChild(row);
        });

        if (modalWeight) modalWeight.textContent = `${totalWeight.toFixed(2)} kg`;
        if (modalPrice) modalPrice.textContent = formatCurrency(totalPrice);

        // Build WhatsApp message encouraging in-store pickup in Punta Piedras
        let messageLines = [
            '¡Hola BasKula! 🌿⚖️',
            'Estuve probando la Báscula Interactiva en la web y me encantó esta selección para ir a ver y retirar en la tienda de Punta Piedras:',
            ''
        ];
        basket.forEach(item => {
            const rate = item.rate || getRateForCategory(item.category);
            const itemTotalWeight = item.weight * item.qty;
            const itemTotalPrice = itemTotalWeight * rate;
            messageLines.push(`• ${item.name} (x${item.qty}) — ${itemTotalWeight.toFixed(2)} kg ($${rate.toFixed(2)}/kg) = ${formatCurrency(itemTotalPrice)}`);
        });
        messageLines.push('');
        messageLines.push(`*Peso estimado en balanza:* ${totalWeight.toFixed(2)} kg`);
        messageLines.push(`*Total estimado:* ${formatCurrency(totalPrice)}`);
        messageLines.push('');
        messageLines.push('¿Tienen disponibilidad para apartarlas y pasar por el local?');

        const whatsappMessage = encodeURIComponent(messageLines.join('\n'));
        if (whatsappLink) whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

        if (checkoutModal) checkoutModal.classList.add('open');
        if (typeof lucide !== 'undefined') lucide.createIcons();
    });
}

const closeModal = () => {
    if (checkoutModal) checkoutModal.classList.remove('open');
};

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modalDoneBtn) modalDoneBtn.addEventListener('click', closeModal);
if (checkoutModal) {
    checkoutModal.addEventListener('click', (e) => {
        if (e.target === checkoutModal) {
            closeModal();
        }
    });
}

// --- Notificación Toast integrada en la interfaz ---
const showBaskulaToast = (message, isError = false) => {
    let toast = document.getElementById('baskula-ui-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'baskula-ui-toast';
        toast.className = 'baskula-toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        document.body.appendChild(toast);
    }
    toast.classList.toggle('baskula-toast--error', isError);
    toast.innerHTML = `<i data-lucide="${isError ? 'alert-circle' : 'check-circle'}"></i><span>${message}</span>`;
    if (typeof lucide !== 'undefined') lucide.createIcons();

    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4200);
};

// --- Postcard Form Logic (Web3Forms via AJAX) ---
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const btnSubmit = contactForm.querySelector('.btn-postcard');
        const originalContent = btnSubmit.innerHTML;

        // Sending state
        btnSubmit.innerHTML = `<i data-lucide="loader"></i> Enviando...`;
        btnSubmit.disabled = true;
        lucide.createIcons();

        const formData = new FormData(contactForm);

        fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: formData
        })
            .then(async (response) => {
                const data = await response.json().catch(() => ({}));
                if (!response.ok || !data.success) {
                    throw new Error(data.message || `HTTP ${response.status}`);
                }

                btnSubmit.innerHTML = `<i data-lucide="check"></i> ¡Enviado!`;
                btnSubmit.style.backgroundColor = 'var(--color-olive)';
                btnSubmit.style.boxShadow = 'none';
                lucide.createIcons();

                showBaskulaToast('¡Gracias por tu mensaje! Tu postal fue enviada con éxito. Nos pondremos en contacto muy pronto.');

                setTimeout(() => {
                    contactForm.reset();
                    btnSubmit.innerHTML = originalContent;
                    btnSubmit.style.backgroundColor = '';
                    btnSubmit.style.boxShadow = '';
                    btnSubmit.disabled = false;
                    lucide.createIcons();
                }, 2000);
            })
            .catch((error) => {
                btnSubmit.innerHTML = originalContent;
                btnSubmit.disabled = false;
                lucide.createIcons();
                showBaskulaToast('Hubo un problema al enviar el mensaje. Por favor, intentá de nuevo o escribinos a info@baskula.com', true);
                console.error('Form submit error:', error);
            });
    });
}

// ==========================================================================
// BESTSELLERS · PIEZAS DE AUTOR (index.html)
// ==========================================================================
const FIXED_PRICE_ITEMS = [
    {
        id: 'plato-sol-edicion-fp',
        name: 'Plato de Sol Terracota Edición Especial',
        shortName: 'Plato de Sol',
        pricingType: 'fixed',
        price: 35,
        priceFormatted: '$35',
        weight: 0.98,
        weightFormatted: '980g',
        img: 'images/ceramics/plato-sol-edicion-35usd.webp',
        dimensions: 'Ø 29 cm · Pieza de Colección',
        finish: 'Esmaltado Satinado Terracota y Marfil',
        story: 'Edición exclusiva con motivo solar pintado a mano. Una pieza protagonista de centro de mesa o decoración mural de alta artesanía.'
    },
    {
        id: 'jarra-family-red-fp',
        name: 'Jarra Family Red',
        shortName: 'Jarra Family Red',
        pricingType: 'fixed',
        price: 35,
        priceFormatted: '$35',
        weight: 1.055,
        weightFormatted: '1.055 kg',
        img: 'images/ceramics/jarra-family-red.webp',
        dimensions: 'Alto 27 cm · Capacidad 1.5 L',
        finish: 'Gres Esmaltado Bicolor',
        story: 'Jarra de gran porte con asa ergonómica robusta y boquilla vertedora precisa. Ideal para servir agua fresca, limonadas o lucir como florero rústico.'
    },
    {
        id: 'jarrita-family-red-fp',
        name: 'Jarrita Individual Family Red',
        shortName: 'Jarrita Individual',
        pricingType: 'fixed',
        price: 35,
        priceFormatted: '$35',
        weight: 0.755,
        weightFormatted: '755g',
        img: 'images/ceramics/jarrita-family-red.webp',
        dimensions: 'Alto 18 cm · Capacidad 600 ml',
        finish: 'Gres Esmaltado Bicolor',
        story: 'Compañera individual de la colección Family Red. Perfecta para servir leche, almíbares, salsas o aceite en la mesa con encanto.'
    },
    {
        id: 'tabla-servir-fp',
        name: 'Tabla Amplia de Servir',
        shortName: 'Tabla Amplia',
        pricingType: 'fixed',
        price: 38,
        priceFormatted: '$38',
        weight: 1.350,
        weightFormatted: '1.350 kg',
        img: 'images/ceramics/tabla-servir-28usd.webp',
        dimensions: '38 cm × 22 cm · Formato Tabla',
        finish: 'Cerámica Rústica de Alta Densidad',
        story: 'Tabla cerámica plana con asa perforada para colgar. Diseñada para quesos, fiambres, panes artesanales y aperitivos de autor.'
    },
    {
        id: 'ensaladera-lechuga-fp',
        name: 'Ensaladera Hoja de Lechuga',
        shortName: 'Ensaladera Lechuga',
        pricingType: 'fixed',
        price: 42,
        priceFormatted: '$42',
        weight: 1.15,
        weightFormatted: '1.15 kg',
        img: 'images/ceramics/ensaladera-lechuga-42usd.webp',
        images: [
            'images/ceramics/ensaladera-lechuga-42usd.webp',
            'images/ceramics/ensaladera-lechuga-stack.webp',
            'images/ceramics/ensaladera-lechuga-detalle.webp'
        ],
        dimensions: 'Ø 26 cm · Alto 9.5 cm · Formato Escultórico',
        finish: 'Esmaltado Verde Oliva en Relieve Botánico',
        story: 'Ensaladera escultórica inspirada en la rica tradición naturalista de la cerámica portuguesa. Su modelado captura los pliegues, curvas y nervaduras de hojas de lechuga fresca bajo un esmalte vidriado brillante en tono verde oliva.'
    }
];

const initAparador = () => {
    const track = document.getElementById('aparador-track');
    const viewport = document.getElementById('aparador-viewport');
    const prevBtn = document.getElementById('aparador-prev-btn');
    const nextBtn = document.getElementById('aparador-next-btn');
    const dotsContainer = document.getElementById('bw-mobile-dots');

    if (!track || !viewport) return;

    // Renderizar tarjetas estilo Bone & White (Precios Fijos sin etiqueta de peso en la tarjeta)
    track.innerHTML = '';
    if (dotsContainer) dotsContainer.innerHTML = '';

    let wasDragging = false;

    FIXED_PRICE_ITEMS.forEach((item, idx) => {
        const card = document.createElement('article');
        card.className = 'bw-product-card';
        card.setAttribute('data-id', item.id);
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', `Saber más sobre ${item.name}`);

        card.innerHTML = `
            <div class="bw-product-card__figure">
                <div class="bw-product-card__media">
                    ${createCardWeighButton(item)}
                    <img src="${item.img}" alt="${item.name} — Pieza de autor cerámica portuguesa BasKula" class="bw-product-card__image" loading="lazy" decoding="async" draggable="false" width="320" height="320">
                    <span class="gallery-view-hint"><i data-lucide="eye"></i> Saber más</span>
                </div>
            </div>
            <div class="bw-product-card__info">
                <a href="producto.html?id=${item.id}" class="bw-product-title" title="Ver ficha completa de ${item.name}">${item.name}</a>
                <div class="bw-product-meta-row">
                    <span class="bw-price-pill">${item.priceFormatted}</span>
                </div>
            </div>
        `;

        card.addEventListener('click', (e) => {
            if (wasDragging) {
                e.preventDefault();
                return;
            }
            if (e.target.closest('.card-heart-btn')) return;
            if (e.target.closest('a.bw-product-title')) {
                e.stopPropagation();
                return;
            }
            openAparadorModal(item);
        });

        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                if (e.target.closest('.card-heart-btn') || e.target.closest('a.bw-product-title')) return;
                e.preventDefault();
                openAparadorModal(item);
            }
        });

        track.appendChild(card);

        // Indicador dot para móviles
        if (dotsContainer) {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = `bw-dot${idx === 0 ? ' active' : ''}`;
            dot.setAttribute('aria-label', `Ver producto ${idx + 1}`);
            dot.addEventListener('click', () => {
                const cardEl = track.querySelectorAll('.bw-product-card')[idx];
                if (cardEl) {
                    viewport.scrollTo({
                        left: cardEl.offsetLeft - track.offsetLeft,
                        behavior: 'smooth'
                    });
                }
            });
            dotsContainer.appendChild(dot);
        }
    });

    // Controles de Navegación Flotantes estilo Bone & White
    const updateNavButtons = () => {
        if (!prevBtn || !nextBtn) return;
        const maxScroll = viewport.scrollWidth - viewport.clientWidth - 4;

        if (viewport.scrollWidth <= viewport.clientWidth + 4) {
            prevBtn.style.display = 'none';
            nextBtn.style.display = 'none';
        } else {
            prevBtn.style.display = '';
            nextBtn.style.display = '';
            prevBtn.disabled = viewport.scrollLeft <= 4;
            nextBtn.disabled = viewport.scrollLeft >= maxScroll;
        }

        // Actualizar dots en móvil
        if (dotsContainer) {
            const dots = dotsContainer.querySelectorAll('.bw-dot');
            const cards = track.querySelectorAll('.bw-product-card');
            const scrollMiddle = viewport.scrollLeft + (viewport.clientWidth / 2);
            cards.forEach((card, i) => {
                const cLeft = card.offsetLeft - track.offsetLeft;
                const cRight = cLeft + card.offsetWidth;
                if (scrollMiddle >= cLeft && scrollMiddle < cRight) {
                    dots.forEach(d => d.classList.remove('active'));
                    if (dots[i]) dots[i].classList.add('active');
                }
            });
        }
    };

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            const scrollDistance = viewport.clientWidth * 0.75;
            viewport.scrollBy({ left: -scrollDistance, behavior: 'smooth' });
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const scrollDistance = viewport.clientWidth * 0.75;
            viewport.scrollBy({ left: scrollDistance, behavior: 'smooth' });
        });
    }

    viewport.addEventListener('scroll', updateNavButtons, { passive: true });
    window.addEventListener('resize', updateNavButtons, { passive: true });

    // Drag to scroll en desktop (allow-drag como Bone & White)
    let isDown = false;
    let startX = 0;
    let initialScrollLeft = 0;

    viewport.addEventListener('mousedown', (e) => {
        isDown = true;
        wasDragging = false;
        startX = e.pageX - viewport.offsetLeft;
        initialScrollLeft = viewport.scrollLeft;
    });

    viewport.addEventListener('mouseleave', () => {
        isDown = false;
    });

    viewport.addEventListener('mouseup', () => {
        isDown = false;
        setTimeout(() => { wasDragging = false; }, 80);
    });

    viewport.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        const x = e.pageX - viewport.offsetLeft;
        const walk = (x - startX) * 1.35;
        if (Math.abs(walk) > 4) {
            wasDragging = true;
            viewport.scrollLeft = initialScrollLeft - walk;
        }
    });

    // Estado inicial de botones
    setTimeout(updateNavButtons, 100);

    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
};

// Modal para las piezas de Autor y Catálogo en Home
const openAparadorModal = (item) => {
    const modal = document.getElementById('aparador-modal');
    if (!modal) return;

    const titleEl = document.getElementById('aparador-modal-title');
    const storyEl = document.getElementById('aparador-modal-story');
    const imgEl = document.getElementById('aparador-modal-img');
    const priceEl = document.getElementById('aparador-modal-price');
    const weightEl = document.getElementById('aparador-modal-weight');
    const weightWrapEl = document.getElementById('aparador-modal-weight-wrap');
    const dimEl = document.getElementById('aparador-modal-dimensions');
    const finishEl = document.getElementById('aparador-modal-finish');
    const wppEl = document.getElementById('aparador-modal-whatsapp');

    if (titleEl) titleEl.textContent = item.name;
    if (storyEl) storyEl.textContent = item.story;
    if (imgEl) {
        imgEl.src = item.img;
        imgEl.alt = item.name;
    }

    // Miniaturas de galería para el modal si la pieza cuenta con más de una imagen
    const modalThumbsBar = document.getElementById('aparador-modal-thumbs-bar');
    if (modalThumbsBar) {
        modalThumbsBar.innerHTML = '';
        const imgList = (item.images && item.images.length > 0) ? item.images : (item.img ? [item.img] : []);
        if (imgList.length > 1) {
            imgList.forEach((imgSrc, idx) => {
                const thumb = document.createElement('button');
                thumb.type = 'button';
                thumb.className = `ficha-thumb-btn${idx === 0 ? ' active' : ''}`;
                thumb.setAttribute('aria-label', `Ver foto ${idx + 1}`);
                thumb.innerHTML = `<img src="${imgSrc}" alt="${item.name} vista ${idx + 1}">`;
                thumb.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (imgEl) imgEl.src = imgSrc;
                    modalThumbsBar.querySelectorAll('.ficha-thumb-btn').forEach(b => b.classList.toggle('active', b === thumb));
                });
                modalThumbsBar.appendChild(thumb);
            });
            modalThumbsBar.style.display = 'flex';
        } else {
            modalThumbsBar.style.display = 'none';
        }
    }
    if (priceEl) priceEl.textContent = item.priceFormatted || '';
    const priceWrapEl = document.getElementById('aparador-modal-price-wrap');
    if (priceWrapEl) {
        priceWrapEl.style.display = item.hidePrice ? 'none' : '';
    }
    if (weightEl) weightEl.textContent = item.weightFormatted || '';
    if (weightWrapEl) {
        weightWrapEl.style.display = item.hideWeight ? 'none' : '';
    }
    if (dimEl) dimEl.textContent = item.dimensions;
    if (finishEl) finishEl.textContent = item.finish;

    const badgeEl = document.getElementById('aparador-modal-badge');
    const originTagEl = modal.querySelector('.ficha-origin-tag');
    const isTrend = (typeof TREND_ITEMS !== 'undefined' && TREND_ITEMS.some(t => t.id === item.id)) || (item.id && item.id.startsWith('trend-'));
    const isFixed = item.pricingType === 'fixed';

    if (badgeEl) {
        if (isTrend) {
            badgeEl.innerHTML = '✦ Nueva Temporada · Portugal ✦';
        } else if (isFixed) {
            badgeEl.innerHTML = 'Pieza Especial';
        } else {
            badgeEl.innerHTML = 'Cerámica por Kilo';
        }
    }
    if (originTagEl) {
        if (isTrend) {
            originTagEl.textContent = 'BasKula · Nueva Temporada';
        } else if (isFixed) {
            originTagEl.textContent = 'BasKula · Piezas Especiales';
        } else {
            originTagEl.textContent = 'BasKula · Cerámica Portuguesa por Kilo';
        }
    }

    if (wppEl) {
        const wppTextSpan = wppEl.querySelector('span');
        if (isTrend) {
            if (wppTextSpan) wppTextSpan.textContent = 'Consultar por esta colección';
            const text = encodeURIComponent(`Hola BasKula, quisiera consultar por las piezas de la ${item.name} de Nueva Temporada que vi en su web.`);
            wppEl.href = `https://wa.me/59893658477?text=${text}`;
        } else if (isFixed) {
            if (wppTextSpan) wppTextSpan.textContent = '¡Reservar por WhatsApp!';
            const text = encodeURIComponent(`Hola BasKula, quisiera consultar disponibilidad para reservar y retirar en Punta Piedras la pieza ${item.name} (${item.priceFormatted}) que vi en su web.`);
            wppEl.href = `https://wa.me/59893658477?text=${text}`;
        } else {
            if (wppTextSpan) wppTextSpan.textContent = 'Consultar por esta pieza';
            const text = encodeURIComponent(`Hola BasKula, quisiera consultar por la pieza "${item.name}" (${item.weightFormatted ? item.weightFormatted + ' · ' : ''}${item.priceFormatted}) que vi en el catálogo de su web.`);
            wppEl.href = `https://wa.me/59893658477?text=${text}`;
        }
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
};

const closeAparadorModal = () => {
    const modal = document.getElementById('aparador-modal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
};

// ==========================================================================
// VISOR DE GALERÍA LIMPIO (ESTILO HERRAMIENTA BASKULA)
// ==========================================================================
const openFestiveViewerModal = (item) => {
    const modal = document.getElementById('festive-viewer-modal');
    if (!modal) return;

    const imgEl = document.getElementById('festive-viewer-img');
    const thumbsContainer = document.getElementById('festive-viewer-thumbs');

    const imgList = (item.images && item.images.length > 0) ? item.images : (item.img ? [item.img] : []);

    if (imgEl && imgList.length > 0) {
        imgEl.src = imgList[0];
        imgEl.alt = item.name;
    }

    if (thumbsContainer) {
        thumbsContainer.innerHTML = '';
        if (imgList.length > 1) {
            imgList.forEach((src, idx) => {
                const thumbBtn = document.createElement('button');
                thumbBtn.type = 'button';
                thumbBtn.className = `festive-viewer-thumb-btn${idx === 0 ? ' active' : ''}`;
                thumbBtn.setAttribute('aria-label', `Ver imagen ${idx + 1} de ${item.name}`);
                thumbBtn.innerHTML = `<img src="${src}" alt="" loading="lazy">`;

                thumbBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (imgEl) {
                        imgEl.style.opacity = '0';
                        setTimeout(() => {
                            imgEl.src = src;
                            imgEl.style.opacity = '1';
                        }, 120);
                    }
                    thumbsContainer.querySelectorAll('.festive-viewer-thumb-btn').forEach(btn => btn.classList.remove('active'));
                    thumbBtn.classList.add('active');
                });

                thumbsContainer.appendChild(thumbBtn);
            });
            thumbsContainer.style.display = 'flex';
        } else {
            thumbsContainer.style.display = 'none';
        }
    }

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
};

const closeFestiveViewerModal = () => {
    const modal = document.getElementById('festive-viewer-modal');
    if (!modal) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
};

// ==========================================================================
// CARRUSEL DE PRODUCTOS POR KILO (DEBAJO DE "UNA EXPERIENCIA DIFERENTE")
// ==========================================================================
const PRODUCTS_CAROUSEL_ITEMS = [
    {
        id: 'plato-rayas-navy',
        name: 'Plato Playo Rayas Navy',
        shortName: 'Plato Rayas Navy',
        category: 'platos',
        weight: 0.975,
        weightFormatted: '0.98 kg',
        rate: 16.50,
        priceFormatted: '$16.50 / kg',
        pricingType: 'weight',
        img: 'images/ceramics/plato-rayas-navy.webp',
        dimensions: 'Ø 28 cm · Alto 2.2 cm',
        finish: 'Esmaltado Brillante Vítreo',
        story: 'Plato playo de inspiración mediterránea y estética marinera. Su composición de franjas azul índigo de trazo orgánico sobre fondo blanco puro viste cualquier mesa con frescura, elegancia y calidez artesanal.'
    },
    {
        id: 'bowl-rayas-navy',
        name: 'Bowl Cerealero Rayas Navy',
        shortName: 'Bowl Rayas Navy',
        category: 'bowls',
        weight: 0.480,
        weightFormatted: '0.48 kg',
        rate: 29.50,
        priceFormatted: '$29.50 / kg',
        pricingType: 'weight',
        img: 'images/ceramics/bowl-rayas-navy.webp',
        dimensions: 'Ø 14.5 cm · Alto 8 cm (550 ml)',
        finish: 'Esmaltado Brillante Vítreo',
        story: 'Bowl cónico con fileteado vertical en azul profundo sobre base cerámica blanca. Cómodo y versátil, ideal para desayunos, cereales, sopas, yogurt o dips en el centro de la mesa.'
    },
    {
        id: 'taza-rayas-navy',
        name: 'Taza Mug Rayas Navy',
        shortName: 'Taza Rayas Navy',
        category: 'tazas',
        weight: 0.360,
        weightFormatted: '0.36 kg',
        rate: 29.50,
        priceFormatted: '$29.50 / kg',
        pricingType: 'weight',
        img: 'images/ceramics/taza-rayas-navy.webp',
        dimensions: 'Ø 9 cm · Alto 11 cm (350 ml)',
        finish: 'Esmaltado Brillante Vítreo',
        story: 'Mug cerámico con asa ergonómica modelada y franjas verticales azul marino. De tacto cálido y cómodo agarre, perfecto para café filtrado, té en hebras o infusiones matutinas.'
    },
    {
        id: 'ensaladera-rayas-navy',
        name: 'Ensaladera Honda Rayas Navy',
        shortName: 'Ensaladera Rayas Navy',
        category: 'ensaladeras',
        weight: 0.975,
        weightFormatted: '0.98 kg',
        rate: 29.50,
        priceFormatted: '$29.50 / kg',
        pricingType: 'weight',
        img: 'images/ceramics/ensaladera-rayas-navy.webp',
        dimensions: 'Ø 25 cm · Alto 9.5 cm',
        finish: 'Esmaltado Brillante Vítreo',
        story: 'Pieza central de generosa capacidad con perfil abierto y líneas que convergen hacia la base. Diseñada para lucir ensaladas frescas, pastas para compartir o como frutero de autor en la cocina.'
    },
    {
        id: 'plato-corona-floral',
        name: 'Plato Playo Corona Floral',
        shortName: 'Plato Corona Floral',
        category: 'platos',
        weight: 0.875,
        weightFormatted: '0.88 kg',
        rate: 16.50,
        priceFormatted: '$16.50 / kg',
        pricingType: 'weight',
        img: 'images/ceramics/plato-corona-floral.webp',
        dimensions: 'Ø 27 cm · Alto 2.2 cm',
        finish: 'Esmaltado Satinado Suave',
        story: 'Una pieza de inspiración campestre y calidez mediterránea. Su diseño presenta una corona circular de hojas y flores pinceladas en tonos terracota y rosa empolvado, enmarcando el centro del plato para destacar los colores vivos.'
    },
    {
        id: 'plato-sol-botanico',
        name: 'Plato Entrada Sol Botánico',
        shortName: 'Plato Sol Botánico',
        category: 'platos',
        weight: 0.522,
        weightFormatted: '0.52 kg',
        rate: 16.50,
        priceFormatted: '$16.50 / kg',
        pricingType: 'weight',
        img: 'images/ceramics/plato-sol-botanico.webp',
        dimensions: 'Ø 21 cm · Alto 2.0 cm',
        finish: 'Esmaltado Brillante Vítreo',
        story: 'El complemento ideal para entradas, desayunos o postres. Destaca por su flor central y una delicada guarda radial en tonos arcilla tostada y rubor que irradia frescura.'
    }
];

// ==========================================================================
// SELECCIÓN FESTIVA (Artículos Navideños Exclusivos)
// ==========================================================================
const FESTIVE_CAROUSEL_ITEMS = [
    {
        id: 'plato-arbolito-rojo',
        name: 'Plato Árbol de Navidad verde con Relieve',
        shortName: 'Plato Árbol de Navidad verde con Relieve',
        category: 'platos',
        weight: 0.580,
        weightFormatted: '0.580 kg',
        rate: 16.50,
        priceFormatted: '$16.50 / kg',
        pricingType: 'weight',
        img: 'images/festive/plato-arbol-verde-nuevo.webp',
        images: [
            'images/festive/plato-arbol-verde-nuevo.webp',
            'images/festive/plato-arbolito-verde.webp'
        ],
        dimensions: '22 × 18 cm aprox.',
        finish: 'Esmalte Reactivo Verde Pino con Relieve',
        story: 'Plato artesanal en forma de arbolito navideño con esmalte reactivo y motivos festivos en relieve. Viste la mesa de Nochebuena con calidez y espíritu de celebración.'
    },
    {
        id: 'plato-arbolito-verde',
        name: 'Plato Árbol de Navidad rojo con Relieve',
        shortName: 'Plato Árbol de Navidad rojo con Relieve',
        category: 'platos',
        weight: 0.580,
        weightFormatted: '0.580 kg',
        rate: 16.50,
        priceFormatted: '$16.50 / kg',
        pricingType: 'weight',
        img: 'images/festive/plato-arbol-rojo-1.webp',
        images: [
            'images/festive/plato-arbol-rojo-1.webp',
            'images/festive/plato-arbol-rojo-2.webp'
        ],
        dimensions: '22 × 18 cm aprox.',
        finish: 'Esmalte Reactivo Rojo Carmín con Relieve',
        story: 'Plato festivo con silueta de pino en esmalte rojo carmín y texturas navideñas en relieve. Auténtico gres portugués para compartir en familia.'
    },
    {
        id: 'set-vajilla-blanco-perlado',
        name: 'Set de Vajilla Blanco con Borde Perlado',
        shortName: 'Set Vajilla Blanco Perlado',
        category: 'platos',
        weight: 1.450,
        weightFormatted: '1.450 kg (aprox.)',
        rate: 16.50,
        priceFormatted: '$16.50 / kg',
        pricingType: 'weight',
        img: 'images/festive/set-vajilla-blanco-perlado-1.webp',
        images: [
            'images/festive/set-vajilla-blanco-perlado-1.webp',
            'images/festive/set-vajilla-blanco-perlado-2.webp'
        ],
        dimensions: 'Plato llano Ø 27 cm · Plato postre Ø 21 cm · Bowl Ø 15 cm',
        finish: 'Esmalte Blanco Brillante con Borde Perlado',
        story: 'Elegante set de vajilla artesanal portuguesa con delicado relieve de perlas en el borde. Pureza, distinción y luminosidad para vestir mesas festivas y cotidianas.'
    },
    {
        id: 'fuente-rectangular-perlas',
        name: 'Fuente Rectangular Blanca con Borde Perlado',
        shortName: 'Fuente Rectangular Perlada',
        category: 'fuentes',
        weight: 1.280,
        weightFormatted: '1.280 kg (aprox.)',
        rate: 16.50,
        priceFormatted: '$16.50 / kg',
        pricingType: 'weight',
        img: 'images/festive/fuente-rectangular-perlas-1.webp',
        images: [
            'images/festive/fuente-rectangular-perlas-1.webp',
            'images/festive/fuente-rectangular-perlas-2.webp'
        ],
        dimensions: '32 × 22 cm · Alto 6 cm aprox.',
        finish: 'Esmalte Blanco Brillante con Borde Perlado y Asas',
        story: 'Fuente rectangular de cerámica portuguesa con detalle de perlas en relieve y cómodas asas laterales. Ideal para horno, pastas, asados o para servir al centro de la mesa con elegancia.'
    },
    {
        id: 'jarra-bicolor-azul',
        name: 'Jarra Bicolor Blanca & Azul',
        shortName: 'Jarra Bicolor Blanca & Azul',
        category: 'especial',
        weight: 0.750,
        weightFormatted: 'Pieza única',
        price: 35,
        priceFormatted: 'U$35',
        pricingType: 'fixed',
        img: 'images/festive/jarra-bicolor-azul.webp?v=20261125_hd2',
        dimensions: 'Pieza artesanal de cerámica',
        finish: 'Esmalte Bicolor Blanco & Azul Cobalto',
        story: 'Jarra artesanal en dos tonos: blanco luminoso y azul cobalto profundo. Ideal para servir agua, jugos o como florero protagonista en la mesa.'
    },
    {
        id: 'ensaladera-pintada-mano',
        name: 'Ensaladera Pintada a mano',
        shortName: 'Ensaladera Pintada a mano',
        category: 'especial',
        weight: 1.150,
        weightFormatted: 'Pieza única',
        price: 58,
        priceFormatted: 'U$58',
        pricingType: 'fixed',
        img: 'images/festive/ensaladera-pintada-mano.webp?v=20261125_hd',
        dimensions: 'Pieza artesanal de cerámica',
        finish: 'Esmalte Blanco Pintado a Mano',
        story: 'Ensaladera amplia pintada a mano con motivos botánicos en verde oliva, mostaza y azul. Una pieza única con alma artesanal para regalar o lucir al centro.'
    },
    {
        id: 'sopera-blanca-ingles',
        name: 'Sopera Blanca estilo inglés',
        shortName: 'Sopera Blanca estilo inglés',
        category: 'especial',
        weight: 1.600,
        weightFormatted: 'Pieza única',
        price: 48,
        priceFormatted: 'U$48',
        pricingType: 'fixed',
        img: 'images/festive/sopera-blanca-ingles.webp?v=20261125_hd2',
        dimensions: 'Con tapa y asas laterales',
        finish: 'Porcelana Blanca Brillante con Relieve Clásico',
        story: 'Sopera clásica de inspiración inglesa con tapa y asas moldeadas. Atemporal, cálida y perfecta para servir guisos, sopas o como pieza decorativa.'
    },
    {
        id: 'jarrita-coral-floreada',
        name: 'Jarrita Coral floreada',
        shortName: 'Jarrita Coral floreada',
        category: 'especial',
        weight: 0.550,
        weightFormatted: 'Pieza única',
        price: 35,
        priceFormatted: 'U$35',
        pricingType: 'fixed',
        img: 'images/festive/jarrita-coral-floreada.webp?v=20261125_hd2',
        dimensions: 'Pieza artesanal de cerámica',
        finish: 'Esmalte Blanco con Flores Coral Pintadas',
        story: 'Jarrita delicada con trazo floral en tono coral suave y guarda oscura en el borde. Encantadora para leche, salsas o pequeños ramos.'
    },
    {
        id: 'ensaladera-lechuga',
        name: 'Ensaladera lechuga',
        shortName: 'Ensaladera lechuga',
        category: 'especial',
        weight: 0.950,
        weightFormatted: 'Pieza única',
        price: 42,
        priceFormatted: 'U$42',
        pricingType: 'fixed',
        img: 'images/festive/ensaladera-lechuga.webp?v=20261125_hd',
        dimensions: 'Pieza artesanal con relieve orgánico',
        finish: 'Esmalte Verde Hoja Brillante',
        story: 'Ensaladera orgánica inspirada en hojas de lechuga con nervaduras en relieve y esmalte verde brillante. Un clásico portugués lleno de frescura.'
    },
    {
        id: 'frutera-coral-base',
        name: 'Frutera Coral con base',
        shortName: 'Frutera Coral con base',
        category: 'especial',
        weight: 1.100,
        weightFormatted: 'Pieza única',
        price: 38,
        priceFormatted: 'U$38',
        pricingType: 'fixed',
        img: 'images/festive/frutera-coral-base.webp?v=20261125_hd',
        dimensions: 'Con pie pedestal',
        finish: 'Esmalte Blanco con Rayas Coral & Terracota',
        story: 'Frutera elevada con pedestal y franjas verticales en tonos coral y terracota. Pensada para lucir frutas, tortas o mesas festivas con altura.'
    },
    {
        id: 'calabaza-con-tapa',
        name: 'Calabaza Con Tapa',
        shortName: 'Calabaza Con Tapa',
        category: 'especial',
        weight: 0.900,
        weightFormatted: 'Pieza única',
        price: 28,
        priceFormatted: 'U$28',
        pricingType: 'fixed',
        img: 'images/festive/calabaza-con-tapa.webp?v=20261206',
        dimensions: 'Pieza artesanal de cerámica',
        finish: 'Esmalte Brillante con Relieve',
        story: 'Sopera o recipiente con forma de calabaza y tapa moldeada. Un detalle artesanal cálido y original para servir o decorar la mesa.'
    },
    {
        id: 'ensaladera-bicolor-azul',
        name: 'Ensaladera Bicolor',
        shortName: 'Ensaladera Bicolor',
        category: 'ensaladeras',
        weight: 0.950,
        weightFormatted: 'Pieza única',
        pricingType: 'fixed',
        img: 'images/festive/ensaladera-bicolor-1.webp?v=20261206',
        dimensions: 'Pieza artesanal de cerámica',
        finish: 'Esmalte Bicolor Blanco & Azul',
        story: 'Ensaladera bicolor con baño esmaltado en azul intenso y borde blanco luminoso. Versátil y moderna para vestir la mesa.'
    },
    {
        id: 'ensaladera-bicolor-mostaza',
        name: 'Ensaladera Bicolor',
        shortName: 'Ensaladera Bicolor',
        category: 'ensaladeras',
        weight: 0.950,
        weightFormatted: 'Pieza única',
        pricingType: 'fixed',
        img: 'images/festive/ensaladera-bicolor-2.webp?v=20261206',
        dimensions: 'Pieza artesanal de cerámica',
        finish: 'Esmalte Bicolor Blanco & Mostaza',
        story: 'Ensaladera bicolor con baño esmaltado en tono mostaza cálido y blanco luminoso. Ideal para servir ensaladas o guarniciones.'
    },
    {
        id: 'ensaladera-bicolor-celeste',
        name: 'Ensaladera Bicolor',
        shortName: 'Ensaladera Bicolor',
        category: 'ensaladeras',
        weight: 0.950,
        weightFormatted: 'Pieza única',
        pricingType: 'fixed',
        img: 'images/festive/ensaladera-bicolor-3.webp?v=20261206',
        dimensions: 'Pieza artesanal de cerámica',
        finish: 'Esmalte Bicolor Blanco & Celeste Grisáceo',
        story: 'Ensaladera bicolor con baño esmaltado en tono celeste suave y blanco luminoso. Frescura y equilibrio en la mesa.'
    },
    {
        id: 'fuente-oval-regalar',
        name: 'Fuente Oval',
        shortName: 'Fuente Oval',
        category: 'fuentes',
        weight: 1.250,
        weightFormatted: 'Pieza única',
        pricingType: 'fixed',
        img: 'images/festive/fuente-oval.webp?v=20261206',
        dimensions: 'Pieza artesanal de cerámica',
        finish: 'Esmalte Artesanal Portugués',
        story: 'Fuente ovalada amplia de cerámica artesanal, ideal para presentar platos principales, asados o compartir al centro de la mesa.'
    },
    {
        id: 'jarra-grande-coral',
        name: 'Jarra Grande Coral',
        shortName: 'Jarra Grande Coral',
        category: 'especial',
        weight: 1.050,
        weightFormatted: 'Pieza única',
        pricingType: 'fixed',
        img: 'images/festive/jarra-grande-coral.webp?v=20261206',
        dimensions: 'Pieza artesanal de cerámica',
        finish: 'Esmalte Blanco con Detalles Coral',
        story: 'Jarra amplia con trazo artesanal en tonos coral. Pensada tanto para servir bebidas como para lucirse con flores frescas.'
    },
    {
        id: 'plato-arbol-navideno-rojo',
        name: 'Plato Arbol Navideño Rojo',
        shortName: 'Plato Arbol Navideño Rojo',
        category: 'platos',
        weight: 0.580,
        weightFormatted: 'Pieza única',
        pricingType: 'fixed',
        img: 'images/festive/plato-arbol-navideno-rojo.webp?v=20261206',
        dimensions: 'Pieza festiva de cerámica',
        finish: 'Esmalte Rojo Festivo con Relieve',
        story: 'Plato con silueta de árbol navideño en tono rojo festivo y detalles en relieve. Ideal para mesas de celebración o para regalar.'
    },
    {
        id: 'plato-arbol-navideno-verde',
        name: 'Plato Arbol Navideño Verde',
        shortName: 'Plato Arbol Navideño Verde',
        category: 'platos',
        weight: 0.580,
        weightFormatted: 'Pieza única',
        pricingType: 'fixed',
        img: 'images/festive/plato-arbol-navideno-verde.webp?v=20261206',
        dimensions: 'Pieza festiva de cerámica',
        finish: 'Esmalte Verde Pino con Relieve',
        story: 'Plato con silueta de árbol navideño en esmalte verde pino y textura artesanal. Un clásico festivo para compartir en familia.'
    },
    {
        id: 'plato-de-sitio',
        name: 'Plato de Sitio',
        shortName: 'Plato de Sitio',
        category: 'platos',
        weight: 0.850,
        weightFormatted: 'Pieza única',
        price: 30,
        priceFormatted: 'U$30',
        pricingType: 'fixed',
        img: 'images/festive/plato-de-sitio.webp?v=20261206',
        dimensions: 'Pieza artesanal de cerámica',
        finish: 'Esmalte Artesanal Portugués',
        story: 'Plato de sitio amplio para enmarcar la vajilla y darle jerarquía y calidez a cada lugar de la mesa.'
    },
    {
        id: 'tabla-amplia-con-asa',
        name: 'Tabla Amplia con Asa',
        shortName: 'Tabla Amplia con Asa',
        category: 'fuentes',
        weight: 1.150,
        weightFormatted: 'Pieza única',
        pricingType: 'fixed',
        img: 'images/festive/tabla-amplia-con-asa.webp?v=20261206',
        dimensions: 'Pieza artesanal de cerámica',
        finish: 'Esmalte Artesanal con Asa Integrada',
        story: 'Tabla amplia de cerámica con asa ergonómica para servir quesos, panes o entradas directo a la mesa.'
    }
];

const initFestiveCarousel = () => {
    function createFestiveProductCard(item) {
        const card = document.createElement('article');
        card.className = 'bw-product-card';
        card.setAttribute('data-id', item.id);
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', `Ver ${item.name} en Instagram`);

        card.innerHTML = `
            <div class="bw-product-card__figure">
                <div class="bw-product-card__media">
                    ${createCardWeighButton(item)}
                    <img src="${item.img}" alt="${item.name} — BasKula Fiestas" class="bw-product-card__image" loading="lazy" decoding="async" draggable="false" width="320" height="320">
                    <a href="https://www.instagram.com/baskula.uy/" target="_blank" rel="noopener noreferrer" class="gallery-view-hint" aria-label="Saber más sobre ${item.name} en Instagram" onclick="event.stopPropagation();"><i data-lucide="instagram"></i> Saber más</a>
                </div>
            </div>
            <div class="bw-product-card__info">
                <span class="bw-product-title" style="cursor: pointer;">${item.name}</span>
            </div>
        `;

        let wasDragging = false;
        card.addEventListener('click', (e) => {
            if (wasDragging) {
                e.preventDefault();
                return;
            }
            if (e.target.closest('.card-heart-btn')) return;
            if (e.target.closest('.gallery-view-hint')) return;
            openFestiveViewerModal(item);
        });

        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                if (e.target.closest('.card-heart-btn') || e.target.closest('.gallery-view-hint')) return;
                e.preventDefault();
                openFestiveViewerModal(item);
            }
        });

        return card;
    }

    function setupMiniFestiveCarousel(trackId, viewportId, prevBtnId, nextBtnId, dotsId, items, options = {}) {
        const track = document.getElementById(trackId);
        const viewport = document.getElementById(viewportId);
        const prevBtn = document.getElementById(prevBtnId);
        const nextBtn = document.getElementById(nextBtnId);
        const dotsContainer = document.getElementById(dotsId);
        const counterEl = options.counterId ? document.getElementById(options.counterId) : null;

        if (!track || !viewport) return;

        track.innerHTML = '';
        if (dotsContainer) dotsContainer.innerHTML = '';
        if (counterEl && items.length) {
            const initStep = options.stepByCards || 1;
            counterEl.textContent = initStep > 1 && items.length >= initStep
                ? `1–${initStep} / ${items.length}`
                : `1 / ${items.length}`;
        }

        let wasDragging = false;

        const stepCards = options.stepByCards || 0;
        const pageStarts = [];
        if (stepCards > 1 && items.length > 0) {
            const totalPages = Math.ceil(items.length / stepCards);
            const maxStartIdx = Math.max(0, items.length - stepCards);
            for (let p = 0; p < totalPages; p++) {
                pageStarts.push(Math.min(p * stepCards, maxStartIdx));
            }
        }

        items.forEach((item) => {
            const card = createFestiveProductCard(item);
            track.appendChild(card);
        });

        if (dotsContainer) {
            const dotTargets = pageStarts.length > 0 ? pageStarts : items.map((_, i) => i);
            dotTargets.forEach((cardIdx, dotIdx) => {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = `bw-dot${dotIdx === 0 ? ' active' : ''}`;
                dot.setAttribute('aria-label', pageStarts.length > 0 ? `Ver grupo ${dotIdx + 1}` : `Ver producto ${dotIdx + 1}`);
                dot.addEventListener('click', () => {
                    const cardEl = track.querySelectorAll('.bw-product-card')[cardIdx];
                    if (cardEl) {
                        viewport.scrollTo({
                            left: cardEl.offsetLeft - track.offsetLeft,
                            behavior: 'smooth'
                        });
                    }
                });
                dotsContainer.appendChild(dot);
            });
        }

        const updateNavButtons = () => {
            if (!prevBtn || !nextBtn) return;
            const maxScroll = viewport.scrollWidth - viewport.clientWidth - 4;

            if (viewport.scrollWidth <= viewport.clientWidth + 4) {
                prevBtn.style.display = 'none';
                nextBtn.style.display = 'none';
                if (dotsContainer) dotsContainer.style.display = 'none';
                if (counterEl && items.length) counterEl.textContent = `1–${items.length} / ${items.length}`;
                return;
            } else {
                prevBtn.style.display = '';
                nextBtn.style.display = '';
                if (dotsContainer) dotsContainer.style.display = '';
                prevBtn.disabled = viewport.scrollLeft <= 4;
                nextBtn.disabled = viewport.scrollLeft >= maxScroll;
            }

            if (dotsContainer || counterEl) {
                const dots = dotsContainer ? dotsContainer.querySelectorAll('.bw-dot') : [];
                const cards = Array.from(track.querySelectorAll('.bw-product-card'));
                const step = options.stepByCards || 1;

                let activeIdx = 0;
                let activeDotIdx = 0;
                if (step > 1 && pageStarts.length > 0) {
                    let minDiff = Infinity;
                    pageStarts.forEach((cardIdx, pIdx) => {
                        const card = cards[cardIdx];
                        if (!card) return;
                        const cLeft = card.offsetLeft - track.offsetLeft;
                        const diff = Math.abs(viewport.scrollLeft - cLeft);
                        if (diff < minDiff) {
                            minDiff = diff;
                            activeIdx = cardIdx;
                            activeDotIdx = pIdx;
                        }
                    });
                } else {
                    const scrollMiddle = viewport.scrollLeft + (viewport.clientWidth / 2);
                    cards.forEach((card, i) => {
                        const cLeft = card.offsetLeft - track.offsetLeft;
                        const cRight = cLeft + card.offsetWidth;
                        if (scrollMiddle >= cLeft && scrollMiddle < cRight) {
                            activeIdx = i;
                            activeDotIdx = i;
                        }
                    });
                }

                if (dots.length) {
                    dots.forEach(d => d.classList.remove('active'));
                    if (dots[activeDotIdx]) dots[activeDotIdx].classList.add('active');
                }
                if (counterEl && cards.length) {
                    if (step > 1 && cards.length >= step) {
                        const endIdx = Math.min(activeIdx + step, cards.length);
                        counterEl.textContent = `${activeIdx + 1}–${endIdx} / ${cards.length}`;
                    } else {
                        counterEl.textContent = `${activeIdx + 1} / ${cards.length}`;
                    }
                }
            }
        };

        const scrollByCards = (direction) => {
            const cards = Array.from(track.querySelectorAll('.bw-product-card'));
            if (!cards.length) return;

            let firstVisibleIdx = 0;
            let minDiff = Infinity;
            cards.forEach((card, i) => {
                const cLeft = card.offsetLeft - track.offsetLeft;
                const diff = Math.abs(viewport.scrollLeft - cLeft);
                if (diff < minDiff) {
                    minDiff = diff;
                    firstVisibleIdx = i;
                }
            });

            const maxStartIdx = Math.max(0, cards.length - stepCards);
            const targetIdx = direction > 0
                ? Math.min(firstVisibleIdx + stepCards, maxStartIdx)
                : Math.max(firstVisibleIdx - stepCards, 0);

            const targetCard = cards[targetIdx];
            if (targetCard) {
                viewport.scrollTo({
                    left: targetCard.offsetLeft - track.offsetLeft,
                    behavior: 'smooth'
                });
            }
        };

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (stepCards > 0) {
                    scrollByCards(-1);
                } else {
                    const scrollDistance = viewport.clientWidth * 0.75;
                    viewport.scrollBy({ left: -scrollDistance, behavior: 'smooth' });
                }
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (stepCards > 0) {
                    scrollByCards(1);
                } else {
                    const scrollDistance = viewport.clientWidth * 0.75;
                    viewport.scrollBy({ left: scrollDistance, behavior: 'smooth' });
                }
            });
        }

        viewport.addEventListener('scroll', updateNavButtons, { passive: true });
        window.addEventListener('resize', updateNavButtons, { passive: true });

        let isDown = false;
        let startX = 0;
        let initialScrollLeft = 0;

        viewport.addEventListener('mousedown', (e) => {
            isDown = true;
            wasDragging = false;
            startX = e.pageX - viewport.offsetLeft;
            initialScrollLeft = viewport.scrollLeft;
        });

        viewport.addEventListener('mouseleave', () => {
            isDown = false;
        });

        viewport.addEventListener('mouseup', () => {
            isDown = false;
            setTimeout(() => { wasDragging = false; }, 80);
        });

        viewport.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            const x = e.pageX - viewport.offsetLeft;
            const walk = (x - startX) * 1.35;
            if (Math.abs(walk) > 4) {
                wasDragging = true;
                viewport.scrollLeft = initialScrollLeft - walk;
            }
        });

        setTimeout(updateNavButtons, 100);
    }

    function setupPolaroidCoverflowCarousel(trackId, viewportId, prevBtnId, nextBtnId, dotsId, items) {
        const track = document.getElementById(trackId);
        const viewport = document.getElementById(viewportId);
        const prevBtn = document.getElementById(prevBtnId);
        const nextBtn = document.getElementById(nextBtnId);
        const dotsContainer = document.getElementById(dotsId);

        if (!track || !viewport || !items.length) return;

        track.innerHTML = '';
        if (dotsContainer) dotsContainer.innerHTML = '';

        let activeIdx = 0;
        const n = items.length;
        const cards = [];

        items.forEach((item, idx) => {
            const card = document.createElement('article');
            card.className = 'polaroid-card';
            card.setAttribute('tabindex', '0');
            card.setAttribute('aria-label', `${item.name}`);

            card.innerHTML = `
                <div class="polaroid-frame">
                    <div class="polaroid-photo-wrap">
                        ${item.pricingType === 'fixed' ? '' : createCardWeighButton(item)}
                        <img src="${item.img}" alt="${item.name} — BasKula Fiestas" class="polaroid-photo" loading="lazy" decoding="async" draggable="false" width="320" height="320">
                    </div>
                    <div class="polaroid-caption">${item.shortName || item.name}</div>
                    <span class="polaroid-hint">Ver detalle</span>
                </div>
            `;

            card.addEventListener('click', (e) => {
                if (e.target.closest('.card-heart-btn')) return;
                if (idx !== activeIdx) {
                    activeIdx = idx;
                    layout();
                } else {
                    openFestiveViewerModal(item);
                }
            });

            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    if (e.target.closest('.card-heart-btn')) return;
                    e.preventDefault();
                    if (idx !== activeIdx) {
                        activeIdx = idx;
                        layout();
                    } else {
                        openFestiveViewerModal(item);
                    }
                }
            });

            track.appendChild(card);
            cards.push(card);

            if (dotsContainer) {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = `bw-dot${idx === 0 ? ' active' : ''}`;
                dot.setAttribute('aria-label', `Ver producto ${idx + 1}`);
                dot.addEventListener('click', () => {
                    activeIdx = idx;
                    layout();
                });
                dotsContainer.appendChild(dot);
            }
        });

        const layout = () => {
            const isMobile = window.innerWidth <= 600;
            const step1 = isMobile ? 90 : 145;

            cards.forEach((card, idx) => {
                let rel = idx - activeIdx;
                if (rel > n / 2) rel -= n;
                if (rel < -n / 2) rel += n;

                const absRel = Math.abs(rel);
                card.classList.toggle('is-center', rel === 0);

                if (rel === 0) {
                    card.style.transform = 'translate(-50%, -50%) translateX(0px) scale(1)';
                    card.style.zIndex = '20';
                    card.style.opacity = '1';
                    card.style.filter = 'none';
                    card.style.pointerEvents = 'auto';
                } else if (absRel === 1) {
                    card.style.transform = `translate(-50%, -50%) translateX(${rel * step1}px) scale(0.72)`;
                    card.style.zIndex = '10';
                    card.style.opacity = '0.32';
                    card.style.filter = 'blur(0.5px)';
                    card.style.pointerEvents = 'auto';
                } else {
                    card.style.transform = 'translate(-50%, -50%) translateX(0px) scale(0.52)';
                    card.style.zIndex = '1';
                    card.style.opacity = '0';
                    card.style.pointerEvents = 'none';
                }
            });

            if (dotsContainer) {
                const dots = dotsContainer.querySelectorAll('.bw-dot');
                dots.forEach((d, i) => d.classList.toggle('active', i === activeIdx));
            }
        };

        const go = (dir) => {
            activeIdx = (activeIdx + dir + n) % n;
            layout();
        };

        if (prevBtn) prevBtn.addEventListener('click', () => go(-1));
        if (nextBtn) nextBtn.addEventListener('click', () => go(1));

        let touchStartX = 0;
        viewport.addEventListener('touchstart', (e) => {
            if (e.touches && e.touches.length) touchStartX = e.touches[0].clientX;
        }, { passive: true });
        viewport.addEventListener('touchend', (e) => {
            if (!e.changedTouches || !e.changedTouches.length) return;
            const dx = e.changedTouches[0].clientX - touchStartX;
            if (Math.abs(dx) > 36) go(dx < 0 ? 1 : -1);
        }, { passive: true });

        window.addEventListener('resize', layout, { passive: true });
        layout();
    }

    // Bloque 2: Lookbook Editorial de Mesas Puestas (5 vistas en PC / Swipe en móvil + Lightbox Shop the Look con Siluetas SVG)
    const LOOKBOOK_MESAS = [
        {
            img: 'images/festive/mesa-1-verde.webp?v=20261125',
            title: 'Verde perlado',
            sub: 'Blancos',
            viewBox: '0 0 736 1017',
            aspectRatio: '736 / 1017',
            items: [
                'plato-hondo-oliva-perlado',
                'plato-postre-oliva-perlado',
                'plato-pan-oliva-perlado',
                'bowl-oliva-perlado',
                'panera-verde-perlada',
                'bowl-wt-mate',
                'vacito-cafe-blanco',
                'sopera-blanca-ingles'
            ],
            // Ordenados de abajo hacia arriba en z-order para que los platos apilados detecten el ala exterior vs el plato superior
            contours: [
                // Individual principal (abajo-izquierda): Plato Postre abajo + Plato de Pan encima
                {
                    itemId: 'plato-postre-oliva-perlado',
                    tag: 'ellipse',
                    attrs: { cx: 208, cy: 634, rx: 187, ry: 121, transform: 'rotate(-2 208 634)' },
                    labelPos: { x: 28, y: 76 }
                },
                {
                    itemId: 'plato-pan-oliva-perlado',
                    tag: 'ellipse',
                    attrs: { cx: 217, cy: 616, rx: 146, ry: 94, transform: 'rotate(-2 217 616)' },
                    labelPos: { x: 29, y: 55 }
                },
                // Atril de madera al fondo: Plato Postre (atrás) + Plato de Pan (adelante)
                {
                    itemId: 'plato-postre-oliva-perlado',
                    tag: 'ellipse',
                    attrs: { cx: 536, cy: 215, rx: 66, ry: 88, transform: 'rotate(-8 536 215)' }
                },
                {
                    itemId: 'plato-pan-oliva-perlado',
                    tag: 'ellipse',
                    attrs: { cx: 410, cy: 276, rx: 37, ry: 65, transform: 'rotate(-7 410 276)' }
                },
                // Platos Postre a la derecha media
                {
                    itemId: 'plato-postre-oliva-perlado',
                    tag: 'ellipse',
                    attrs: { cx: 695, cy: 468, rx: 95, ry: 52, transform: 'rotate(5 695 468)' }
                },
                // Pilas de Platos Hondos (derecha y arriba-izquierda)
                {
                    itemId: 'plato-hondo-oliva-perlado',
                    tag: 'ellipse',
                    attrs: { cx: 725, cy: 648, rx: 122, ry: 112, transform: 'rotate(12 725 648)' },
                    labelPos: { x: 82, y: 56 }
                },
                {
                    itemId: 'plato-hondo-oliva-perlado',
                    tag: 'ellipse',
                    attrs: { cx: 208, cy: 194, rx: 94, ry: 28 }
                },
                // Bowl Oliva Perlado en primer plano abajo-derecha
                {
                    itemId: 'bowl-oliva-perlado',
                    tag: 'ellipse',
                    attrs: { cx: 512, cy: 898, rx: 174, ry: 140, transform: 'rotate(8 512 898)' },
                    labelPos: { x: 66, y: 74 }
                },
                // Panera Verde Perlada arriba-izquierda
                {
                    itemId: 'panera-verde-perlada',
                    tag: 'path',
                    attrs: { d: 'M 79 240 C 105 224, 175 224, 197 243 L 184 295 C 160 305, 110 304, 92 293 Z' },
                    labelPos: { x: 20, y: 21 }
                },
                // Blancos: Bowl Wt Mate (suelto a la derecha y apilado a la izquierda) + Vasito Café Blanco
                {
                    itemId: 'bowl-wt-mate',
                    tag: 'ellipse',
                    attrs: { cx: 556, cy: 512, rx: 92, ry: 60, transform: 'rotate(4 556 512)' },
                    labelPos: { x: 75, y: 46 }
                },
                {
                    itemId: 'bowl-wt-mate',
                    tag: 'path',
                    attrs: { d: 'M 196 262 L 272 250 L 312 268 L 306 336 L 254 348 L 206 336 Z' }
                },
                {
                    itemId: 'vacito-cafe-blanco',
                    tag: 'path',
                    attrs: { d: 'M 510 384 L 550 378 L 592 386 L 584 454 L 548 458 L 514 452 Z' },
                    labelPos: { x: 74, y: 36 }
                },
                // Sopera Blanca estilo inglés al centro
                {
                    itemId: 'sopera-blanca-ingles',
                    tag: 'path',
                    attrs: { d: 'M 256 412 L 270 350 L 336 304 L 366 304 L 436 348 L 448 408 L 436 488 L 352 494 L 268 464 Z' },
                    labelPos: { x: 48, y: 36 }
                }
            ]
        },
        {
            img: 'images/festive/mesa-2-borgona.webp?v=20261125',
            title: 'Nochebuena Borgoña',
            sub: 'Bordes Perlados',
            viewBox: '0 0 960 826',
            aspectRatio: '960 / 826',
            items: [
                'plato-principal-burdeos-perlado',
                'plato-postre-burdeos-perlado',
                'bowl-burdeos-perlado',
                'plato-sitio-wt',
                'fuente-wt-perlada',
                'vacito-cafe-blanco'
            ],
            // Los 2 lugares puestos en la mesa (Plato Sitio Wt -> Principal -> Postre -> Bowl) + Fuentes y Vasitos Blancos
            contours: [
                // Lugar 1 (Primer plano): Plato de Sitio Wt -> Principal -> Postre -> Bowl
                {
                    itemId: 'plato-sitio-wt',
                    tag: 'ellipse',
                    attrs: { cx: 688, cy: 694, rx: 288, ry: 134, transform: 'rotate(2 688 694)' },
                    labelPos: { x: 46, y: 88 }
                },
                {
                    itemId: 'plato-principal-burdeos-perlado',
                    tag: 'ellipse',
                    attrs: { cx: 686, cy: 676, rx: 256, ry: 114, transform: 'rotate(3 686 676)' },
                    labelPos: { x: 64, y: 92 }
                },
                {
                    itemId: 'plato-postre-burdeos-perlado',
                    tag: 'ellipse',
                    attrs: { cx: 678, cy: 668, rx: 206, ry: 92, transform: 'rotate(3 678 668)' },
                    labelPos: { x: 48, y: 78 }
                },
                {
                    itemId: 'bowl-burdeos-perlado',
                    tag: 'path',
                    attrs: { d: 'M 516 594 A 180 62 0 1 1 874 612 C 858 666, 804 700, 694 696 C 584 692, 534 652, 516 594 Z' },
                    labelPos: { x: 70, y: 63 }
                },
                // Lugar 2 (Segundo plano a la derecha): Plato de Sitio Wt -> Principal -> Postre -> Bowl
                {
                    itemId: 'plato-sitio-wt',
                    tag: 'ellipse',
                    attrs: { cx: 842, cy: 488, rx: 174, ry: 58, transform: 'rotate(2 842 488)' }
                },
                {
                    itemId: 'plato-principal-burdeos-perlado',
                    tag: 'ellipse',
                    attrs: { cx: 836, cy: 479, rx: 160, ry: 53, transform: 'rotate(2 836 479)' }
                },
                {
                    itemId: 'plato-postre-burdeos-perlado',
                    tag: 'ellipse',
                    attrs: { cx: 838, cy: 467, rx: 134, ry: 45, transform: 'rotate(2 838 467)' }
                },
                {
                    itemId: 'bowl-burdeos-perlado',
                    tag: 'path',
                    attrs: { d: 'M 722 404 C 760 388, 905 390, 940 412 L 912 454 C 865 470, 775 466, 742 444 Z' }
                },
                // Fuente Wt Perlada (pila izquierda)
                {
                    itemId: 'fuente-wt-perlada',
                    tag: 'path',
                    attrs: { d: 'M 0 486 L 340 480 L 394 492 L 384 650 L 368 772 L 326 836 L 230 846 L 0 846 Z' },
                    labelPos: { x: 20, y: 64 }
                },
                // Los 3 Vasitos Café Blanco en el centro de la mesa
                {
                    itemId: 'vacito-cafe-blanco',
                    tag: 'path',
                    attrs: { d: 'M 478 510 L 524 502 L 568 510 L 560 582 L 520 588 L 484 582 Z' },
                    labelPos: { x: 52, y: 58 }
                },
                {
                    itemId: 'vacito-cafe-blanco',
                    tag: 'path',
                    attrs: { d: 'M 610 462 L 666 454 L 722 464 L 712 538 L 666 544 L 614 538 Z' }
                },
                {
                    itemId: 'vacito-cafe-blanco',
                    tag: 'path',
                    attrs: { d: 'M 580 404 L 612 398 L 644 406 L 638 476 L 608 480 L 584 474 Z' }
                }
            ]
        },
        {
            img: 'images/festive/mesa-3-chocolate.webp?v=20261125',
            title: 'Tiramisú',
            sub: 'Ideal postres',
            viewBox: '0 0 960 986',
            aspectRatio: '960 / 986',
            items: [
                'plato-principal-tiramisu',
                'plato-postre-tiramisu',
                'bowl-hondo-tiramisu',
                'bowl-tiramisu',
                'bowl-mini-tiramisu',
                'taza-tiramisu',
                'ensaladera-tiramisu',
                'bowl-wt-mate',
                'calabaza-con-tapa'
            ],
            contours: [
                // Individual derecho: Plato Principal -> Plato Postre -> Bowl Hondo
                {
                    itemId: 'plato-principal-tiramisu',
                    tag: 'ellipse',
                    attrs: { cx: 643, cy: 612, rx: 198, ry: 92, transform: 'rotate(6 643 612)' },
                    labelPos: { x: 74, y: 69 }
                },
                {
                    itemId: 'plato-postre-tiramisu',
                    tag: 'ellipse',
                    attrs: { cx: 644, cy: 602, rx: 158, ry: 72, transform: 'rotate(6 644 602)' },
                    labelPos: { x: 52, y: 63 }
                },
                {
                    itemId: 'bowl-hondo-tiramisu',
                    tag: 'path',
                    attrs: { d: 'M 521 520 A 120 42 0 1 1 760 536 C 752 596, 704 624, 638 622 C 572 620, 526 584, 521 520 Z' },
                    labelPos: { x: 66, y: 47 }
                },
                // Primer plano abajo-izquierda: Plato Principal abajo + Bowl Mini encima
                {
                    itemId: 'plato-principal-tiramisu',
                    tag: 'ellipse',
                    attrs: { cx: 238, cy: 855, rx: 266, ry: 182, transform: 'rotate(-3 238 855)' }
                },
                {
                    itemId: 'bowl-mini-tiramisu',
                    tag: 'ellipse',
                    attrs: { cx: 234, cy: 772, rx: 198, ry: 130, transform: 'rotate(-3 234 772)' },
                    labelPos: { x: 26, y: 64 }
                },
                // Pila de Bowls Tiramisú detrás de las flores
                {
                    itemId: 'bowl-tiramisu',
                    tag: 'path',
                    attrs: { d: 'M 558 255 C 605 224, 668 206, 710 210 L 698 395 C 655 416, 585 414, 550 392 Z' },
                    labelPos: { x: 65, y: 24 }
                },
                // Tazas Tiramisú (derecha y centro)
                {
                    itemId: 'taza-tiramisu',
                    tag: 'path',
                    attrs: { d: 'M 800 432 C 830 418, 885 420, 902 434 L 890 535 C 865 548, 815 544, 796 526 Z' },
                    labelPos: { x: 86, y: 41 }
                },
                {
                    itemId: 'taza-tiramisu',
                    tag: 'path',
                    attrs: { d: 'M 532 406 C 565 393, 615 395, 640 408 L 636 475 C 600 486, 555 484, 536 480 Z' }
                },
                // Ensaladera Tiramisú a la izquierda
                {
                    itemId: 'ensaladera-tiramisu',
                    tag: 'path',
                    attrs: { d: 'M 109 356 A 80 22 0 1 1 268 362 L 260 404 C 234 422, 142 422, 114 404 Z' },
                    labelPos: { x: 20, y: 33 }
                },
                // Pila de Bowls Wt Mate blancos en el centro
                {
                    itemId: 'bowl-wt-mate',
                    tag: 'path',
                    attrs: { d: 'M 228 408 L 330 395 L 424 408 L 414 512 L 345 534 L 258 520 Z' },
                    labelPos: { x: 34, y: 41 }
                },
                // Calabaza con Tapa en primer plano a la izquierda
                {
                    itemId: 'calabaza-con-tapa',
                    tag: 'path',
                    attrs: { d: 'M 6 574 L 32 504 L 110 468 L 148 452 L 228 494 L 266 556 L 254 634 L 172 668 L 64 668 L 10 628 Z' },
                    labelPos: { x: 15, y: 50 }
                }
            ]
        },
        {
            img: 'images/festive/mesa-4-mediterranea.webp?v=20261125',
            title: 'Mediterráneo',
            sub: 'Mix & Match',
            viewBox: '0 0 816 1024',
            aspectRatio: '816 / 1024',
            items: [
                'plato-principal-egipto',
                'plato-postre-egipto',
                'plato-hondo-egipto',
                'plato-principal-biscocho-crema',
                'bowl-lk-mini-azul',
                'bowlcito-rayas-calidas',
                'bowlcito-rayas-rosa',
                'taza-lineada-rosa',
                'jarra-grande-coral'
            ],
            // Incluye la colección Egipto + las piezas Mix & Match recién catalogadas
            contours: [
                // 1. Individual de yute: Plato Principal (rombos amarillos) abajo + Plato Postre (camello) encima
                {
                    itemId: 'plato-principal-egipto',
                    tag: 'ellipse',
                    attrs: { cx: 603, cy: 510, rx: 148, ry: 92, transform: 'rotate(6 603 510)' },
                    labelPos: { x: 74, y: 59 }
                },
                {
                    itemId: 'plato-postre-egipto',
                    tag: 'ellipse',
                    attrs: { cx: 610, cy: 492, rx: 118, ry: 70, transform: 'rotate(6 610 492)' },
                    labelPos: { x: 73, y: 39 }
                },
                // 2. Borde izquierdo medio: Plato Principal Egipto (rombos amarillos) en el escurridor
                {
                    itemId: 'plato-principal-egipto',
                    tag: 'ellipse',
                    attrs: { cx: 26, cy: 564, rx: 110, ry: 76, transform: 'rotate(18 26 564)' }
                },
                // 3. Abajo a la izquierda: Platos Postre Egipto (camello) en el escurridor
                {
                    itemId: 'plato-postre-egipto',
                    tag: 'ellipse',
                    attrs: { cx: 128, cy: 792, rx: 168, ry: 105, transform: 'rotate(-38 128 792)' }
                },
                {
                    itemId: 'plato-postre-egipto',
                    tag: 'ellipse',
                    attrs: { cx: 182, cy: 896, rx: 192, ry: 118, transform: 'rotate(-42 182 896)' }
                },
                // 4. Estante inferior derecho: Pila de Platos Principales abajo + Platos Postre (camello) encima
                {
                    itemId: 'plato-principal-egipto',
                    tag: 'ellipse',
                    attrs: { cx: 712, cy: 868, rx: 126, ry: 108 }
                },
                {
                    itemId: 'plato-postre-egipto',
                    tag: 'ellipse',
                    attrs: { cx: 738, cy: 752, rx: 104, ry: 98, transform: 'rotate(-5 738 752)' }
                },
                // 5. Pila terracota arriba izquierda: Plato Hondo Egipto
                {
                    itemId: 'plato-hondo-egipto',
                    tag: 'ellipse',
                    attrs: { cx: 146, cy: 304, rx: 124, ry: 56, transform: 'rotate(-4 146 304)' },
                    labelPos: { x: 18, y: 26 }
                },
                // 6. Plato Principal Biscocho Crema abajo + Bowl LK Mini Azul apilado encima
                {
                    itemId: 'plato-principal-biscocho-crema',
                    tag: 'ellipse',
                    attrs: { cx: 234, cy: 554, rx: 130, ry: 82, transform: 'rotate(-6 234 554)' },
                    labelPos: { x: 28, y: 62 }
                },
                {
                    itemId: 'bowl-lk-mini-azul',
                    tag: 'path',
                    attrs: { d: 'M 130 446 L 215 422 L 302 442 L 292 558 L 224 578 L 146 554 Z' },
                    labelPos: { x: 26, y: 42 }
                },
                // 7. Taza Lineada Rosa al fondo
                {
                    itemId: 'taza-lineada-rosa',
                    tag: 'path',
                    attrs: { d: 'M 320 214 L 366 208 L 412 218 L 408 314 L 364 322 L 326 310 Z' },
                    labelPos: { x: 45, y: 20 }
                },
                // 8. Bowlcito a Rayas Cálidas (pila centro) y Bowlcito a Rayas Rosa (abajo centro)
                {
                    itemId: 'bowlcito-rayas-calidas',
                    tag: 'path',
                    attrs: { d: 'M 384 606 L 472 584 L 546 608 L 534 712 L 464 728 L 396 704 Z' },
                    labelPos: { x: 56, y: 58 }
                },
                {
                    itemId: 'bowlcito-rayas-rosa',
                    tag: 'ellipse',
                    attrs: { cx: 434, cy: 820, rx: 100, ry: 96 },
                    labelPos: { x: 53, y: 74 }
                },
                // 9. Jarras Grandes Coral al fondo sobre la mesa
                {
                    itemId: 'jarra-grande-coral',
                    tag: 'path',
                    attrs: { d: 'M 458 136 L 504 116 L 556 120 L 596 144 L 578 200 L 556 288 L 464 290 L 470 174 Z' },
                    labelPos: { x: 64, y: 18 }
                },
                {
                    itemId: 'jarra-grande-coral',
                    tag: 'path',
                    attrs: { d: 'M 598 2 L 644 2 L 690 8 L 682 160 L 604 162 Z' }
                }
            ]
        },
        {
            img: 'images/festive/mesa-5-coral.webp?v=20261125',
            title: 'Sol & Coral',
            sub: 'Aires de Verano',
            viewBox: '0 0 668 1024',
            aspectRatio: '668 / 1024',
            items: [
                'plato-principal-coral',
                'plato-postre-coral',
                'ensaladera-coral-bicolor',
                'frutero-coral-bicolor',
                'frutero-coral-multicolor',
                'vaso-coral',
                'plato-de-sitio',
                'jarrita-coral-floreada'
            ],
            // Incluye los platos apilados en los individuales, la pila central, los 3 vasos coral y ambos fruteros
            contours: [
                // Individual derecho: Plato Principal Coral abajo + Plato Postre Coral encima
                {
                    itemId: 'plato-principal-coral',
                    tag: 'ellipse',
                    attrs: { cx: 540, cy: 426, rx: 128, ry: 66, transform: 'rotate(7 540 426)' },
                    labelPos: { x: 78, y: 50 }
                },
                {
                    itemId: 'plato-postre-coral',
                    tag: 'ellipse',
                    attrs: { cx: 545, cy: 418, rx: 104, ry: 52, transform: 'rotate(7 545 418)' },
                    labelPos: { x: 78, y: 34 }
                },
                // Pila central y plato del fondo de Plato Postre Coral
                {
                    itemId: 'plato-postre-coral',
                    tag: 'ellipse',
                    attrs: { cx: 298, cy: 326, rx: 86, ry: 48, transform: 'rotate(2 298 326)' }
                },
                {
                    itemId: 'plato-postre-coral',
                    tag: 'ellipse',
                    attrs: { cx: 548, cy: 248, rx: 88, ry: 32, transform: 'rotate(4 548 248)' }
                },
                // Ensaladera Coral Bicolor (arriba a la izquierda)
                {
                    itemId: 'ensaladera-coral-bicolor',
                    tag: 'path',
                    attrs: { d: 'M 0 266 C 48 260, 92 268, 102 285 L 100 348 C 75 388, 32 400, 0 402 Z' },
                    labelPos: { x: 14, y: 26 }
                },
                // Frutero Coral Bicolor (abajo a la izquierda)
                {
                    itemId: 'frutero-coral-bicolor',
                    tag: 'path',
                    attrs: { d: 'M 0 534 C 75 530, 146 568, 150 628 L 156 674 C 132 736, 76 774, 0 792 Z' },
                    labelPos: { x: 18, y: 58 }
                },
                // Frutero Coral Multicolor con base (arriba a la izquierda)
                {
                    itemId: 'frutero-coral-multicolor',
                    tag: 'path',
                    attrs: { d: 'M 64 96 L 148 88 L 234 96 L 230 138 L 180 144 L 194 200 L 136 202 L 144 144 L 70 136 Z' },
                    labelPos: { x: 22, y: 8 }
                },
                // Los 3 Vasos Coral en la mesa
                {
                    itemId: 'vaso-coral',
                    tag: 'path',
                    attrs: { d: 'M 188 448 A 57 26 0 1 1 302 456 L 281 558 C 266 574, 224 574, 209 556 Z' },
                    labelPos: { x: 37, y: 41 }
                },
                {
                    itemId: 'vaso-coral',
                    tag: 'path',
                    attrs: { d: 'M 380 282 C 405 268, 448 270, 462 284 L 446 380 C 428 390, 405 388, 396 384 Z' }
                },
                {
                    itemId: 'vaso-coral',
                    tag: 'path',
                    attrs: { d: 'M 424 158 C 446 148, 474 150, 482 162 L 470 232 C 458 238, 448 236, 442 235 Z' }
                },
                // Plato de Sitio (Sol terracota en primer plano y pila al fondo)
                {
                    itemId: 'plato-de-sitio',
                    tag: 'ellipse',
                    attrs: { cx: 442, cy: 798, rx: 232, ry: 200, transform: 'rotate(-8 442 798)' },
                    labelPos: { x: 64, y: 78 }
                },
                {
                    itemId: 'plato-de-sitio',
                    tag: 'ellipse',
                    attrs: { cx: 306, cy: 228, rx: 92, ry: 38, transform: 'rotate(-2 306 228)' }
                },
                // Jarrita Coral floreada con las flores blancas
                {
                    itemId: 'jarrita-coral-floreada',
                    tag: 'path',
                    attrs: { d: 'M 98 298 L 152 294 L 204 298 L 204 420 L 162 440 L 112 434 L 102 402 Z' },
                    labelPos: { x: 24, y: 36 }
                }
            ]
        },
    ];

    const setupLookbookCarousel = () => {
        const track = document.getElementById('festive-track-1');
        const viewport = document.getElementById('festive-viewport-1');
        const dotsContainer = document.getElementById('festive-dots-1');
        const counterEl = document.getElementById('festive-counter-1');
        if (!track || !viewport) return;

        track.classList.add('lookbook-track');
        track.innerHTML = '';
        if (dotsContainer) dotsContainer.innerHTML = '';

        const lightbox = document.getElementById('lookbook-lightbox');
        const lbCanvas = document.getElementById('lookbook-lightbox-canvas');
        const lbImg = document.getElementById('lookbook-lightbox-img');
        const lbSvg = document.getElementById('lookbook-lightbox-svg');
        const lbFloatingTag = document.getElementById('lookbook-lightbox-floating-tag');
        const lbCaption = document.getElementById('lookbook-lightbox-caption');
        const lbSub = document.getElementById('lookbook-lightbox-sub');
        const lbMasterAction = document.getElementById('lookbook-lightbox-master-action');
        const lbPiecesLabel = document.getElementById('lookbook-lightbox-pieces-label');
        const lbPiecesTrack = document.getElementById('lookbook-lightbox-pieces');
        const lbClose = document.getElementById('lookbook-lightbox-close');
        const lbPrev = document.getElementById('lookbook-lightbox-prev');
        const lbNext = document.getElementById('lookbook-lightbox-next');
        let lbIdx = 0;
        let selectedItemId = null;
        let hoveredItemId = null;

        const findLookbookItemById = (id) => {
            return (
                CATALOG_ITEMS.find(item => item.id === id) ||
                (typeof FESTIVE_CAROUSEL_ITEMS !== 'undefined' ? FESTIVE_CAROUSEL_ITEMS.find(item => item.id === id) : null) ||
                null
            );
        };

        const getMesaCatalogItems = (mesa) => {
            if (!mesa || !Array.isArray(mesa.items)) return [];
            return mesa.items
                .map(id => findLookbookItemById(id))
                .filter(Boolean);
        };

        const createSvgGeoElement = (contour, extraClass = '') => {
            const NS = 'http://www.w3.org/2000/svg';
            const el = document.createElementNS(NS, contour.tag || 'ellipse');
            if (contour.attrs) {
                Object.entries(contour.attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
            }
            if (extraClass) el.setAttribute('class', extraClass);
            return el;
        };

        // Sincroniza el estado visual (Spotlight oscurecido + trazo blanco + resaltado en la lista)
        const syncInteractiveHighlight = (scrollToCard = false) => {
            const activeId = hoveredItemId || selectedItemId;
            const m = LOOKBOOK_MESAS[lbIdx];

            if (lbSvg) {
                lbSvg.classList.toggle('has-focus', Boolean(activeId));
                lbSvg.querySelectorAll('.lb-contour-group').forEach(g => {
                    const id = g.getAttribute('data-item-id');
                    g.classList.toggle('is-hovered', id === hoveredItemId);
                    g.classList.toggle('is-selected', id === selectedItemId);
                    g.classList.toggle('is-active', id === activeId);
                });
                lbSvg.querySelectorAll('.lb-mask-cutout').forEach(cut => {
                    const id = cut.getAttribute('data-item-id');
                    cut.classList.toggle('is-active', id === activeId);
                });
            }

            if (lbFloatingTag && m) {
                const contour = (m.contours || []).find(c => c.itemId === activeId);
                const item = findLookbookItemById(activeId);
                if (contour && item && contour.labelPos) {
                    const weightGrams = Math.round((item.weight || 0) * 1000);
                    const tagDetail = item.pricingType === 'fixed'
                        ? (item.priceFormatted || 'Pieza única')
                        : `${weightGrams}g`;
                    lbFloatingTag.innerHTML = `<span class="lb-float-star">✦</span> <span>${item.shortName || item.name}</span> <small>${tagDetail}</small>`;
                    lbFloatingTag.style.left = `${contour.labelPos.x}%`;
                    lbFloatingTag.style.top = `${contour.labelPos.y}%`;
                    lbFloatingTag.classList.add('is-visible');
                } else {
                    lbFloatingTag.classList.remove('is-visible');
                }
            }

            if (lbPiecesTrack) {
                lbPiecesTrack.querySelectorAll('.lookbook-piece-card').forEach(card => {
                    const id = card.getAttribute('data-item-id');
                    const isFocused = id === activeId;
                    const isLocked = id === selectedItemId;
                    card.classList.toggle('is-highlighted', isFocused);
                    card.classList.toggle('is-selected-piece', isLocked);
                    if (scrollToCard && isLocked) {
                        card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                    }
                });
            }
        };

        // Renderiza las siluetas SVG sobre la foto de la mesa con máscara de oscurecimiento Spotlight
        const renderTableContours = () => {
            const m = LOOKBOOK_MESAS[lbIdx];
            if (!lbSvg || !m) return;

            const vb = m.viewBox || '0 0 1000 1000';
            const [, , vbW, vbH] = vb.split(' ').map(Number);
            lbSvg.setAttribute('viewBox', vb);
            if (lbCanvas && m.aspectRatio) {
                lbCanvas.style.aspectRatio = m.aspectRatio;
            }

            const NS = 'http://www.w3.org/2000/svg';
            lbSvg.innerHTML = '';

            const defs = document.createElementNS(NS, 'defs');
            const mask = document.createElementNS(NS, 'mask');
            const maskId = `lb-spotlight-mask-${lbIdx}`;
            mask.setAttribute('id', maskId);

            // Base blanca de la máscara = oscurece el resto de la mesa cuando hay foco
            const maskBg = document.createElementNS(NS, 'rect');
            maskBg.setAttribute('x', '0');
            maskBg.setAttribute('y', '0');
            maskBg.setAttribute('width', String(vbW || 1000));
            maskBg.setAttribute('height', String(vbH || 1000));
            maskBg.setAttribute('fill', 'white');
            mask.appendChild(maskBg);

            // Agujeros negros de la máscara = dejan iluminada al 100% la pieza activa
            (m.contours || []).forEach(contour => {
                const cutout = createSvgGeoElement(contour, 'lb-mask-cutout');
                cutout.setAttribute('data-item-id', contour.itemId);
                cutout.setAttribute('fill', 'black');
                mask.appendChild(cutout);
            });

            defs.appendChild(mask);
            lbSvg.appendChild(defs);

            // Capa de oscurecimiento suave (Spotlight) sobre el resto de la mesa
            const dimRect = document.createElementNS(NS, 'rect');
            dimRect.setAttribute('x', '0');
            dimRect.setAttribute('y', '0');
            dimRect.setAttribute('width', String(vbW || 1000));
            dimRect.setAttribute('height', String(vbH || 1000));
            dimRect.setAttribute('class', 'lb-spotlight-dim');
            dimRect.setAttribute('mask', `url(#${maskId})`);
            dimRect.addEventListener('click', (e) => {
                e.stopPropagation();
                selectedItemId = null;
                hoveredItemId = null;
                syncInteractiveHighlight(false);
            });
            lbSvg.appendChild(dimRect);

            // Siluetas interactivas (ordenadas de abajo hacia arriba para platos apilados)
            (m.contours || []).forEach((contour, cIdx) => {
                const item = findLookbookItemById(contour.itemId);
                const g = document.createElementNS(NS, 'g');
                g.setAttribute('class', 'lb-contour-group is-intro');
                g.setAttribute('data-item-id', contour.itemId);
                g.style.setProperty('--intro-delay', `${cIdx * 90}ms`);

                // Halo cálido exterior (Mostaza Claro #F4D381)
                const glowShape = createSvgGeoElement(contour, 'lb-contour-glow');
                glowShape.setAttribute('pathLength', '100');

                // Línea blanca nítida que bordea el artículo (#FAF8F5)
                const strokeShape = createSvgGeoElement(contour, 'lb-contour-stroke');
                strokeShape.setAttribute('pathLength', '100');

                // Área de detección (hit target) que permite distinguir plato de postre vs ala del plato principal debajo
                const hitShape = createSvgGeoElement(contour, 'lb-contour-hit');
                if (item) {
                    hitShape.setAttribute('aria-label', item.name);
                }

                g.addEventListener('mouseenter', () => {
                    hoveredItemId = contour.itemId;
                    syncInteractiveHighlight(false);
                });

                g.addEventListener('mouseleave', () => {
                    if (hoveredItemId === contour.itemId) {
                        hoveredItemId = null;
                        syncInteractiveHighlight(false);
                    }
                });

                g.addEventListener('click', (e) => {
                    e.stopPropagation();
                    selectedItemId = (selectedItemId === contour.itemId) ? null : contour.itemId;
                    syncInteractiveHighlight(true);
                });

                g.appendChild(glowShape);
                g.appendChild(strokeShape);
                g.appendChild(hitShape);
                lbSvg.appendChild(g);
            });

            // Quitar clase de destello de bienvenida tras 1.2s
            setTimeout(() => {
                if (lbSvg) {
                    lbSvg.querySelectorAll('.lb-contour-group.is-intro').forEach(el => el.classList.remove('is-intro'));
                }
            }, 1300);
        };

        const adjustSingleItemInBasket = (catalogItem, delta, sourceEl = null) => {
            if (!catalogItem || !delta) return;
            const isFixed = catalogItem.pricingType === 'fixed';
            const rate = isFixed ? 0 : getRateForCategory(catalogItem.category);
            const unitPrice = isFixed ? (catalogItem.price || 35) : ((catalogItem.weight || 0.5) * rate);
            const existingIdx = basket.findIndex(b => b.id === catalogItem.id);

            if (existingIdx > -1) {
                basket[existingIdx].qty = (basket[existingIdx].qty || 1) + delta;
                if (basket[existingIdx].qty <= 0) {
                    basket.splice(existingIdx, 1);
                } else {
                    basket[existingIdx].rate = rate;
                    basket[existingIdx].price = unitPrice;
                }
            } else if (delta > 0) {
                basket.push({
                    id: catalogItem.id,
                    name: catalogItem.name,
                    shortName: catalogItem.shortName || catalogItem.name,
                    category: catalogItem.category,
                    weight: catalogItem.weight,
                    weightFormatted: catalogItem.weightFormatted || (catalogItem.weight >= 1 ? `${catalogItem.weight.toFixed(2)} kg` : `${Math.round(catalogItem.weight * 1000)}g`),
                    rate: rate,
                    price: unitPrice,
                    priceFormatted: catalogItem.priceFormatted || `$${unitPrice.toFixed(2)}`,
                    pricingType: catalogItem.pricingType || 'weight',
                    img: catalogItem.img,
                    qty: delta
                });
            }

            if (delta > 0) {
                triggerScaleAnimation();
                if (sourceEl) createHeartParticle(sourceEl);
            }
            saveBasket();
            updateWishlistUI();
            if (typeof updateScale === 'function') updateScale();
            if (typeof renderAlacenaShelves === 'function') renderAlacenaShelves();
            renderLookbookTray();
        };

        const adjustWholeMesaInBasket = (mesa, delta, sourceEl = null) => {
            const mesaItems = getMesaCatalogItems(mesa);
            if (!mesaItems.length || !delta) return;

            mesaItems.forEach((catalogItem) => {
                const isFixed = catalogItem.pricingType === 'fixed';
                const rate = isFixed ? 0 : getRateForCategory(catalogItem.category);
                const unitPrice = isFixed ? (catalogItem.price || 35) : ((catalogItem.weight || 0.5) * rate);
                const existingIdx = basket.findIndex(b => b.id === catalogItem.id);

                if (existingIdx > -1) {
                    basket[existingIdx].qty = (basket[existingIdx].qty || 1) + delta;
                    if (basket[existingIdx].qty <= 0) {
                        basket.splice(existingIdx, 1);
                    } else {
                        basket[existingIdx].rate = rate;
                        basket[existingIdx].price = unitPrice;
                    }
                } else if (delta > 0) {
                    basket.push({
                        id: catalogItem.id,
                        name: catalogItem.name,
                        shortName: catalogItem.shortName || catalogItem.name,
                        category: catalogItem.category,
                        weight: catalogItem.weight,
                        weightFormatted: catalogItem.weightFormatted || (catalogItem.weight >= 1 ? `${catalogItem.weight.toFixed(2)} kg` : `${Math.round(catalogItem.weight * 1000)}g`),
                        rate: rate,
                        price: unitPrice,
                        priceFormatted: catalogItem.priceFormatted || `$${unitPrice.toFixed(2)}`,
                        pricingType: catalogItem.pricingType || 'weight',
                        img: catalogItem.img,
                        qty: delta
                    });
                }
            });

            if (delta > 0) {
                triggerScaleAnimation();
                if (sourceEl) createHeartParticle(sourceEl);
            }
            saveBasket();
            updateWishlistUI();
            if (typeof updateScale === 'function') updateScale();
            if (typeof renderAlacenaShelves === 'function') renderAlacenaShelves();
            renderLookbookTray();
        };

        const renderLookbookTray = () => {
            const m = LOOKBOOK_MESAS[lbIdx];
            if (!m) return;
            const mesaItems = getMesaCatalogItems(m);

            // Cantidad de juegos completos de esta mesa actualmente en la balanza
            const fullSetsCount = mesaItems.length > 0
                ? Math.min(...mesaItems.map(ci => {
                    const found = basket.find(b => b.id === ci.id);
                    return found ? (found.qty || 0) : 0;
                }))
                : 0;

            const totalMesaWeight = mesaItems.reduce((acc, ci) => acc + (ci.weight || 0), 0);

            if (lbPiecesLabel) {
                lbPiecesLabel.innerHTML = `Piezas que arman esta mesa <span class="lookbook-pieces-meta">(${mesaItems.length} ${mesaItems.length === 1 ? 'pieza' : 'piezas'} · ${totalMesaWeight.toFixed(2)} kg el juego)</span>`;
            }

            if (lbMasterAction) {
                if (fullSetsCount <= 0) {
                    lbMasterAction.innerHTML = `
                        <button type="button" class="lookbook-master-btn" id="lookbook-master-add-btn" aria-label="Pesar toda esta mesa en mi balanza">
                            <span class="lookbook-master-btn__main">
                                ${CARD_BASCULA_SVG}
                                <span>Pesar toda esta mesa</span>
                            </span>
                            <span class="lookbook-master-btn__meta">${mesaItems.length} ${mesaItems.length === 1 ? 'pieza' : 'piezas'} · ${totalMesaWeight.toFixed(2)} kg</span>
                        </button>
                    `;
                    const masterAddBtn = document.getElementById('lookbook-master-add-btn');
                    if (masterAddBtn) {
                        masterAddBtn.addEventListener('click', (e) => {
                            e.stopPropagation();
                            adjustWholeMesaInBasket(m, 1, masterAddBtn);
                        });
                    }
                } else {
                    const activeMesaPieces = mesaItems.length * fullSetsCount;
                    const activeMesaWeight = totalMesaWeight * fullSetsCount;

                    lbMasterAction.innerHTML = `
                        <div class="lookbook-master-panel" role="group" aria-label="Resumen de mesa en balanza">
                            <div class="lookbook-master-panel__top">
                                <div class="lookbook-master-panel__stats">
                                    <span class="lookbook-master-panel__eyebrow">✓ Mesa cargada en tu balanza</span>
                                    <div class="lookbook-master-panel__metrics">
                                        <span class="lookbook-master-metric">
                                            <strong>${activeMesaPieces}</strong> ${activeMesaPieces === 1 ? 'pieza' : 'piezas'}
                                        </span>
                                        <span class="lookbook-master-metric-sep" aria-hidden="true">·</span>
                                        <span class="lookbook-master-metric lookbook-master-metric--weight">
                                            <strong>${activeMesaWeight.toFixed(2)} kg</strong>
                                        </span>
                                    </div>
                                </div>
                                <div class="lookbook-master-counter__controls" aria-label="Cantidad de juegos de esta mesa">
                                    <button type="button" class="lookbook-master-qty-btn" id="lookbook-master-dec" aria-label="Restar 1 juego de esta mesa">−</button>
                                    <span class="lookbook-master-qty-val" title="Juegos de mesa">${fullSetsCount} ${fullSetsCount === 1 ? 'mesa' : 'mesas'}</span>
                                    <button type="button" class="lookbook-master-qty-btn" id="lookbook-master-inc" aria-label="Sumar 1 juego más de esta mesa">+</button>
                                </div>
                            </div>
                            <a href="catalogo.html" class="lookbook-master-panel__cta">
                                ${CARD_BASCULA_SVG}
                                <span>Ver selección y simular en nuestra <strong>Báscula Web</strong></span>
                                <span class="lookbook-master-panel__arrow" aria-hidden="true">→</span>
                            </a>
                        </div>
                    `;
                    const decBtn = document.getElementById('lookbook-master-dec');
                    const incBtn = document.getElementById('lookbook-master-inc');
                    if (decBtn) {
                        decBtn.addEventListener('click', (e) => {
                            e.stopPropagation();
                            adjustWholeMesaInBasket(m, -1, decBtn);
                        });
                    }
                    if (incBtn) {
                        incBtn.addEventListener('click', (e) => {
                            e.stopPropagation();
                            adjustWholeMesaInBasket(m, 1, incBtn);
                        });
                    }
                }
            }

            if (lbPiecesTrack) {
                lbPiecesTrack.innerHTML = '';
                mesaItems.forEach((item) => {
                    const inBasket = basket.find(b => b.id === item.id);
                    const qty = inBasket ? (inBasket.qty || 0) : 0;
                    const isFixed = item.pricingType === 'fixed';
                    const rate = isFixed ? 0 : getRateForCategory(item.category);
                    const weightGrams = Math.round((item.weight || 0) * 1000);
                    const metaText = isFixed
                        ? (item.priceFormatted ? `Pieza única · ${item.priceFormatted}` : 'Pieza única · Para regalar')
                        : `${weightGrams}g · $${rate.toFixed(2)}/kg`;

                    const pieceCard = document.createElement('div');
                    pieceCard.className = `lookbook-piece-card${qty > 0 ? ' is-in-scale' : ''}`;
                    pieceCard.setAttribute('data-item-id', item.id);
                    pieceCard.innerHTML = `
                        <span class="lookbook-piece-card__selected-pill" aria-hidden="true">✦ En la mesa</span>
                        <div class="lookbook-piece-card__figure">
                            ${qty > 0 ? `<span class="lookbook-piece-card__badge" aria-label="${qty} en balanza">×${qty}</span>` : ''}
                            <img src="${item.img}" alt="${item.name}" class="lookbook-piece-card__img" loading="lazy" decoding="async" width="160" height="160">
                            <span class="lookbook-piece-card__shadow" aria-hidden="true"></span>
                        </div>
                        <div class="lookbook-piece-card__info">
                            <span class="lookbook-piece-card__name" title="${item.name}">${item.shortName || item.name}</span>
                            <span class="lookbook-piece-card__meta">${metaText}</span>
                        </div>
                        <div class="lookbook-piece-card__actions">
                            ${qty <= 0 ? `
                                <button type="button" class="lookbook-piece-add-btn" data-piece-action="inc" aria-label="Pesar ${item.name}">
                                    + Pesar
                                </button>
                            ` : `
                                <div class="lookbook-piece-qty-group">
                                    <button type="button" class="lookbook-piece-qty-btn" data-piece-action="dec" aria-label="Quitar 1 ${item.name}">−</button>
                                    <span class="lookbook-piece-qty-val">${qty}</span>
                                    <button type="button" class="lookbook-piece-qty-btn" data-piece-action="inc" aria-label="Sumar 1 ${item.name}">+</button>
                                </div>
                            `}
                        </div>
                    `;

                    // Conexión Bidireccional: pasar el mouse o hacer clic en la lista ilumina la pieza en la foto
                    pieceCard.addEventListener('mouseenter', () => {
                        hoveredItemId = item.id;
                        syncInteractiveHighlight(false);
                    });

                    pieceCard.addEventListener('mouseleave', () => {
                        if (hoveredItemId === item.id) {
                            hoveredItemId = null;
                            syncInteractiveHighlight(false);
                        }
                    });

                    pieceCard.addEventListener('click', (e) => {
                        if (e.target.closest('[data-piece-action]')) return;
                        selectedItemId = (selectedItemId === item.id) ? null : item.id;
                        syncInteractiveHighlight(false);
                    });

                    pieceCard.querySelectorAll('[data-piece-action]').forEach(btn => {
                        btn.addEventListener('click', (e) => {
                            e.stopPropagation();
                            const act = btn.getAttribute('data-piece-action');
                            adjustSingleItemInBasket(item, act === 'inc' ? 1 : -1, btn);
                        });
                    });

                    lbPiecesTrack.appendChild(pieceCard);
                });
            }

            syncInteractiveHighlight(false);
        };

        window._refreshLookbookTray = () => {
            if (lightbox && lightbox.classList.contains('is-open')) {
                renderLookbookTray();
            }
        };

        const openLightbox = (idx) => {
            if (!lightbox || !lbImg) return;
            lbIdx = (idx + LOOKBOOK_MESAS.length) % LOOKBOOK_MESAS.length;
            selectedItemId = null;
            hoveredItemId = null;
            const m = LOOKBOOK_MESAS[lbIdx];
            lbImg.src = m.img;
            lbImg.alt = `${m.title} — ${m.sub}`;
            if (lbCaption) lbCaption.textContent = m.title;
            if (lbSub) lbSub.textContent = m.sub;
            renderTableContours();
            renderLookbookTray();
            lightbox.classList.add('is-open');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        };

        const closeLightbox = () => {
            if (!lightbox) return;
            lightbox.classList.remove('is-open');
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        };

        if (lbClose && !lbClose.dataset.bound) {
            lbClose.dataset.bound = '1';
            lbClose.addEventListener('click', closeLightbox);
            if (lbPrev) lbPrev.addEventListener('click', () => openLightbox(lbIdx - 1));
            if (lbNext) lbNext.addEventListener('click', () => openLightbox(lbIdx + 1));
            if (lightbox) {
                lightbox.addEventListener('click', (e) => {
                    if (e.target === lightbox || e.target.classList.contains('lookbook-lightbox__stage')) {
                        closeLightbox();
                    }
                });
            }
            document.addEventListener('keydown', (e) => {
                if (!lightbox || !lightbox.classList.contains('is-open')) return;
                if (e.key === 'Escape') closeLightbox();
                if (e.key === 'ArrowLeft') openLightbox(lbIdx - 1);
                if (e.key === 'ArrowRight') openLightbox(lbIdx + 1);
            });
        }

        LOOKBOOK_MESAS.forEach((mesa, idx) => {
            const card = document.createElement('article');
            card.className = 'lookbook-mesa-card';
            card.setAttribute('tabindex', '0');
            card.setAttribute('role', 'button');
            card.setAttribute('aria-label', `Ver mesa ${mesa.title}`);
            card.innerHTML = `
                <div class="lookbook-mesa-media">
                    <img src="${mesa.img}" alt="${mesa.title} — BasKula" class="lookbook-mesa-img" loading="lazy" decoding="async" draggable="false" width="800" height="820">
                    <span class="lookbook-mesa-zoom" aria-hidden="true">✦ Ver mesa</span>
                </div>
                <div class="lookbook-mesa-caption">
                    <span class="lookbook-mesa-title">${mesa.title}</span>
                    <span class="lookbook-mesa-sub">${mesa.sub}</span>
                </div>
            `;
            card.addEventListener('click', () => openLightbox(idx));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(idx);
                }
            });
            track.appendChild(card);

            if (dotsContainer) {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = `bw-dot${idx === 0 ? ' active' : ''}`;
                dot.setAttribute('aria-label', `Ver ${mesa.title}`);
                dot.addEventListener('click', () => {
                    const cardEl = track.children[idx];
                    if (cardEl) {
                        viewport.scrollTo({ left: cardEl.offsetLeft - 12, behavior: 'smooth' });
                    }
                });
                dotsContainer.appendChild(dot);
            }
        });

        const syncScrollIndicators = () => {
            const cards = track.querySelectorAll('.lookbook-mesa-card');
            if (!cards.length) return;
            const step = cards[0].getBoundingClientRect().width + 12;
            const idx = Math.max(0, Math.min(LOOKBOOK_MESAS.length - 1, Math.round(viewport.scrollLeft / step)));
            if (counterEl) counterEl.textContent = `${idx + 1} / ${LOOKBOOK_MESAS.length}`;
            if (dotsContainer) {
                dotsContainer.querySelectorAll('.bw-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
            }
        };

        viewport.addEventListener('scroll', syncScrollIndicators, { passive: true });
        syncScrollIndicators();
    };
    setupLookbookCarousel();

    // Bloque 1 (Superior): Para regalar — Carrusel Polaroid Apilado de a 1
    const items2 = FESTIVE_CAROUSEL_ITEMS.slice(4);
    if (document.getElementById('festive-track-2')) {
        setupPolaroidCoverflowCarousel('festive-track-2', 'festive-viewport-2', 'festive-prev-btn-2', 'festive-next-btn-2', 'festive-dots-2', items2);
    }

    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
};

const initProductosKiloCarousel = () => {
    const track = document.getElementById('productos-kilo-track');
    const viewport = document.getElementById('productos-kilo-viewport');
    const prevBtn = document.getElementById('productos-kilo-prev-btn');
    const nextBtn = document.getElementById('productos-kilo-next-btn');
    const dotsContainer = document.getElementById('productos-kilo-dots');

    if (!track || !viewport) return;

    track.innerHTML = '';
    if (dotsContainer) dotsContainer.innerHTML = '';

    let wasDragging = false;

    PRODUCTS_CAROUSEL_ITEMS.forEach((item, idx) => {
        const card = document.createElement('article');
        card.className = 'bw-product-card';
        card.setAttribute('data-id', item.id);
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', `Saber más sobre ${item.name}`);

        card.innerHTML = `
            <div class="bw-product-card__figure">
                <div class="bw-product-card__media">
                    ${createCardWeighButton(item)}
                    <img src="${item.img}" alt="${item.name} — Cerámica portuguesa por kilo en BasKula Punta Piedras" class="bw-product-card__image" loading="lazy" decoding="async" draggable="false" width="320" height="320">
                    <span class="gallery-view-hint"><i data-lucide="eye"></i> Saber más</span>
                </div>
            </div>
            <div class="bw-product-card__info">
                <a href="producto.html?id=${item.id}" class="bw-product-title" title="Ver ficha completa de ${item.name}">${item.name}</a>
                <div class="bw-product-meta-row">
                    <span class="bw-price-pill">${item.priceFormatted}</span>
                    <span class="bw-weight-tag"><i data-lucide="scale"></i> Peso : ${item.weightFormatted}</span>
                </div>
            </div>
        `;

        card.addEventListener('click', (e) => {
            if (wasDragging) {
                e.preventDefault();
                return;
            }
            if (e.target.closest('.card-heart-btn')) return;
            if (e.target.closest('a.bw-product-title')) {
                e.stopPropagation();
                return;
            }
            openAparadorModal(item);
        });

        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                if (e.target.closest('.card-heart-btn') || e.target.closest('a.bw-product-title')) return;
                e.preventDefault();
                openAparadorModal(item);
            }
        });

        track.appendChild(card);

        // Indicador dot para móviles
        if (dotsContainer) {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = `bw-dot${idx === 0 ? ' active' : ''}`;
            dot.setAttribute('aria-label', `Ver producto ${idx + 1}`);
            dot.addEventListener('click', () => {
                const cardEl = track.querySelectorAll('.bw-product-card')[idx];
                if (cardEl) {
                    viewport.scrollTo({
                        left: cardEl.offsetLeft - track.offsetLeft,
                        behavior: 'smooth'
                    });
                }
            });
            dotsContainer.appendChild(dot);
        }
    });

    const updateNavButtons = () => {
        if (!prevBtn || !nextBtn) return;
        const maxScroll = viewport.scrollWidth - viewport.clientWidth - 4;

        if (viewport.scrollWidth <= viewport.clientWidth + 4) {
            prevBtn.style.display = 'none';
            nextBtn.style.display = 'none';
        } else {
            prevBtn.style.display = '';
            nextBtn.style.display = '';
            prevBtn.disabled = viewport.scrollLeft <= 4;
            nextBtn.disabled = viewport.scrollLeft >= maxScroll;
        }

        if (dotsContainer) {
            const dots = dotsContainer.querySelectorAll('.bw-dot');
            const cards = track.querySelectorAll('.bw-product-card');
            const scrollMiddle = viewport.scrollLeft + (viewport.clientWidth / 2);
            cards.forEach((card, i) => {
                const cLeft = card.offsetLeft - track.offsetLeft;
                const cRight = cLeft + card.offsetWidth;
                if (scrollMiddle >= cLeft && scrollMiddle < cRight) {
                    dots.forEach(d => d.classList.remove('active'));
                    if (dots[i]) dots[i].classList.add('active');
                }
            });
        }
    };

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            const scrollDistance = viewport.clientWidth * 0.75;
            viewport.scrollBy({ left: -scrollDistance, behavior: 'smooth' });
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const scrollDistance = viewport.clientWidth * 0.75;
            viewport.scrollBy({ left: scrollDistance, behavior: 'smooth' });
        });
    }

    viewport.addEventListener('scroll', updateNavButtons, { passive: true });
    window.addEventListener('resize', updateNavButtons, { passive: true });

    let isDown = false;
    let startX = 0;
    let initialScrollLeft = 0;

    viewport.addEventListener('mousedown', (e) => {
        isDown = true;
        wasDragging = false;
        startX = e.pageX - viewport.offsetLeft;
        initialScrollLeft = viewport.scrollLeft;
    });

    viewport.addEventListener('mouseleave', () => {
        isDown = false;
    });

    viewport.addEventListener('mouseup', () => {
        isDown = false;
        setTimeout(() => { wasDragging = false; }, 80);
    });

    viewport.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        const x = e.pageX - viewport.offsetLeft;
        const walk = (x - startX) * 1.35;
        if (Math.abs(walk) > 4) {
            wasDragging = true;
            viewport.scrollLeft = initialScrollLeft - walk;
        }
    });

    setTimeout(updateNavButtons, 100);

    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
};

// ==========================================================================
// NUEVA TEMPORADA (TENDENCIAS) MODAL EDITORIAL
// ==========================================================================
const TREND_ITEMS = [
    {
        id: 'trend-perlas',
        name: 'Colección Perlas',
        shortName: 'Perlas',
        pricingType: 'weight',
        weight: 1.40,
        weightFormatted: '1.40 kg',
        hidePrice: true,
        img: 'images/trend1.webp?v=20261025',
        dimensions: 'Variedad de piezas y medidas',
        finish: 'Esmalte vidriado rubí con relieve perolado en guarda',
        story: 'Inspirada en el relieve de pequeñas perlas cerámicas dispuestas con delicadeza sobre el borde festoneado. Una colección contemporánea de gres portugués en tono rubí intenso que combina textura sutil, elegancia y calidez sobre la mesa.'
    },
    {
        id: 'trend-rayas',
        name: 'Colección Rayas',
        shortName: 'Rayas',
        pricingType: 'weight',
        weight: 1.42,
        weightFormatted: '1.42 kg',
        hidePrice: true,
        img: 'images/trend2.webp?v=20261025',
        dimensions: 'Variedad de piezas y formatos',
        finish: 'Gres esmaltado artesanal · Franjas azul cobalto',
        story: 'Líneas y franjas horizontales en azul mediterráneo sobre base blanca pura. El ritmo lineal y la frescura marinera del diseño portugués directo a tu mesa.'
    },
    {
        id: 'trend-handmade',
        name: 'Colección Handmade',
        shortName: 'Handmade',
        pricingType: 'weight',
        weight: 1.34,
        weightFormatted: '1.34 kg',
        hidePrice: true,
        img: 'images/trend3.webp?v=20261025',
        dimensions: 'Formatos artesanales modelados',
        finish: 'Pintado a mano con motivos ornitológicos y botánicos',
        story: 'Piezas ilustradas a mano que celebran la alfarería tradicional portuguesa con motivos de aves y follaje en tonos olivo y azul campestre sobre cerámica natural. Cada pieza es irrepetible.'
    },
    {
        id: 'trend-vintage',
        name: 'Colección Vintage',
        shortName: 'Vintage',
        pricingType: 'weight',
        weight: 1.25,
        weightFormatted: '1.25 kg',
        hidePrice: true,
        img: 'images/trend4.webp?v=20261025',
        dimensions: 'Piezas clásicas atemporales',
        finish: 'Esmalte brillante marrón ámbar y borde perfilado',
        story: 'Rescatando los esmaltes reactivos profundos y la nobleza de las vajillas clásicas europeas de mediados de siglo. Tonos chocolate, ámbar y marfil que visten cualquier mesa con sofisticación retro.'
    }
];

const initTrendsModal = () => {
    const trendCards = document.querySelectorAll('.trend-card[data-trend-id]');
    if (!trendCards.length) return;

    trendCards.forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.trend-view-btn')) return;
            window.open('https://www.instagram.com/baskula.uy/', '_blank', 'noopener,noreferrer');
        });

        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                if (e.target.closest('.trend-view-btn')) return;
                e.preventDefault();
                window.open('https://www.instagram.com/baskula.uy/', '_blank', 'noopener,noreferrer');
            }
        });
    });
};

const initCasaCarousel = () => {
    const carousel = document.getElementById('casaCarousel');
    const prevBtn = document.getElementById('casa-prev-btn');
    const nextBtn = document.getElementById('casa-next-btn');
    const dotsContainer = document.getElementById('casa-dots');

    if (!carousel) return;

    const cards = carousel.querySelectorAll('.casa-carousel-card, .bento-card');
    if (!cards.length) return;

    if (dotsContainer) {
        dotsContainer.innerHTML = '';
        cards.forEach((card, idx) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = `bw-dot${idx === 0 ? ' active' : ''}`;
            dot.setAttribute('aria-label', `Ver tarjeta ${idx + 1}`);
            dot.addEventListener('click', () => {
                carousel.scrollTo({
                    left: card.offsetLeft - carousel.offsetLeft,
                    behavior: 'smooth'
                });
            });
            dotsContainer.appendChild(dot);
        });
    }

    const getScrollStep = () => {
        const card = cards[0];
        return card ? card.offsetWidth + 14 : carousel.clientWidth * 0.75;
    };

    const updateCarouselUI = () => {
        const tolerance = 15;
        const maxScroll = carousel.scrollWidth - carousel.clientWidth - tolerance;
        const atStart = carousel.scrollLeft <= tolerance;
        const atEnd = carousel.scrollLeft >= maxScroll;

        if (prevBtn) {
            if (atStart) {
                prevBtn.style.display = 'none';
                prevBtn.classList.add('is-hidden');
                prevBtn.setAttribute('aria-hidden', 'true');
                prevBtn.tabIndex = -1;
            } else {
                prevBtn.style.display = 'flex';
                prevBtn.classList.remove('is-hidden');
                prevBtn.removeAttribute('aria-hidden');
                prevBtn.tabIndex = 0;
            }
        }

        if (nextBtn) {
            if (atEnd) {
                nextBtn.style.display = 'none';
                nextBtn.classList.add('is-hidden');
                nextBtn.setAttribute('aria-hidden', 'true');
                nextBtn.tabIndex = -1;
            } else {
                nextBtn.style.display = 'flex';
                nextBtn.classList.remove('is-hidden');
                nextBtn.removeAttribute('aria-hidden');
                nextBtn.tabIndex = 0;
            }
        }

        if (dotsContainer) {
            const dots = dotsContainer.querySelectorAll('.bw-dot');
            const scrollMiddle = carousel.scrollLeft + (carousel.clientWidth / 2);
            cards.forEach((card, i) => {
                const cLeft = card.offsetLeft - carousel.offsetLeft;
                const cRight = cLeft + card.offsetWidth;
                if (scrollMiddle >= cLeft && scrollMiddle < cRight) {
                    dots.forEach(d => d.classList.remove('active'));
                    if (dots[i]) dots[i].classList.add('active');
                }
            });
        }
    };

    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            carousel.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            carousel.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
        });
    }

    carousel.addEventListener('scroll', updateCarouselUI, { passive: true });
    window.addEventListener('resize', updateCarouselUI, { passive: true });

    updateCarouselUI();
    setTimeout(updateCarouselUI, 100);
    setTimeout(updateCarouselUI, 400);
};

const initHolidayParallax = () => {
    // Parallax removido: imágenes estáticas, naturales y nítidas
};

// --- Modal informativo B2B en preparación ---
const openB2BModal = () => {
    let modal = document.getElementById('b2b-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'b2b-modal';
        modal.className = 'modal-overlay b2b-modal-overlay';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'b2b-modal-title');
        modal.innerHTML = `
            <div class="modal-card b2b-modal-card">
                <button type="button" class="modal-close-btn" id="b2b-modal-close" aria-label="Cerrar ventana">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                <div class="modal-icon-wrapper b2b-modal-icon">
                    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
                    </svg>
                </div>
                <span class="section-tag" style="margin-bottom: 8px;">División Profesional</span>
                <h3 id="b2b-modal-title" style="font-family: var(--font-heading); font-size: 1.45rem; color: #181818; margin: 6px 0 12px 0;">
                    Sección en preparación
                </h3>
                <p style="font-size: 0.94rem; color: #55504A; line-height: 1.6; margin: 0 0 22px 0;">
                    Estamos preparando nuestro catálogo y condiciones exclusivas para restaurantes, hoteles y proyectos de diseño. Mientras tanto, podés consultarnos directamente por WhatsApp para presupuestos y atención personalizada.
                </p>
                <div class="b2b-modal-actions" style="display: flex; flex-direction: column; gap: 10px;">
                    <a href="https://wa.me/59893658477?text=%C2%A1Hola%20BasKula!%20%F0%9F%8C%BF%20Quisiera%20hacer%20una%20consulta%20comercial%20B2B%20(hoteles%2C%20gastronom%C3%ADa%20o%20dise%C3%B1o)."
                       target="_blank" rel="noopener noreferrer" class="btn-cta" style="justify-content: center; width: 100%; text-decoration: none;">
                        <span>Consultar por WhatsApp</span>
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                        </svg>
                    </a>
                    <button type="button" class="btn-secondary" id="b2b-modal-ok" style="justify-content: center; width: 100%;">
                        <span>Entendido</span>
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.closest('#b2b-modal-close') || e.target.closest('#b2b-modal-ok')) {
                closeB2BModal();
            }
        });
    }

    // Cerrar drawer lateral si estuviese abierto en celulares
    const drawer = document.getElementById('sidebarDrawer');
    const drawerOverlay = document.getElementById('drawerOverlay');
    if (drawer && drawer.classList.contains('open')) {
        drawer.classList.remove('open');
        if (drawerOverlay) drawerOverlay.classList.remove('open');
        document.body.classList.remove('drawer-open');
    }

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
};

const closeB2BModal = () => {
    const modal = document.getElementById('b2b-modal');
    if (modal) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    }
};

const initB2BInterception = () => {
    document.addEventListener('click', (e) => {
        const b2bLink = e.target.closest('a[href*="b2b.html"], .nav-item--b2b');
        if (b2bLink) {
            e.preventDefault();
            openB2BModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeB2BModal();
        }
    });
};

// Inicialización segura de módulos al cargar el DOM o si ya está listo
const startApp = () => {
    try { initAparador(); } catch (e) { console.error('Error en initAparador:', e); }
    try { initProductosKiloCarousel(); } catch (e) { console.error('Error en initProductosKiloCarousel:', e); }
    try { initFestiveCarousel(); } catch (e) { console.error('Error en initFestiveCarousel:', e); }
    try { initCasaCarousel(); } catch (e) { console.error('Error en initCasaCarousel:', e); }
    try { initHolidayParallax(); } catch (e) { console.error('Error en initHolidayParallax:', e); }
    try { initTrendsModal(); } catch (e) { console.error('Error en initTrendsModal:', e); }
    try { initWishlistAndBalanzaSystem(); } catch (e) { console.error('Error en initWishlistAndBalanzaSystem:', e); }
    try { initB2BInterception(); } catch (e) { console.error('Error en initB2BInterception:', e); }

    const modal = document.getElementById('aparador-modal');
    const closeBtn = document.getElementById('aparador-modal-close');
    const aparadorImgWrap = document.getElementById('aparador-modal-img-container');
    const aparadorImg = document.getElementById('aparador-modal-img');
    const aparadorTitle = document.getElementById('aparador-modal-title');

    if (aparadorImgWrap && aparadorImg) {
        aparadorImgWrap.addEventListener('click', () => {
            openLightbox(aparadorImg.src, aparadorTitle ? aparadorTitle.textContent : '');
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', closeAparadorModal);
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeAparadorModal();
        });
    }

    const festiveModal = document.getElementById('festive-viewer-modal');
    const festiveCloseBtn = document.getElementById('festive-viewer-close');

    if (festiveCloseBtn) {
        festiveCloseBtn.addEventListener('click', closeFestiveViewerModal);
    }

    if (festiveModal) {
        festiveModal.addEventListener('click', (e) => {
            if (e.target === festiveModal) closeFestiveViewerModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAparadorModal();
            closeFestiveViewerModal();
        }
    });

    if (typeof lucide !== 'undefined' && lucide.createIcons) {
        lucide.createIcons();
    }
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startApp);
} else {
    startApp();
}

// ==========================================================================
// FEATURE: BALANZA FLOTANTE DE DOS PLATILLOS + CORAZONES + DRAWER DE RESERVA
// ==========================================================================

const getProductById = (id) => {
    return (
        (typeof FESTIVE_CAROUSEL_ITEMS !== 'undefined' ? FESTIVE_CAROUSEL_ITEMS.find(p => p.id === id) : null) ||
        (typeof PRODUCTS_CAROUSEL_ITEMS !== 'undefined' ? PRODUCTS_CAROUSEL_ITEMS.find(p => p.id === id) : null) ||
        (typeof TREND_ITEMS !== 'undefined' ? TREND_ITEMS.find(p => p.id === id) : null) ||
        FIXED_PRICE_ITEMS.find(p => p.id === id) ||
        (typeof CATALOG_ITEMS !== 'undefined' ? CATALOG_ITEMS.find(p => p.id === id) : null) ||
        basket.find(p => p.id === id) ||
        null
    );
};

const triggerScaleAnimation = () => {
    const floatingScaleBtn = document.getElementById('floatingScaleBtn');
    const sympatheticScale = document.querySelector('.sympathetic-scale');
    const catalogScale = document.getElementById('floatingCatalogScale');
    const catalogLabel = document.getElementById('floatingCatalogLabel');

    if (floatingScaleBtn) {
        floatingScaleBtn.classList.remove('scale-weighing-active');
        void floatingScaleBtn.offsetWidth;
        floatingScaleBtn.classList.add('scale-weighing-active');
        setTimeout(() => floatingScaleBtn.classList.remove('scale-weighing-active'), 1400);
    }
    if (sympatheticScale) {
        sympatheticScale.classList.remove('animating');
        void sympatheticScale.offsetWidth;
        sympatheticScale.classList.add('animating');
        setTimeout(() => sympatheticScale.classList.remove('animating'), 1400);
    }
    if (catalogScale) {
        catalogScale.classList.remove('is-weighing');
        void catalogScale.offsetWidth;
        catalogScale.classList.add('is-weighing');
        clearTimeout(window._catalogScaleAnimTimer);
        window._catalogScaleAnimTimer = setTimeout(() => {
            catalogScale.classList.remove('is-weighing');
        }, 1350);

        if (catalogLabel) {
            catalogLabel.textContent = 'Has agregado un artículo, ¡simulá tu compra en nuestra báscula!';
            catalogScale.classList.add('show-toast');
            clearTimeout(window._catalogScaleToastTimer);
            window._catalogScaleToastTimer = setTimeout(() => {
                catalogScale.classList.remove('show-toast');
                catalogLabel.textContent = 'Estantería & Báscula';
            }, 3400);
        }
    }
};

const createHeartParticle = (sourceEl) => {
    if (!sourceEl) return;
    const rect = sourceEl.getBoundingClientRect();
    const particle = document.createElement('div');
    particle.className = 'floating-heart-particle';
    particle.innerHTML = CARD_BASCULA_SVG;
    const svgEl = particle.querySelector('svg');
    if (svgEl) {
        svgEl.style.width = '22px';
        svgEl.style.height = '22px';
        svgEl.style.fill = 'none';
        svgEl.style.stroke = '#C28B17';
        svgEl.style.strokeWidth = '1.8';
        svgEl.style.strokeLinecap = 'round';
        svgEl.style.strokeLinejoin = 'round';
    }
    particle.style.left = `${rect.left + rect.width / 2 - 11}px`;
    particle.style.top = `${rect.top + rect.height / 2 - 11}px`;
    particle.style.opacity = '1';
    particle.style.transform = 'scale(0.9)';
    document.body.appendChild(particle);

    const catalogBtn = document.querySelector('#floatingCatalogScale .floating-catalog-scale__btn');
    const navBtn = document.getElementById('navHeartBtn');
    const targetEl = (catalogBtn && catalogBtn.getBoundingClientRect().width > 0) ? catalogBtn : navBtn;
    const targetRect = targetEl ? targetEl.getBoundingClientRect() : null;
    const destX = targetRect && targetRect.width > 0 ? targetRect.left + targetRect.width / 2 - 11 : window.innerWidth - 60;
    const destY = targetRect && targetRect.height > 0 ? targetRect.top + targetRect.height / 2 - 11 : window.innerHeight - 60;

    requestAnimationFrame(() => {
        particle.style.left = `${destX}px`;
        particle.style.top = `${destY}px`;
        particle.style.transform = 'scale(1.15)';
        particle.style.opacity = '0';
    });

    setTimeout(() => {
        if (particle.parentNode) particle.parentNode.removeChild(particle);
    }, 700);
};

const toggleWishlistItem = (id, sourceEl) => {
    const existingIndex = basket.findIndex(b => b.id === id);
    if (existingIndex > -1) {
        basket.splice(existingIndex, 1);
    } else {
        const product = getProductById(id);
        if (product) {
            const isFixed = product.pricingType === 'fixed';
            const rate = isFixed ? 0 : (product.rate || 16.50);
            const unitPrice = isFixed ? (product.price || 35) : ((product.weight || 0.8) * rate);
            basket.push({
                id: product.id,
                name: product.name,
                shortName: product.shortName || product.name,
                category: product.category || 'especial',
                weight: product.weight || 0.8,
                weightFormatted: product.weightFormatted || `${product.weight} kg`,
                rate: rate,
                price: unitPrice,
                priceFormatted: product.priceFormatted || `$${unitPrice.toFixed(2)}`,
                pricingType: product.pricingType || 'weight',
                img: product.img,
                qty: 1
            });
            triggerScaleAnimation();
            createHeartParticle(sourceEl);
        }
    }
    saveBasket();
    updateWishlistUI();
    if (typeof updateScale === 'function') updateScale();
    if (typeof renderAlacenaShelves === 'function') renderAlacenaShelves();
};

function openWishlistDrawer() {
    const drawer = document.getElementById('wishlistDrawer');
    const overlay = document.getElementById('wishlistOverlay');
    if (!drawer || !overlay) return;
    drawer.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    updateWishlistUI();
    triggerScaleAnimation();
}

function closeWishlistDrawer() {
    const drawer = document.getElementById('wishlistDrawer');
    const overlay = document.getElementById('wishlistOverlay');
    if (!drawer || !overlay) return;
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
}

function updateWishlistUI() {
    let totalPieces = 0;
    let totalWeight = 0;
    let totalPrice = 0;

    basket.forEach(item => {
        const qty = item.qty || 1;
        totalPieces += qty;
        const isFixed = item.pricingType === 'fixed';
        if (!isFixed) {
            totalWeight += (item.weight || 0) * qty;
        }
        const itemPrice = item.price ? (item.price * qty) : ((item.weight || 0) * (item.rate || 16.50) * qty);
        totalPrice += itemPrice;
    });

    // 1. Botones de corazón en las tarjetas
    document.querySelectorAll('.card-heart-btn').forEach(btn => {
        const id = btn.getAttribute('data-id');
        const inBasket = basket.some(b => b.id === id);
        btn.classList.toggle('liked', inBasket);
    });

    // 2. Contador en el Nav (piezas y kilos)
    const navHeartBtn = document.getElementById('navHeartBtn');
    const navHeartBadge = document.getElementById('navHeartBadge');
    const navScaleWeight = document.getElementById('navScaleWeight');
    if (navScaleWeight) {
        navScaleWeight.textContent = `${totalWeight.toFixed(2)} kg`;
    }
    if (navHeartBadge) {
        navHeartBadge.textContent = String(totalPieces);
        navHeartBadge.style.display = totalPieces > 0 ? 'inline-flex' : 'none';
        navHeartBadge.classList.remove('bump');
        void navHeartBadge.offsetWidth;
        navHeartBadge.classList.add('bump');
    }
    if (navHeartBtn) {
        navHeartBtn.classList.toggle('has-items', totalPieces > 0);
    }

    // 3. Balanza flotante abajo a la derecha
    const floatingScaleBadge = document.getElementById('floatingScaleBadge');
    const floatingScaleWeightText = document.getElementById('floatingScaleWeightText');
    const floatingScalePill = document.getElementById('floatingScalePill');
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;

    if (floatingScaleBadge) {
        floatingScaleBadge.textContent = totalPieces > 0 ? totalPieces : '0';
        floatingScaleBadge.style.display = (totalPieces > 0 && isMobile) ? 'inline-flex' : 'none';
    }
    if (floatingScaleWeightText) {
        floatingScaleWeightText.textContent = `${totalWeight.toFixed(2)} kg`;
    }
    if (floatingScalePill) {
        // En desktop muestra la píldora; en móvil el botón se mantiene fijo y compacto con su badge
        floatingScalePill.style.display = (totalWeight > 0 && !isMobile) ? 'block' : 'none';
    }

    // 3b. Botón flotante de acceso a Estantería & Báscula (index.html)
    const catalogScale = document.getElementById('floatingCatalogScale');
    const catalogBadge = document.getElementById('floatingCatalogBadge');
    const catalogNeedle = document.getElementById('floatingCatalogNeedle');
    if (catalogScale) {
        catalogScale.classList.toggle('has-items', totalPieces > 0);
    }
    if (catalogNeedle) {
        catalogNeedle.style.transform = `rotate(${getNeedleAngleForWeight(totalWeight)}deg)`;
    }
    if (catalogBadge) {
        catalogBadge.textContent = String(totalPieces);
        if (totalPieces > 0) {
            catalogBadge.classList.remove('bump');
            void catalogBadge.offsetWidth;
            catalogBadge.classList.add('bump');
        }
    }

    // 4. Contenido del Drawer
    const drawerTotalWeight = document.getElementById('drawerTotalWeight');
    const drawerTotalPrice = document.getElementById('drawerTotalPrice');
    const drawerBody = document.getElementById('wishlistDrawerBody');
    const btnReserve = document.getElementById('btnReserveWhatsApp');

    if (drawerTotalWeight) drawerTotalWeight.textContent = `${totalWeight.toFixed(2)} kg`;
    if (drawerTotalPrice) drawerTotalPrice.textContent = `$${totalPrice.toFixed(2)} USD`;
    if (btnReserve) btnReserve.disabled = totalPieces === 0;

    if (drawerBody) {
        if (basket.length === 0) {
            drawerBody.innerHTML = `
                <div class="wishlist-empty-state">
                    <svg class="wishlist-empty-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor">
                        <path d="M22 58h20 M26 58c0-3 3-5 6-5s6 2 6 5 M32 16v37" stroke-width="2" stroke-linecap="round"/>
                        <circle cx="32" cy="14" r="3" stroke-width="2"/>
                        <path d="M12 18h40" stroke-width="2" stroke-linecap="round"/>
                        <line x1="14" y1="18" x2="8" y2="34" stroke-width="1.4"/>
                        <line x1="14" y1="18" x2="20" y2="34" stroke-width="1.4"/>
                        <path d="M6 34c1 4 7 6 8 6s7-2 8-6z" stroke-width="1.2"/>
                        <line x1="50" y1="18" x2="44" y2="34" stroke-width="1.4"/>
                        <line x1="50" y1="18" x2="56" y2="34" stroke-width="1.4"/>
                        <path d="M42 34c1 4 7 6 8 6s7-2 8-6z" stroke-width="1.2"/>
                    </svg>
                    <h4 class="wishlist-empty-title">Tu balanza está vacía</h4>
                    <p class="wishlist-empty-desc">
                        Elegí tus cerámicas favoritas para colocarlas en la balanza, conocer su peso acumulado y reservar tu pedido.
                    </p>
                    <button type="button" class="btn-empty-explore" id="btnEmptyExplore">
                        Explorar Colección
                    </button>
                </div>
            `;
            const btnExplore = document.getElementById('btnEmptyExplore');
            if (btnExplore) {
                btnExplore.addEventListener('click', () => {
                    closeWishlistDrawer();
                    const galeria = document.getElementById('galeria');
                    if (galeria) galeria.scrollIntoView({ behavior: 'smooth' });
                });
            }
        } else {
            drawerBody.innerHTML = '';
            basket.forEach(item => {
                const isFixed = item.pricingType === 'fixed';
                const itemTotalWeight = (item.weight || 0) * (item.qty || 1);
                const itemPrice = item.price ? (item.price * item.qty) : ((item.weight || 0) * (item.rate || 16.50) * item.qty);
                const weightStr = (item.weight || 0) >= 1 ? `${(item.weight || 0).toFixed(2)} kg` : `${Math.round((item.weight || 0) * 1000)}g`;

                const weightHTML = isFixed
                    ? `<span>Pieza especial · Precio único</span>`
                    : `<span>${weightStr} (×${item.qty} · ${itemTotalWeight.toFixed(2)} kg)</span>`;

                const card = document.createElement('div');
                card.className = 'wishlist-item-card';
                card.innerHTML = `
                    <img src="${item.img || 'images/ceramics/plato-sol-edicion-35usd.webp'}" alt="${item.name}" class="wishlist-item-thumb">
                    <div class="wishlist-item-details">
                        <h5 class="wishlist-item-name" title="${item.name}">${item.name}</h5>
                        <div class="wishlist-item-weight">
                            <i data-lucide="${isFixed ? 'sparkles' : 'scale'}"></i>
                            ${weightHTML}
                        </div>
                        <div class="wishlist-item-price">$${itemPrice.toFixed(2)} USD</div>
                    </div>
                    <div class="wishlist-item-actions">
                        <div class="wishlist-qty-group">
                            <button type="button" class="wishlist-qty-btn" data-action="dec" data-id="${item.id}" aria-label="Restar">−</button>
                            <span class="wishlist-qty-val">${item.qty}</span>
                            <button type="button" class="wishlist-qty-btn" data-action="inc" data-id="${item.id}" aria-label="Sumar">+</button>
                        </div>
                        <button type="button" class="wishlist-item-remove" data-action="remove" data-id="${item.id}" aria-label="Eliminar pieza" title="Quitar de la balanza">
                            <i data-lucide="trash-2"></i>
                        </button>
                    </div>
                `;
                drawerBody.appendChild(card);
            });

            if (typeof lucide !== 'undefined' && lucide.createIcons) {
                lucide.createIcons();
            }
        }
    }
    if (typeof window._refreshLookbookTray === 'function') {
        window._refreshLookbookTray();
    }
};

function handleWhatsAppReservation() {
    if (basket.length === 0) return;
    let totalPieces = 0;
    let totalWeight = 0;
    let totalPrice = 0;

    let lines = [
        '✨ *¡Hola BasKula! Me gustaría reservar estas piezas de mi balanza:*',
        ''
    ];

    basket.forEach((item) => {
        const qty = item.qty || 1;
        totalPieces += qty;
        const isFixed = item.pricingType === 'fixed';
        const itemWeight = isFixed ? 0 : ((item.weight || 0) * qty);
        const itemPrice = item.price ? (item.price * qty) : ((item.weight || 0) * (item.rate || 16.50) * qty);
        totalWeight += itemWeight;
        totalPrice += itemPrice;

        const weightStr = (item.weight || 0) >= 1 ? `${(item.weight || 0).toFixed(2)} kg` : `${Math.round((item.weight || 0) * 1000)}g`;
        const itemDetail = isFixed ? 'Pieza especial' : weightStr;
        lines.push(`• *${qty}x ${item.name}* (${itemDetail}) — $${itemPrice.toFixed(2)} USD`);
    });

    lines.push('');
    lines.push('─────────────────────');
    lines.push(`⚖️ *Total piezas:* ${totalPieces}`);
    if (totalWeight > 0) {
        lines.push(`⚖️ *Peso total en balanza:* ${totalWeight.toFixed(2)} kg`);
    }
    lines.push(`💰 *Total estimado:* $${totalPrice.toFixed(2)} USD`);
    lines.push('─────────────────────');
    lines.push('');
    lines.push('¿Podrían confirmarme disponibilidad para apartarlas y coordinar mi retiro en la tienda de Punta Piedras? ¡Muchas gracias!');

    const message = encodeURIComponent(lines.join('\n'));
    const url = `https://wa.me/59893658477?text=${message}`;
    window.open(url, '_blank');
};

function initWishlistAndBalanzaSystem() {
    // 1. Delegación de clics en corazones de cualquier tarjeta
    document.addEventListener('click', (e) => {
        const heartBtn = e.target.closest('.card-heart-btn');
        if (heartBtn) {
            e.preventDefault();
            e.stopPropagation();
            const id = heartBtn.getAttribute('data-id');
            toggleWishlistItem(id, heartBtn);
            return;
        }

        // Acciones dentro del Drawer (+, -, trash)
        const qtyBtn = e.target.closest('.wishlist-qty-btn');
        if (qtyBtn) {
            e.preventDefault();
            const id = qtyBtn.getAttribute('data-id');
            const action = qtyBtn.getAttribute('data-action');
            const idx = basket.findIndex(b => b.id === id);
            if (idx > -1) {
                if (action === 'inc') {
                    basket[idx].qty = (basket[idx].qty || 1) + 1;
                } else if (action === 'dec') {
                    basket[idx].qty = (basket[idx].qty || 1) - 1;
                    if (basket[idx].qty <= 0) basket.splice(idx, 1);
                }
                saveBasket();
                updateWishlistUI();
                triggerScaleAnimation();
                if (typeof updateScale === 'function') updateScale();
            }
            return;
        }

        const removeBtn = e.target.closest('.wishlist-item-remove');
        if (removeBtn) {
            e.preventDefault();
            const id = removeBtn.getAttribute('data-id');
            const idx = basket.findIndex(b => b.id === id);
            if (idx > -1) {
                basket.splice(idx, 1);
                saveBasket();
                updateWishlistUI();
                triggerScaleAnimation();
                if (typeof updateScale === 'function') updateScale();
            }
            return;
        }
    });

    // 2. Disparadores de apertura del Drawer
    const navHeartBtn = document.getElementById('navHeartBtn');
    if (navHeartBtn) navHeartBtn.addEventListener('click', openWishlistDrawer);

    const floatingScaleBtn = document.getElementById('floatingScaleBtn');
    if (floatingScaleBtn) floatingScaleBtn.addEventListener('click', openWishlistDrawer);

    const floatingScalePill = document.getElementById('floatingScalePill');
    if (floatingScalePill) floatingScalePill.addEventListener('click', openWishlistDrawer);

    // 3. Disparadores de cierre del Drawer
    const wishlistCloseBtn = document.getElementById('wishlistCloseBtn');
    if (wishlistCloseBtn) wishlistCloseBtn.addEventListener('click', closeWishlistDrawer);

    const wishlistOverlay = document.getElementById('wishlistOverlay');
    if (wishlistOverlay) wishlistOverlay.addEventListener('click', closeWishlistDrawer);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeWishlistDrawer();
    });

    // 4. Botón de Reserva por WhatsApp
    const btnReserve = document.getElementById('btnReserveWhatsApp');
    if (btnReserve) btnReserve.addEventListener('click', handleWhatsAppReservation);

    // Sincronizar UI al inicio
    updateWishlistUI();
};
