const destinations = [
    {
        id: "snps",
        name: "Sagarmatha National Park",
        province: "Province1",
        provinceLabel: "Koshi · Province 1",
        category: "Mountains & Treks",
        image: "/sagnp.jpg",
        alt: "Sagarmatha National Park Himalayan peaks",
        summary: "Including the highest point on Earth's surface, Mount Sagarmatha (Everest; 8,848 m), and an elevation range of 6,000 m, Sagarmatha National Park covers 124,400 hectares in the Solu-Khumbu district of Nepal. Dramatic mountains, glaciers, deep valleys, and rare species such as the snow leopard and red panda define this UNESCO World Heritage sanctuary.",
        details: [
            "Encompassing the infinitely majestic snow-capped peaks of the Great Himalayan Range—including Mt. Sagarmatha (Everest) and extensive Sherpa settlements—the carefully preserved natural heritage and dramatic beauty of geologically young mountains and glaciers earned UNESCO World Heritage inscription in 1979.",
            "The park hosts over 20 villages with more than 6,000 Sherpas who have inhabited the region for four centuries, weaving cultural reverence for all living beings with indigenous resource conservation.",
            "A buffer zone program enhances conservation alongside local livelihoods, while monitoring climate impacts on glaciers, flora, fauna, and Sherpa communities downstream."
        ],
        mapsUrl: "https://maps.app.goo.gl/zzG47xwcrvxHS9wZ8"
    },
    {
        id: "ktps",
        name: "Koshi Tappu Wildlife Reserve",
        province: "Province1",
        provinceLabel: "Koshi · Province 1",
        category: "Wildlife & Nature",
        image: "/Ktp.jpg",
        alt: "Koshi Tappu Wildlife Reserve wetlands",
        summary: "Lying on the floodplains of the Sapta Koshi River in the south-eastern Terai, Koshi Tappu was gazetted in 1976 to preserve habitat for Nepal's last remaining wild water buffalo (Arna). Declared a Ramsar wetland of international significance in 1987, this 176 sq. km reserve is a birder's paradise.",
        details: [
            "Tall grasslands, Khair-sissoo scrub forests, and deciduous riverine woodlands support hog deer, wild boar, spotted deer, blue bull, rock python, the endangered Gharial crocodile, and the Gangetic dolphin.",
            "Over 441 bird species—including 14 endemic species and 87 winter and trans-Himalayan migratory species—have been recorded here, with clear winter skies revealing Makalu (8,463 m), the world's fifth-highest peak.",
            "Accessible via daily bus from Kathmandu to Jamuha (4 km from Laukhi) or flights to Biratnagar, with reserve headquarters at Kusaha in Sunsari district."
        ],
        mapsUrl: "https://maps.app.goo.gl/AfZChcJuMKjb3f6AA"
    },
    {
        id: "jnks",
        name: "Janakpur",
        province: "Province2",
        provinceLabel: "Madhesh · Province 2",
        category: "Sacred & Heritage",
        image: "/jnk.jpg",
        alt: "Janaki Mandir in Janakpur",
        summary: "Revered as the birthplace of Goddess Sita and the site of her marriage to Lord Ram, Janakpur is known as the City of Ponds—boasting more than seventy sacred ponds across its landscape and celebrating the living heritage of the Ramayana.",
        details: [
            "Located in the Terai as the administrative headquarters of Dhanusa district, Janakpurdham centers around the iconic marble-and-dome Ram Janaki Temple.",
            "As the heart of Mithila art and culture, it is a major pilgrimage stop along the holy Parikrama alongside Ayodhya, Kashi, and Brij.",
            "Vibrant year-round festivities, intricate temple architecture, and warm Mithila hospitality make it a beloved spiritual and cultural destination."
        ],
        mapsUrl: "https://maps.app.goo.gl/aYWvDFBCN9N5oZUAA"
    },
    {
        id: "birts",
        name: "Biratnagar",
        province: "Province2",
        provinceLabel: "Eastern Terai · Gateway",
        category: "Sacred & Heritage",
        image: "/bir.jpg",
        alt: "Biratnagar cityscape and heritage",
        summary: "A vibrant metropolitan city near the southern border, Biratnagar is celebrated for Nepal's historic first large-scale Jute Mills and the revered Kali Mandir, serving as the eastern gateway to Baraha Chhetra and the tea hills of Ilam.",
        details: [
            "Named after King Virat, the city hosts bustling weekly markets renowned for regional spices, textiles, and traditional handicrafts.",
            "Well-connected by domestic flights through Biratnagar Airport and extensive highway bus links, local electric rickshaws and tempos make exploring the city effortless."
        ],
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Biratnagar+Nepal"
    },
    {
        id: "pts",
        name: "Pashupatinath Temple",
        province: "Province3",
        provinceLabel: "Bagmati · Province 3",
        category: "Sacred & Heritage",
        image: "/pash.jpg",
        alt: "Pashupatinath Temple along Bagmati River",
        summary: "One of the holiest Hindu sanctuaries in the world, Pashupatinath Temple rises along both banks of the sacred Bagmati River on the eastern edge of Kathmandu, dedicated to Lord Shiva in his compassionate form as Pashupati.",
        details: [
            "Every year, devotees and elderly pilgrims travel from across Nepal and India to spend their final days on the ghats of the Bagmati River, whose waters eventually join the Ganges.",
            "Steeped in timeless Vedic ritual, golden pagoda roofs, stone lingams, and evening Bagmati Aarati ceremonies, the UNESCO World Heritage complex offers a profound meditation on life, devotion, and transcendence."
        ],
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pashupatinath+Temple+Kathmandu+Nepal"
    },
    {
        id: "bdss",
        name: "Bhaktapur Durbar Square",
        province: "Province3",
        provinceLabel: "Bagmati · Province 3",
        category: "Sacred & Heritage",
        image: "/bkt.jpg",
        alt: "Bhaktapur Durbar Square historic pagoda",
        summary: "An open-air museum of medieval Newar artistry, Bhaktapur Durbar Square showcases the Golden Gate, the Fifty-Five Window Palace, and harmonious brick-paved courtyards recognized as a UNESCO World Heritage Site.",
        details: [
            "A narrow alley leads from Durbar Square to Taumadhi Square, home to the five-roofed Nyatapola Temple—the tallest pagoda in Nepal—flanked by stone guardians.",
            "Further east, Dattatreya Square preserves 15th-century temples and the famed intricately carved Peacock Window at Pujari Math, surrounded by living pottery and woodcarving traditions."
        ],
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Bhaktapur+Durbar+Square+Nepal"
    },
    {
        id: "poks",
        name: "Pokhara",
        province: "Province4",
        provinceLabel: "Gandaki · Province 4",
        category: "Mountains & Treks",
        image: "/pokh.jpg",
        alt: "Pokhara Phewa Lake and Annapurna reflections",
        summary: "Nestled 120 miles west of Kathmandu, Pokhara sits beneath three of the world's ten highest peaks—Dhaulagiri (8,167 m), Annapurna I (8,091 m), and Manaslu (8,163 m)—pairing tranquil Phewa Lake views with Himalayan sunrise vistas from Sarangkot.",
        details: [
            "Known as Nepal's adventure and wellness capital, Pokhara offers paragliding, lakeside meditation, boating, and the fascinating International Mountain Museum and Gurkha History Museum.",
            "Whether resting before a Himalayan trek or enjoying slow mornings beside tranquil waters, Pokhara effortlessly balances serenity and exhilaration."
        ],
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pokhara+Nepal"
    },
    {
        id: "acs",
        name: "Annapurna Circuit",
        province: "Province4",
        provinceLabel: "Gandaki · Province 4",
        category: "Mountains & Treks",
        image: "/anna.jpg",
        alt: "Annapurna Circuit mountain trail",
        summary: "Widely celebrated as one of the world's greatest trekking routes, the Annapurna Circuit traverses dramatic gorges, suspension bridges, Buddhist monasteries, and alpine villages all the way across the iconic Thorung La Pass.",
        details: [
            "Following the Marshyangdi River from Besisahar toward the high stone village of Manang, trekkers acclimatize beneath towering snow walls before ascending Thorung La Pass at 5,416 m.",
            "The descent into arid Mustang landscapes and the sacred valley of Jomsom completes an extraordinary ecological and cultural crossing."
        ],
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Annapurna+Circuit+Nepal"
    },
    {
        id: "rls",
        name: "Rara Lake",
        province: "Province5",
        provinceLabel: "Karnali · Western Highlands",
        category: "Mountains & Treks",
        image: "/rara.jpg",
        alt: "Rara Lake crystal alpine waters",
        summary: "Known locally as the 'Queen of Lakes,' Rara Lake is Nepal's largest and highest major alpine lake, shimmering in deep sapphire blues inside remote Rara National Park in Mugu district.",
        details: [
            "Spread across 106 sq. km of protected pine, spruce, and juniper forests, Rara National Park shelters red pandas, Himalayan black bears, and migratory waterfowl.",
            "Far from crowded trails, a journey to Rara rewards explorers with mirror-like reflections of snow-dusted ridges and untouched western mountain culture."
        ],
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rara+Lake+Mugu+Nepal"
    },
    {
        id: "lums",
        name: "Lumbini",
        province: "Province5",
        provinceLabel: "Lumbini · Province 5",
        category: "Sacred & Heritage",
        image: "/lum.jpg",
        alt: "Maya Devi Temple and sacred pond in Lumbini",
        summary: "Born in 623 BC in the sacred gardens of Lumbini, Lord Buddha's birthplace is marked by the historic Ashoka Pillar erected in 249 BC and stands as one of humanity's most revered UNESCO World Heritage pilgrimage sites.",
        details: [
            "The archaeological conservation zone preserves the Maya Devi Temple, the sacred Shakya Tank, ancient brick stupas, and monastic ruins spanning the 3rd century BC to the 15th century AD.",
            "Surrounding the Sacred Garden, peaceful international monasteries, meditation parks, and wetlands inhabited by Sarus cranes invite quiet reflection."
        ],
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lumbini+Nepal"
    },
    {
        id: "krs",
        name: "Karnali River",
        province: "Province6",
        provinceLabel: "Karnali · Province 6",
        category: "Wildlife & Nature",
        image: "/karn.jpg",
        alt: "Karnali River canyon and rapids",
        summary: "Originating near Mount Kailash in Tibet, the 507 km Karnali is Nepal's longest river—carving remote forested canyons, hidden waterfalls, and world-class whitewater rapids through western Nepal.",
        details: [
            "Expeditions down the Karnali pass remote riverside villages around Surkhet before emerging onto broad sandy beaches flanked by lush jungle hillsides.",
            "Its lower reaches teem with birdlife and endangered aquatic wildlife, offering an unforgettable overland and river journey off the beaten track."
        ],
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Karnali+River+Nepal"
    },
    {
        id: "bnps",
        name: "Bardia National Park",
        province: "Province6",
        provinceLabel: "Lumbini / West Terai · Province 6",
        category: "Wildlife & Nature",
        image: "/bara.jpg",
        alt: "Bardia National Park wilderness",
        summary: "Covering 968 sq. km in Nepal's western Terai, Bardiya National Park is the largest undisturbed wilderness in the lowlands—renowned for Royal Bengal tigers, wild elephants, greater one-horned rhinos, and Gangetic dolphins.",
        details: [
            "Originally gazetted in 1976 and elevated to National Park status in 1988, Bardia's grasslands and sal forests along the Babai and Karnali rivers sustain thriving predator-prey ecosystems.",
            "Co-managed with local communities through a 327 sq. km buffer zone, quiet morning and late-afternoon safaris offer intimate encounters with Nepal's wild heart."
        ],
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Bardiya+National+Park+Nepal"
    },
    {
        id: "knps",
        name: "Khaptad National Park",
        province: "Province7",
        provinceLabel: "Sudurpashchim · Province 7",
        category: "Wildlife & Nature",
        image: "/khap.jpg",
        alt: "Khaptad National Park rolling meadows",
        summary: "Perched in the far-western mid-hills, Khaptad National Park (225 sq. km) blends rolling alpine meadows known as Patans with oak-rhododendron forests, sacred shrines, and the tranquil hermitage of Khaptad Baba.",
        details: [
            "Reaching 3,200 m at Sahashra Linga, the park encompasses the Tribeni river confluence, Khaptad Daha lake, and meditative spiritual grounds looking out toward the Saipal Himalayan range.",
            "In summer, wildflower-covered Patans bloom across 22 open pastures, hosting peaceful pilgrimage gatherings during Ganga Dashahara and Purnima."
        ],
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Khaptad+National+Park+Nepal"
    },
    {
        id: "swrs",
        name: "Shuklaphanta Wildlife Reserve",
        province: "Province7",
        provinceLabel: "Sudurpashchim · Province 7",
        category: "Wildlife & Nature",
        image: "/shuk.jpg",
        alt: "Shuklaphanta National Park grasslands",
        summary: "Spanning 305 sq. km in Nepal's far south-western Terai in Kanchanpur District, Shuklaphanta National Park protects vast open grasslands, sal savannas, and the largest surviving population of the endangered Bengal florican.",
        details: [
            "Bordered by the Mahakali (Sharda) and Chaudhar rivers, the reserve supports over 350 bird species, swamp deer herds numbering in the thousands, tigers, and diverse wetland fauna.",
            "Its expansive grasslands create golden savannah horizons unlike anywhere else in the Himalayas."
        ],
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Shuklaphanta+National+Park+Nepal"
    }
];

const destinationsById = new Map(destinations.map(d => [d.id, d]));

const provinces = [
    { value: "Province1", label: "Province 1 · Koshi", places: ["Sagarmatha National Park", "Koshi Tappu Wildlife Reserve"] },
    { value: "Province2", label: "Province 2 · Madhesh & East", places: ["Janakpur", "Biratnagar"] },
    { value: "Province3", label: "Province 3 · Bagmati", places: ["Pashupatinath Temple", "Bhaktapur Durbar Square"] },
    { value: "Province4", label: "Province 4 · Gandaki", places: ["Pokhara", "Annapurna Circuit"] },
    { value: "Province5", label: "Province 5 · Lumbini & West", places: ["Rara Lake", "Lumbini"] },
    { value: "Province6", label: "Province 6 · Karnali & Bardia", places: ["Karnali River", "Bardia National Park"] },
    { value: "Province7", label: "Province 7 · Sudurpashchim", places: ["Khaptad National Park", "Shuklaphanta Wildlife Reserve"] }
];

module.exports = {
    destinations,
    destinationsById,
    provinces
};
