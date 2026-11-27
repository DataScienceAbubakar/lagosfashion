/**
 * DBSLagosFashion - Product Catalog Data
 * Lightweight, high-performance mock catalog for Lagos Fashion SME
 */

const PRODUCTS = [
    {
        id: 1,
        slug: "eko-luxe-adire-silk-kimono-set",
        name: "Eko Luxe Adire Silk Kimono & Wide-Leg Pant Set",
        category: "women",
        subCategory: "Ready-to-Wear",
        price: 48500,
        oldPrice: 58000,
        rating: 4.9,
        reviewsCount: 38,
        tag: "Bestseller",
        badge: "Adire Premium",
        colors: [
            { name: "Indigo Tie-Dye", hex: "#1e3a8a", code: "indigo" },
            { name: "Terracotta Earth", hex: "#9a3412", code: "terracotta" },
            { name: "Emerald Forest", hex: "#065f46", code: "emerald" }
        ],
        sizes: ["S", "M", "L", "XL", "XXL"],
        stock: 14,
        sku: "DBS-ADR-001",
        fabric: "100% Hand-Dyed Mulberry Silk & Cotton Blend",
        care: "Dry clean only or delicate cold hand wash with mild detergent.",
        madeIn: "Handcrafted in Lekki Studio, Lagos, Nigeria",
        shortDesc: "Effortlessly regal two-piece silk-cotton kimono paired with fluid wide-leg trousers, dyed by master Abeokuta/Lagos artisans.",
        description: "The Eko Luxe Adire Kimono Set merges ancestral Yoruba resist-dyeing craftsmanship with contemporary metropolitan tailoring. Cut from breathable raw silk and lightweight combed cotton, this set offers maximum airflow under Lagos heat while delivering runway-ready presence at weddings, gallery openings, and intimate dinners.",
        measurements: {
            bust: "34 - 44 inches",
            waist: "26 - 38 inches",
            hip: "36 - 48 inches",
            length: "Pant Length: 44 inches, Kimono: 36 inches"
        },
        image: "images/real-adire-kimono.jpeg",
        gallery: [
            "images/real-adire-kimono.jpeg",
            "images/real-adire-kimono.jpeg",
            "images/real-adire-kimono.jpeg"
        ]
    },
    {
        id: 2,
        slug: "lekki-sunset-linen-agbada-set",
        name: "Lekki Sunset Modern 3-Piece Linen Agbada",
        category: "men",
        subCategory: "Traditional",
        price: 65000,
        oldPrice: 75000,
        rating: 5.0,
        reviewsCount: 29,
        tag: "Luxury",
        badge: "Ceremonial",
        colors: [
            { name: "Sunset Gold & Ochre", hex: "#d97706", code: "gold" },
            { name: "Lagos Midnight Blue", hex: "#0f172a", code: "navy" },
            { name: "Pure Ivory Linen", hex: "#f8fafc", code: "ivory" }
        ],
        sizes: ["M", "L", "XL", "XXL"],
        stock: 8,
        sku: "DBS-AGB-002",
        fabric: "Premium Irish & Local Sourced Stiff Linen",
        care: "Professional press & dry clean recommended.",
        madeIn: "Yaba Master Tailors Guild, Lagos",
        shortDesc: "Re-engineered slim-drape Agbada featuring hand-embroidered geometric chest filigree, inner tunic and tapered trousers.",
        description: "DBSLagosFashion reinterprets the grand Yoruba Agbada for the contemporary African gentleman. Crafted with crisp, breathable natural linen that eliminates the heavy bulk of vintage sets, finished with precise geometric embroidery inspired by Nigerian bronze artworks.",
        measurements: {
            chest: "38 - 48 inches",
            shoulder: "18 - 22 inches",
            trouserLength: "40 - 43 inches"
        },
        image: "images/real-agbada-set.jpeg",
        gallery: [
            "images/real-agbada-set.jpeg",
            "images/real-agbada-set.jpeg"
        ]
    },
    {
        id: 3,
        slug: "vi-structured-peplum-ankara-blouse",
        name: "Victoria Island Structured Peplum Ankara Blouse",
        category: "women",
        subCategory: "Work & Evening",
        price: 28000,
        oldPrice: 34000,
        rating: 4.8,
        reviewsCount: 44,
        tag: "Popular",
        badge: "100% Cotton",
        colors: [
            { name: "Royal Gold & Cyan Wax", hex: "#0284c7", code: "cyan" },
            { name: "Crimson Velvet Wax", hex: "#dc2626", code: "crimson" }
        ],
        sizes: ["S", "M", "L", "XL"],
        stock: 22,
        sku: "DBS-ANK-003",
        fabric: "Original Hollandis Super-Wax 100% Combed Cotton",
        care: "Machine wash warm inside out with like colors. Warm iron.",
        madeIn: "Ikeja Ready-to-Wear Atelier, Lagos",
        shortDesc: "Architectural structured peplum blouse tailored with internal boning and power-puff sleeves for bold corporate and casual chic.",
        description: "Built for boardroom authority and weekend brunches. Tailored using genuine high-thread-count African wax print, reinforced with lightweight French canvas interfacing to maintain its sculptured hourglass silhouette all day.",
        measurements: {
            bust: "32 - 42 inches",
            waist: "25 - 36 inches"
        },
        image: "images/real-peplum-blouse.jpeg",
        gallery: [
            "images/real-peplum-blouse.jpeg",
            "images/real-peplum-blouse.jpeg"
        ]
    },
    {
        id: 4,
        slug: "yaba-tech-chic-cord-lace-kaftan",
        name: "Yaba Tech-Chic Cord Lace Short Kaftan",
        category: "men",
        subCategory: "Casual Luxury",
        price: 52000,
        oldPrice: 60000,
        rating: 4.7,
        reviewsCount: 19,
        tag: "Trending",
        badge: "Limited Drop",
        colors: [
            { name: "Charcoal Slate", hex: "#334155", code: "charcoal" },
            { name: "Olive Palm", hex: "#3f6212", code: "olive" }
        ],
        sizes: ["M", "L", "XL", "XXL"],
        stock: 11,
        sku: "DBS-KFT-004",
        fabric: "Heavyweight Cotton Guipure & Cord Lace with Mercerized Cotton Trim",
        care: "Hand wash in cool water; flat dry away from direct scorching sun.",
        madeIn: "Surulere Artisan Workshop, Lagos",
        shortDesc: "Modern relaxed-cut short kaftan constructed with breathable Swiss-grade cord lace over matching cotton poplin lining.",
        description: "A staple for the high-impact creative. Offers exceptional thermal breathability for the humid Lagos climate with structured corded texture that reads as elevated sophistication in photos and in person.",
        measurements: {
            chest: "38 - 46 inches",
            length: "36 inches"
        },
        image: "images/real-cord-kaftan.jpg",
        gallery: [
            "images/real-cord-kaftan.jpg"
        ]
    },
    {
        id: 5,
        slug: "ikoyi-aso-oke-bucket-hat-tote-bundle",
        name: "Ikoyi Handwoven Aso-Oke Bucket Hat & Mini Tote",
        category: "accessories",
        subCategory: "Accessories",
        price: 22500,
        oldPrice: 27000,
        rating: 4.9,
        reviewsCount: 52,
        tag: "Gift Choice",
        badge: "Artisanal",
        colors: [
            { name: "Metallic Gold Weave", hex: "#ca8a04", code: "gold" },
            { name: "Onyx & Silver Stripe", hex: "#1f2937", code: "onyx" }
        ],
        sizes: ["One Size"],
        stock: 30,
        sku: "DBS-ACC-005",
        fabric: "Hand-Loomed Traditional Metallic Aso-Oke with Vegan Leather Trim",
        care: "Spot clean with damp microfibre cloth.",
        madeIn: "Iseyin Weavers & Lagos Finishing House",
        shortDesc: "Iconic reversible bucket hat and structured matching tote bag woven on traditional wooden looms with metallic lurex threads.",
        description: "The ultimate modern Lagos fashion accessory duo. Each strip of Aso-Oke is loom-woven by heritage artisans and stitched with structural durability. Water-resistant lining inside the tote bag.",
        measurements: {
            hatCircumference: "58cm",
            toteDimensions: "26cm x 22cm x 10cm"
        },
        image: "images/real-asooke-bundle.jpeg",
        gallery: [
            "images/real-asooke-bundle.jpeg"
        ]
    },
    {
        id: 6,
        slug: "marina-breeze-tiered-maxi-dress",
        name: "Marina Breeze Tiered Chiffon & Ankara Maxi Dress",
        category: "women",
        subCategory: "Dresses",
        price: 38000,
        oldPrice: 45000,
        rating: 4.9,
        reviewsCount: 61,
        tag: "Summer Essential",
        badge: "Floaty Cut",
        colors: [
            { name: "Sunset Coral & Mango", hex: "#f97316", code: "coral" },
            { name: "Deep Indigo Ocean", hex: "#1e40af", code: "ocean" }
        ],
        sizes: ["S", "M", "L", "XL"],
        stock: 18,
        sku: "DBS-MAX-006",
        fabric: "Featherlight Silk-Chiffon and Soft-Finish Ankara Trim",
        care: "Gentle machine wash with laundry mesh bag or hand wash.",
        madeIn: "Lekki Studio, Lagos",
        shortDesc: "Flowing multi-tiered floor-sweeping maxi dress with smocked elasticated bodice and adjustable shoulder ties.",
        description: "Designed for effortless ocean-breeze comfort at Ilashe beach houses or weekend family festivities. Smocked elastic bodice hugs your natural curves comfortably without constriction.",
        measurements: {
            bust: "Elasticated 30 - 44 inches",
            length: "58 inches"
        },
        image: "images/real-maxi-dress.jpeg",
        gallery: [
            "images/real-maxi-dress.jpeg"
        ]
    },
    {
        id: 7,
        slug: "balogun-market-floral-shift-dress",
        name: "Balogun Market Floral Print Shift Mini Dress",
        category: "women",
        subCategory: "Casual",
        price: 26500,
        oldPrice: 32000,
        rating: 4.6,
        reviewsCount: 24,
        tag: "Daily Chic",
        badge: "Breathable",
        colors: [
            { name: "Sunburst Yellow Wax", hex: "#eab308", code: "yellow" },
            { name: "Botanical Sage Green", hex: "#15803d", code: "sage" }
        ],
        sizes: ["S", "M", "L", "XL"],
        stock: 16,
        sku: "DBS-SFT-007",
        fabric: "100% Breathable West African Poplin Cotton",
        care: "Standard machine wash with cold water. Iron medium heat.",
        madeIn: "Yaba Studio, Lagos",
        shortDesc: "Effortless A-line shift dress cut above the knee with side inseam pockets and contrast neckline trim.",
        description: "Your go-to grab-and-go silhouette. Features deep functional pockets that hold up to a large smartphone and car keys, cut to drape cleanly on all heights.",
        measurements: {
            bust: "34 - 42 inches",
            length: "37 inches"
        },
        image: "images/prod-shift-dress.svg",
        gallery: [
            "images/prod-shift-dress.svg"
        ]
    },
    {
        id: 8,
        slug: "zaria-cutout-bohemian-dashiki",
        name: "Zaria Cut-Out Back Unisex Bohemian Dashiki Shirt",
        category: "unisex",
        subCategory: "Tops & Shirts",
        price: 32000,
        oldPrice: 38000,
        rating: 4.8,
        reviewsCount: 33,
        tag: "Unisex",
        badge: "Modern Heritage",
        colors: [
            { name: "Oatmeal Linen & Bronze", hex: "#78350f", code: "bronze" },
            { name: "Pitch Black & White Accent", hex: "#0a0a0a", code: "black" }
        ],
        sizes: ["S", "M", "L", "XL", "XXL"],
        stock: 25,
        sku: "DBS-DSH-008",
        fabric: "Stone-Washed Linen with Hand-Cut Embroidered AppliquÃ©",
        care: "Cool wash, hang dry in shade.",
        madeIn: "Surulere Workshop, Lagos",
        shortDesc: "Contemporary loose-fit unisex dashiki with open mandarin collar and breathable geometric laser-cut back yoke.",
        description: "Re-engineered for both men and women who love relaxed urban African styling. Styled over jeans, linen shorts, or matching trousers.",
        measurements: {
            chest: "36 - 48 inches",
            length: "31 inches"
        },
        image: "images/prod-dashiki.svg",
        gallery: [
            "images/prod-dashiki.svg"
        ]
    }
];

// Delivery fee rates across Lagos zones and outside Lagos
const LAGOS_DELIVERY_ZONES = [
    { id: "lagos_island", name: "Lagos Island (Lekki, VI, Ikoyi, Ajah)", fee: 2500, time: "Same Day / Next Day" },
    { id: "lagos_mainland", name: "Lagos Mainland (Ikeja, Yaba, Surulere, Gbagada, Magodo)", fee: 3000, time: "1 - 2 Business Days" },
    { id: "lagos_outskirts", name: "Lagos Outskirts (Ikorodu, Epe, Badagry, Alimosho)", fee: 4000, time: "2 - 3 Business Days" },
    { id: "interstate_delivery", name: "Other Nigerian States (Abuja, PH, Ibadan, etc.)", fee: 5500, time: "3 - 5 Business Days" }
];

// Helper functions for state
function getProductById(id) {
    return PRODUCTS.find(p => p.id === parseInt(id, 10));
}

function getProductBySlug(slug) {
    return PRODUCTS.find(p => p.slug === slug);
}

function formatNaira(amount) {
    return '\u20A6' + Number(amount).toLocaleString('en-NG', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}


