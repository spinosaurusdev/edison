/* ==========================================================================
   STUDIO_ID / Edison Sanchez Portfolio - Interactive Engine
   ========================================================================== */

// Translations Data
const uiTranslations = {
    en: {
        nav_index: "Projects",
        nav_milestones: "About",
        nav_contact: "Contact",
        hero_title: "Materializing concepts through the <span class=\"italic\">discipline of industrial design</span>.",
        // hero_description: "I'm a multi-disciplinary industrial designer focused on the intersection of human-centric furniture and architectural environments. I'm focused on transforming technical constraints into poetic structural forms.",
        hero_btn_primary: "View Projects",
        hero_btn_secondary: "Contact",
        portfolio_title: "Selected Works",
        portfolio_subtitle: "<INDEXED_EXHIBITIONS>",
        about_title: "The Story",
        about_subtitle: "<PROFILE_OVERVIEW>",
        about_bio: `
            <p>I offer extensive experience as a Full-time Designer, Freelance Designer, and Design Manager. I operate with a deep commitment to quality, building immersive presentation experiences that bridge client visions with physical realities.</p>
            <p>From rapid 2D ideation, ergonomic modeling, and manufacturing detail, to direct hands-on fabrication (sculpting, lathe machining, molding)—I manage the full lifecycle of space and product design.</p>
        `,
        awards_title: "Awards",
        award_name: "2 POPAI Awards",
        award_desc: "Won for visual display excellence with MARKA DISEÑO Y PRODUCCIÓN (2011).",
        education_title: "Education",
        education_degree: "Bachelor's Degree in Industrial Design",
        experience_title: "Milestones",
        experience_subtitle: "<PROFESSIONAL_CHRONOLOGY>",
        skills_title: "Core Capabilities",
        skills_subtitle: "<CORE_CAPABILITIES>",
        contact_title: "Establish Link",
        contact_lead: "Available for challenging design commissions, space planning consultancy, and permanent design leadership roles.",
        form_name_label: "SENDER_NAME",
        form_email_label: "SENDER_EMAIL",
        form_subject_label: "HEADER_SUBJECT",
        form_message_label: "TRANSMISSION_BODY",
        form_submit_btn: "Initiate Transmission",
        footer_copyright: "&copy; 2026 EDISON_SANCHEZ. SYSTEM SECURED.",
        footer_status: "SYS_LINK: ACTIVE // PORT_8080 // VER_6.0",
        
        // Filters
        filter_all: "All Projects",
        filter_commercial: "Commercial & Retail",
        filter_interior: "Interior & Spaces",
        filter_pop: "POP & Displays",
        filter_furniture: "Furniture",
        
        // Buttons
        btn_view_specs: "[+] VIEW_SPECIFICATION",
        btn_hide_specs: "[-] HIDE_SPECIFICATION",
        
        // Lightbox titles
        lightbox_scale: "SCALE_PROPERTIES:",
        lightbox_materials: "RAW_MATERIALS:",
        lightbox_year: "ORIGIN_YEAR:",
        lightbox_client: "TARGET_CLIENT:",
        lightbox_status: "VERIFIED_STATUS:",
        lightbox_status_val: "VERIFIED // OK",
        
        // Alerts
        contact_sending: "ESTABLISHING LINK...",
        contact_success: "TRANSMISSION ESTABLISHED. RESUME SENT SUCCESFULLY."
    },
    fr: {
        nav_index: "Projets",
        nav_milestones: "À Propos",
        nav_contact: "Contact",
        hero_title: "Matérialiser les concepts à travers la <span class=\"italic\">discipline du design industriel</span>.",
        hero_description: "Je suis un designer industriel multidisciplinaire axé sur l'intersection du mobilier centré sur l'humain et des environnements architecturaux. Je m'attache à transformer les contraintes techniques en formes structurelles poétiques.",
        hero_btn_primary: "Découvrir les Travaux",
        hero_btn_secondary: "Contact",
        portfolio_title: "Travaux Sélectionnés",
        portfolio_subtitle: "<EXPOSITIONS_INDEXEES>",
        about_title: "L'Histoire",
        about_subtitle: "<APERÇU_PROFIL>",
        about_bio: `
            <p>J'offre une solide expérience en tant que designer à temps plein, designer indépendant et responsable de conception. Je m'engage profondément envers la qualité, créant des expériences de présentation immersives qui font le pont entre la vision des clients et la réalité physique.</p>
            <p>De l'idéation rapide en 2D, la modélisation ergonomique et le détail de fabrication, à la fabrication directe (sculpture, usinage au tour, moulage) — je gère le cycle de vie complet de l'espace et du produit.</p>
        `,
        awards_title: "Distinctions",
        award_name: "2 Prix POPAI",
        award_desc: "Remporté pour l'excellence de l'affichage visuel avec MARKA DISEÑO Y PRODUCCIÓN (2011).",
        education_title: "Formation",
        education_degree: "Baccalauréat en Design Industriel",
        experience_title: "Jalons",
        experience_subtitle: "<CHRONOLOGIE_PROFESSIONNELLE>",
        skills_title: "Spécifications",
        skills_subtitle: "<COMPETENCES_ET_ENVIRONNEMENTS>",
        contact_title: "Établir Liaison",
        contact_lead: "Disponible pour des commissions de conception complexes, du conseil en aménagement de l'espace et des rôles de direction de conception.",
        form_name_label: "NOM_EXPEDITEUR",
        form_email_label: "EMAIL_EXPEDITEUR",
        form_subject_label: "OBJET_ENTETE",
        form_message_label: "CORPS_TRANSMISSION",
        form_submit_btn: "Lancer la Transmission",
        footer_copyright: "&copy; 2026 EDISON_SANCHEZ. SYSTÈME SÉCURISÉ.",
        footer_status: "SYS_LINK: CONNECTE // PORT_8080 // VER_6.0",
        
        // Filters
        filter_all: "Tous les Projets",
        filter_commercial: "Commercial & Vente",
        filter_interior: "Intérieurs & Espaces",
        filter_pop: "PLV & Présentoirs",
        filter_furniture: "Mobilier",
        
        // Buttons
        btn_view_specs: "[+] VOIR_DETAILS",
        btn_hide_specs: "[-] MASQUER_DETAILS",
        
        // Lightbox properties
        lightbox_scale: "PROPRIETES_ECHELLE:",
        lightbox_materials: "MATERIAUX_BRUTS:",
        lightbox_year: "ANNEE_ORIGINE:",
        lightbox_client: "CLIENT_CIBLE:",
        lightbox_status: "STATUT_VERIFIE:",
        lightbox_status_val: "VALIDE // OK",
        
        // Contact alerts
        contact_sending: "ÉTABLISSEMENT DE LA LIAISON...",
        contact_success: "TRANSMISSION ÉTABLIE. CV ENVOYÉ AVEC SUCCÈS."
    }
};

// Form Placeholders Translations
const placeholderTranslations = {
    en: {
        name: "Name/Identity",
        email: "Email channel",
        subject: "Design Inquiry / Collaboration",
        message: "Type transmission content..."
    },
    fr: {
        name: "Nom/Identité",
        email: "Canal e-mail",
        subject: "Demande de design / Collaboration",
        message: "Saisir le contenu du message..."
    }
};

// Project Dataset (parsed from Edison's Coroflot profile)
const projectsData = [
    {
        id: "2330057",
        title_en: "Sabino Senior's Kitchen",
        title_fr: "Cuisine Ergonomique Sabino Senior",
        category: "interior",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899542/2330057_i1uoyk.png",
        description_en: "Thoughtful ergonomics meets sophisticated modern design. This bespoke kitchen is meticulously tailored for senior living without compromising on style. Featuring optimized counter and prep heights, effortless pull-out storage shelves, and textured anti-slip surfaces, the space prioritizes safety and ease of use. Wrapped in a refined, neutral color palette, it proves that specialized accessibility and high-end modern aesthetics can coexist seamlessly.",
        description_fr: "Une ergonomie réfléchie rencontre un design moderne et sophistiqué. Cette cuisine sur mesure est méticuleusement conçue pour la vie des seniors, sans compromettre le style. Doté de hauteurs de comptoir et de préparation optimisées, d'étagères de rangement escamotables pratiques et de surfaces antidérapantes texturées, l'espace privilégie la sécurité et la facilité d'utilisation. Enveloppée dans une palette de couleurs neutres et raffinées, elle prouve que l'accessibilité spécialisée et l'esthétique moderne haut de gamme peuvent coexister harmonieusement.",
        specs: { scale: "1:20", materials_en: "MDF, Granite, Stainless Steel, Hafele, Blum", materials_fr: "Bois mélaminé, Granit, Acier inoxydable, Hafele, Blum", year: "2023", client: "Private Client" },
        gallery: [
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900122/sabino_senior/large_484522_qomoxnbkii4esvhadoeoykiut_czfxoi.png",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900116/sabino_senior/large_484522_dqymexxgc36yzednceu55hldv_ehfxnk.png",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900119/sabino_senior/large_484522_jrqrdtnmjepqffovfqouxyihs_htc83y.png",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900114/sabino_senior/large_484522_2ruwfqohk42xyu6mcx8rpdaf2_g1akkw.png",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900112/sabino_senior/large_484522_0h_p4sohktjfxthbael0psuyd_naodvr.png",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900120/sabino_senior/large_484522_ohb3hppt5ktpulooosjp6qktg_odpbk8.png",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900115/sabino_senior/large_484522_4ny_a5dztkryu2vboxo4ne036_lvsuxi.png",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900118/sabino_senior/large_484522_gicjyfmnffnwrqxqy92msaoxt_uzj18e.png"
        ]
    },
    {
        id: "2250930",
        title_en: "Sabino's Kitchen",
        title_fr: "Cuisine Résidentielle Sabino",
        category: "interior",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899540/2250930_krntrs.jpg",
        description_en: "Designed as the heart of the home, this kitchen seamlessly integrates with the dining area, thanks to an ingenious peninsula bar that allows the existing dining table to be tucked underneath. The elegant white MDF cabinetry is enhanced with Piemont cherry wood fronts, all topped with a stylish Salt Gray granite countertop. Equipped with high-end appliances from IO Mabe and LG, the kitchen features concealed Blum BLUMOTION hardware for ultra-quiet operation. To complete the design, strategic Häfele lighting floods the room, visually expanding the space and highlighting every texture.",
        description_fr: "Conçue comme le cœur de la maison, cette cuisine s'intègre parfaitement à la salle à manger grâce à un bar péninsule astucieux qui permet de glisser la table existante en dessous. Les élégants meubles en mélaminé blanc sont rehaussés de façades en bois Noyer de Piémont, le tout couronné d'un plan de travail en granit Gris Saline. Équipée d'appareils électroménagers haut de gamme de IO Mabe et LG, la cuisine dispose de quincaillerie Blum BLUMOTION dissimulée pour un fonctionnement ultra-silencieux. Pour parfaire le design, l'éclairage ciblé de Häfele inonde la pièce, agrandissant visuellement l'espace et soulignant chaque texture.",
        specs: { scale: "1:20", materials_en: "MDF, Granite,Stainless steel, Hafele, Blum", materials_fr: "MDF, Granit, Acier inoxydable, Hafele, Blum", year: "2022", client: "Private Client" },
        gallery: [
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900132/sabino_valentin/large_484522_uvmesigt2timffjujsjvjjsww_ffgohp.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900127/sabino_valentin/large_484522_fnjurqvozzm_ygbndqtmvvhvl_oduiet.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900131/sabino_valentin/large_484522_uqxascixqldl305swuuewtizb_yn9r4h.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900128/sabino_valentin/large_484522_gn9mssacs8knweg8z0us5cyai_oqhuoh.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900130/sabino_valentin/large_484522_tjjjadfnsdpmudn0ntiu6mytl_z9lxyb.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900126/sabino_valentin/large_484522_9uc0uxyiu9e4iho8umt0p_kv6_dpltyi.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900125/sabino_valentin/large_484522_0nvfsonbyh7m6ufzztis0npmo_yfu6ow.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900135/sabino_valentin/large_484522_xxgpujbimufolahmnqu2qxuou_kitq4l.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900135/sabino_valentin/large_484522_jwxchsgvsemwkjqjrwu6sgtzf_um2dgn",


        ]
    },
    {
        id: "2251103",
        title_en: "ORURO 30",
        title_fr: "ORURO 30",
        category: "interior",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899540/2251103_zc0pcd.jpg",
        description_en: "Part of a comprehensive residential overhaul encompassing custom doors, stairs, and cabinetry, this kitchen sets the tone for a deeply cohesive home. The defining feature of the project is the intentional use of solid rubberwood panels, beautifully tying together the kitchen cabinetry, stair steps, and bedroom doors. Designed to maximize natural light, the entire home embraces a serene, neutral palette finished in clear and white polyurethane. True to our premium standards, the entire build is powered by top-tier Blum and Hafele hardware for seamless, everyday luxury.",
        description_fr: "S'inscrivant dans le cadre d'une rénovation résidentielle complète incluant portes, escaliers et armoires sur mesure, cette cuisine donne le ton à une maison d'une grande harmonie. L'élément phare du projet réside dans l'utilisation délibérée de panneaux en hévéa massif, qui unifient avec élégance les armoires de cuisine, les marches d'escalier et les portes des chambres. Conçue pour optimiser la lumière naturelle, la maison entière arbore une palette neutre et sereine, finie en polyuréthane transparent et blanc. Fidèle à nos exigences de qualité, l'ensemble de la construction est équipé de quincaillerie haut de gamme Blum et Hafele, pour un luxe discret au quotidien.",
        specs: { scale: "1:50", materials_en: "MDF, Rubberwood, Granite, Stainless Steel, Polyurethane Paint, Hafele, Blum.", materials_fr: "MDF, Bois Rubber Wood, Granit, Acier Inoxydable, Peinture Polyuréthane, Hafele, Blum.", year: "2021", client: "Private Client" },
        gallery: [
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900094/oruro-30/large_484522_jfn3nzdi2rumlanga9fhh6jwj_kn6q9k.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900100/oruro-30/large_484522_ntt98f0dliapnxhjavgocqf2i_awsbig.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900102/oruro-30/large_484522_tl0iznm37hipl889kwhdmbuo7_gntxsb.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900104/oruro-30/large_484522_yoyhjzwltw05pnqaaiun3wqdn_xygmmh.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900099/oruro-30/large_484522_ndzkxi5ofkfdfj37xcyswb5jn_opjnuw.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900103/oruro-30/large_484522_u8vwnmvaurm_f9jja6mwopo6d_gxcnkn.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900091/oruro-30/large_484522_9s9o93_boz0o8ewupna6xndhf_dsa1ra.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900092/oruro-30/large_484522_fqmvdr5jix_yhwznohyngzzwq_j0rzkl.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900089/oruro-30/large_484522_542bjwbtev5pdsjyocgnylbgv_mj5uch.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900093/oruro-30/large_484522_hhqeql7ie_prfucwasskxb2xr_kfycsz.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900097/oruro-30/large_484522_vsd6brb09hcfhzp8fagu8zq0t_upcim3",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900098/oruro-30/large_484522_07qatjlc2kvuh0dqoytxe6x6m_ldjaef"
        ]
    },
    {
        id: "2005255",
        title_en: "Rancho San Juan Kitchen",
        title_fr: "Cuisine de Luxe Rancho San Juan",
        category: "interior",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899537/2005255_bgwa8f.jpg",
        description_en: "Without a doubt my favorite, this spacious kitchen perfectly blends high-end luxury with intuitive design. The space centers around a large central island with a quartz countertop, complemented by custom-made cabinets in striking high-gloss MDF and linen-textured MDF. The star of the show is the custom-made glass display cabinet: a special aluminum door retracts to automatically activate the integrated Häfele perimeter lighting. Inside, floating tempered glass shelves catch the light, creating brilliant reflections that showcase the collection. Complete with precision Blum fittings, it's a space designed to function flawlessly in every detail.",
        description_fr: "Sans aucun doute ma préférée, cette cuisine spacieuse allie parfaitement luxe haut de gamme et design intuitif. L'espace s'articule autour d'un grand îlot central avec un comptoir en quartz, complété par des armoires sur mesure en MDF haute brillance et en MDF texturé lin. La pièce maîtresse est l'armoire de présentation en verre sur mesure : une porte spéciale en aluminium se rétracte pour activer automatiquement l'éclairage périmétrique intégré Häfele. À l'intérieur, des étagères flottantes en verre trempé captent la lumière, créant des reflets brillants qui mettent en valeur la collection. Complète avec des ferrures Blum de précision, c'est un espace conçu pour fonctionner parfaitement dans les moindres détails.",
        specs: { scale: "1:25", materials_en: "MDF, Quartz, Tempered Glass, Hafele, Blum", materials_fr: "MDF, Quartz, Verre Trempé, Hafele, Blum", year: "2020", client: "Private Client" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900166/san_juan/large_484522_8kapa7rw3sos_8o9dqarptlau_fdusrg.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900174/san_juan/large_484522_rg6liim_whqcldnwdvxatbmrs_eo1icg.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900170/san_juan/large_484522_jvebh_mhzx9cp8kkwuhbhp0gn_xuwkcu.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900171/san_juan/large_484522_kutdue8rbdwnx0z0ag45bq00u_cw4rwt.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900167/san_juan/large_484522_8lc_cb4ahnkg3k773flagjbrz_cod03q.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900172/san_juan/large_484522_msx8lssj3o3kkbozy0vsymmc__maifxa.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900175/san_juan/large_484522_tjjrzzq_5rtmp4m5ceda4hsdx_vm3ptf.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900169/san_juan/large_484522_dne2z6j5uljzbmpp55bne8oed_mdftoy.jpg"
        ]
    },
    {
        id: "2006889",
        title_en: "Salama Kitchen Remodeling",
        title_fr: "Rénovation Cuisine Salama",
        category: "interior",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900159/salama-3/large_484522_lf6er32fysgluzyytzw3jem78_qxpzyz.jpg",
        description_en: "This modern kitchen remodel pairs sleek functionality with striking design. The island features a seamless, translucent Corian countertop with an integrated matching Corian sink, creating a glowing centerpiece. The custom cabinetry is crafted from durable MDF, finished with premium thermoformed PVC fronts, and powered by top-tier Hafele and Blum hardware for effortless, everyday performance.",
        description_fr: "Cette rénovation de cuisine moderne allie fonctionnalité épurée et design saisissant. L'îlot central est doté d'un comptoir monolithique en Corian translucide avec évier intégré assorti, créant un point focal lumineux. Les armoires sur mesure sont fabriquées en MDF robuste, avec des façades thermoformées en PVC haut de gamme, et équipées de quincaillerie de pointe Hafele et Blum pour une performance quotidienne sans effort.",
        specs: { scale: "1:25", materials_en: "Corian, Thermoformed PVC, Hafele, Blum", materials_fr: "Corian, PVC Thermoformé, Hafele, Blum", year: "2021", client: "Private Client" },
        gallery: [
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900160/salama-3/large_484522_pmidqv2wfitw9fm8dw2flfsfj_pwfbfx.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900156/salama-3/large_484522_7bcdeskxm2ie0fmysas8qebml_oiuvkb.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900161/salama-3/large_484522_qq9k4sgftodg8tahwrb4enwqw_uu326l.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900164/salama-3/large_484522__i5lxkqr0hfbda6mwvvzczohu_p7arid.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900158/salama-3/large_484522_apuoy6glc7vxdhsh7aqnzprlv_vpp9ds.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900163/salama-3/large_484522_yqobotfixlgag632yny4q6jbf_hm6pqa.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900159/salama-3/large_484522_lf6er32fysgluzyytzw3jem78_qxpzyz.jpg"

        ]
    },
    {
        id: "2006888",
        title_en: "Salama TV Cabinet",
        title_fr: "Meuble TV Salama",
        category: "interior",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900150/salama-2/large_484522_tiq4ieihr497fxsv07dgo0olq_jvyodw.jpg",
        description_en: "Designed for both style and substance, this custom TV unit features a sleek MDF build finished in a flawless, durable polyurethane paint. Built around the client's passion for music and curation, the unit offers a highly functional layout tailored to showcase their favorite items and neatly organize an extensive music collection. Integrated premium lighting and smooth-motion hardware by Blum and Hafele add a refined, luxurious touch to the everyday experience.",
        description_fr: "Conçu pour allier style et fonctionnalité, ce meuble TV sur mesure présente une construction élégante en MDF fini avec une peinture polyuréthane durable et impeccable. Conçu autour de la passion du client pour la musique et la curation, le meuble offre une disposition très fonctionnelle conçue pour mettre en valeur ses objets préférés et organiser soigneusement une vaste collection de musique. L'éclairage intégré haut de gamme et la quincaillerie à mouvement fluide de Blum et Hafele ajoutent une touche raffinée et luxueuse au quotidien.",
        specs: { scale: "1:50", materials_en: "MDF, Polyurethane paint, Blum, Hafele", materials_fr: "MDF, Peinture polyuréthane, Blum, Hafele", year: "2021", client: "Private Client" },
        gallery: [
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900153/salama-2/large_484522_txvg8olgapwz3_ztvgniqesd5_amrmfj.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900145/salama-2/large_484522_5trkp3zlc7tn5656firjkqve3_kypoi3.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900152/salama-2/large_484522_tuvyoiipgoedmadcyycfyurxz_dwnhss.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900151/salama-2/large_484522_tsittlngczodidhslplx_7yr2_qk64lo.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900146/salama-2/large_484522_6lh_nzgu_litg3gewa8xnuwal_vjojfm.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900148/salama-2/large_484522_dymqsqeh_el3xtimidt4t45li_pk8svq.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900150/salama-2/large_484522_tiq4ieihr497fxsv07dgo0olq_jvyodw.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900155/salama-2/large_484522_wvxourqmfjxrdr7lejxs_xi2t_vohuaw.jpg"
        ]
    },
    {
        id: "2006887",
        title_en: "Salama Mainroom Bathroom",
        title_fr: "Salle de Bain Principale Salama",
        category: "interior",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900139/salama/large_484522_ibfal9cdczq9a73_zz775tjmd_eq2ro7.jpg",
        description_en: "Continuity in design meets minimalist luxury. Echoing the sleek aesthetic of the kitchen and TV unit, this bathroom features an MDF vanity finished in a high-gloss polyurethane that supports a striking, floating countertop with an integrated sink.The true showstopper is the expansive, wall-to-wall mirror. To keep the lines pristine, the wall-mounted faucet and controls seamlessly pierce through the glass. The mirror is framed by a subtle perimeter reveal for ambient LED backlighting, while two integrated side strips provide flawless, diffused front lighting for the perfect balance of drama and functionality.",
        description_fr: "Reprenant le concept de design de la cuisine et du meuble télé, cette salle de bain est dotée d'un plan de travail avec lavabo suspendu intégré, fixé sur un meuble-lavabo en MDF à la finition polyuréthane brillante. L'un des éléments les plus marquants de ce design est le miroir qui recouvre l'intégralité du mur, ne laissant qu'un petit espace pour un éclairage DEL périphérique. Deux bandes lumineuses latérales intégrées au miroir diffusent une lumière douce vers l'avant. Le robinet et sa commande sont fixés au mur et traversent le miroir.",
        specs: { scale: "1:50", materials_en: "MDF, Polyurethane paint, Hafele, Blum, Integrated LED lighting", materials_fr: "MDF, Peinture polyuréthane, Hafele, Blum, Éclairage LED intégré", year: "2020", client: "Private Client" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900139/salama/large_484522_ibfal9cdczq9a73_zz775tjmd_eq2ro7.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900136/salama/large_484522_0khwvxkvootvby6gntw4hagse_b8llr4.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900138/salama/large_484522_borvnowoljwtolinqnk4yom_j_re2sjx.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900140/salama/large_484522_nqmj9d3c5qu5u2rch8nik2eup_synhex.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900141/salama/large_484522_pok8jh_eaprdmsihorazalrbz_mmt8yl.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900143/salama/large_484522_tlz4tj3zjxdnupmvnipsfpmfs_a2f4op.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900144/salama/large_484522_yeia8bbt8sdda0edsrxhkhozm_fusojt.jpg"
        ]
    },
    {
        id: "2006890",
        title_en: "Sayavedra Residence Design",
        title_fr: "Rénovation Résidence Sayavedra",
        category: "interior",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900192/sayavedra/large_484522_ztg2veewd5najd_gdfack9ohx_alukoy.jpg",
        description_en: "Designed for a striking new residence in the exclusive Condado de Sayavedra, this high-end kitchen is a masterclass in architectural harmony. The design centers around geometric elegance and a thoughtful spatial hierarchy that effortlessly guides movement through the culinary hub. By integrating a sophisticated palette of premium materials, the space balances bold structural lines with refined luxury, making it both a dramatic visual centerpiece and a highly functional core for the modern home.",
        description_fr: "Conçue pour une nouvelle résidence impressionnante dans l'exclusif Condado de Sayavedra, cette cuisine haut de gamme est un exemple magistral d'harmonie architecturale. Le design est axé sur l'élégance géométrique et une hiérarchie spatiale réfléchie qui guide naturellement les déplacements dans le cœur culinaire. En intégrant une palette sophistiquée de matériaux nobles, l'espace équilibre des lignes structurelles audacieuses avec un luxe raffiné, en faisant à la fois une pièce maîtresse visuelle spectaculaire et un centre fonctionnel essentiel pour la maison moderne.",
        specs: { scale: "1:75", materials_en: "Hardwood oak, Polished marble, Steel beams", materials_fr: "Bois de chêne massif, Marbre poli, Poutres en acier", year: "2022", client: "Private Client" },
        gallery: [
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900185/sayavedra/large_484522_lh8hx4himg4tqvltcob79uprl_1_ple8ej.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900182/sayavedra/large_484522_hs358_2vdiwiexxccvms9jpwx_ybm8go.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900176/sayavedra/large_484522_6krgi3zpgbtxo2hl8qmvtmkbw_cauxhv.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900189/sayavedra/large_484522_xmdindw8mncmejo39womklowl_gozxcs.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900187/sayavedra/large_484522_xlfcggcq8wkethkp9abe6l0xw_b8x9ow.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900184/sayavedra/large_484522_ktwqtph4dqrnsqtlchbixu08g_ymjwsm.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900192/sayavedra/large_484522_ztg2veewd5najd_gdfack9ohx_alukoy.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900178/sayavedra/large_484522_84h0wkfk23_p9wwyp5mhoee0n_dugcmy.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900180/sayavedra/large_484522_8kydytrsyt9gkjf7kxny5qziv_l9kz6a.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900190/sayavedra/large_484522_zgdr9qzwjv3iukxth5akd3omf_f1azqk.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900187/sayavedra/large_484522_oplpn63q6w4pb9_opkcp6fbuf_tnpqqr.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900181/sayavedra/large_484522_dildvhujccvavcowdyzgltpcv_drmzml.jpg"
        ]
    },
    {
        id: "2005369",
        title_en: "Real La Viga Motel Remodeling",
        title_fr: "Rénovation du Motel Real La Viga",
        category: "interior",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899537/2005369_cfj1i4.jpg",
        description_en: "A masterclass in hospitality revitalization, this project encompasses the comprehensive interior design and space planning for the renovation of Motel Real La Viga in Mexico City. The extensive overhaul reimagined all three standard room typologies as well as the private villas; showcased here is the design for the intermediate room model.Accessible directly from the private parking bays, the room was engineered to offer guests a seamless transition into a warm, inviting sanctuary. The spatial layout prioritizes comfortable micro-environments for socializing, enveloping guests in rich leather and plush upholstered surfaces. Every custom furniture piece and wall finish boasts tactile textures designed to stimulate the senses, while an advanced, dimmable LED lighting system allows guests to curate their own atmosphere—from a vibrant, welcoming glow to an intimate, near-absolute darkness.",
        description_fr: "Un exemple magistral de renouveau hôtelier, ce projet englobe la conception intérieure complète et l'aménagement de l'espace pour la rénovation du Motel Real La Viga à Mexico. La refonte complète a réinventé les trois typologies de chambres standard ainsi que les villas privées ; nous présentons ici le design du modèle de chambre intermédiaire.Accessible directement depuis les places de parking privées, la chambre a été conçue pour offrir aux clients une transition en douceur vers un sanctuaire chaleureux et accueillant. La disposition spatiale privilégie des micro-environnements confortables pour la socialisation, enveloppant les clients dans du cuir riche et des surfaces capitonnées moelleuses. Chaque meuble sur mesure et chaque revêtement mural présente des textures tactiles conçues pour stimuler les sens, tandis qu'un système d'éclairage LED avancé et graduable permet aux clients de créer leur propre atmosphère, d'une lueur vibrante et accueillante à une obscurité intime, quasi totale.",
        specs: { scale: "1:100", materials_en: "Bodaq, Corian, Faux Leather, MDF and Wood, Wooden Decks, RGB LED Lighting, Stainless Steel.", materials_fr: "Bodaq, Corian, similicuir, MDF et bois, terrasses en bois, éclairage DEL RVB, acier inoxydable", year: "2019", client: "Motel Real La Viga" },
        gallery: [
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900088/motel/large_484522__gy3rwdruhzpkeg6kisy7w35r_yrbsja.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900084/motel/large_484522_qpizayq__me3rewm4ndkghljj_xxxw7m.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900080/motel/large_484522_ktbcjrknskq8dqpmcplqbf4ry_krnwb6.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900086/motel/large_484522_qwm6scbmep5_xkk8ihhpsdd3n_c5xdxp.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900073/motel/large_484522_0huio5ycfyltmrknq3kalc4gi_j2voof.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900077/motel/large_484522_fkr0webxyv3z0nlo_bfuu4wcb_nnbiv7.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900081/motel/large_484522_lxn5xqwvafncsutwvq2d9owuw_addna1.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900075/motel/large_484522_7igcskgftdfhvxa_6qo3biqyv_vzlpbl.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900076/motel/large_484522_7rqkst0hgquxofquxbm9yogu__y2dvee.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900082/motel/large_484522_mrskzddefq7xmkabbytaxtkl0_gkszzl.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900078/motel/large_484522_i6rfptf9oxyqmkv0gzjzdiqoj_kwvrt2.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900083/motel/large_484522_mugo4ts_3_kih8pqgam7egvrb_oltsmu.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900087/motel/large_484522_ybr3mc3gl_ns9xyc6lckhtjek_bw5w7d.jpg"
        ]
    },
    {
        id: "2251122",
        title_en: "TV Wall Unit",
        title_fr: "Meuble Mural TV",
        category: "furniture",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899541/2251122_u3o4hm.jpg",
        description_en: "Minimalist precision meets high-performance engineering. This custom multimedia center is centered around a striking geometric shelf grid, serving as both a decorative element and functional storage. Designed for a seamless aesthetic, the entire unit uses concealed floating mounting mechanics to create a sense of lightness. All devices are integrated invisibly through fully hidden cable management channels and built-in connection bases, while recessed LED lighting frames the system, casting a sophisticated ambient glow across the wall.",
        description_fr: "La précision minimaliste se rencontre dans l'ingénierie de haute performance. Ce centre multimédia personnalisé est centré autour d'une grille d'étagères géométrique saisissante, qui sert à la fois d'élément décoratif et de rangement fonctionnel. Conçu pour une esthétique impeccable, l'ensemble utilise des mécanismes de montage flottants cachés pour créer une sensation de légèreté. Tous les appareils sont intégrés de manière transparente grâce à des canaux de gestion des câbles entièrement dissimulés et à des bases de connexion intégrées, tandis que l'éclairage LED encastré encadre le système, projetant une lueur ambiante sophistiquée sur le mur.",
        specs: { scale: "1:10", materials_en: "MDF Lacquered, LED strips, Steel brackets", materials_fr: "MDF laqué, Rubans LED, Supports en acier", year: "2022", client: "Bespoke Furniture Line" },
        gallery: [
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899952/tv_wall/large_484522__h7qkynpruelgi057ik6fntca_eeor0g.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899950/tv_wall/large_484522_jpz9jfaj_hb5ajqngyxg5ty4b_z7wiw9.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899951/tv_wall/large_484522_up823tuzkcnjyupoo4kfcfeuw_stwrqf.jpg"
        ]
    },
    {
        id: "2006886",
        title_en: "Laguna De Mayran Closets",
        title_fr: "Armoires Laguna De Mayran",
        category: "furniture",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899539/2006886_orjofm.jpg",
        description_en: "A spacious, dual-environment system designed to integrate storage and dressing functionalities. This large wardrobe combines a fully enclosed closet area for preserved garment storage with a dedicated, open-air dressing zone. The interior features a highly organized layout with custom divisions and sensor-activated LED lighting that illuminates contents upon opening. Both sections are equipped with sleek, aluminum-finished organizer rods, providing a clean, accessible solution for daily wardrobes.",
        description_fr: "Un système spacieux à double environnement conçu pour intégrer les fonctions de rangement et de habillage. Ce grand dressing combine un espace de placard entièrement clos pour le rangement des vêtements conservés et une zone de habillage ouverte dédiée. L'intérieur présente une disposition très organisée avec des divisions personnalisées et un éclairage LED activé par capteur qui illumine le contenu à l'ouverture. Les deux sections sont équipées de tringles de rangement épurées à finition en aluminium, offrant une solution propre et accessible pour les garde-robes quotidiennes.",
        specs: { scale: "1:20", materials_en: "Textured laminate, Tempered glass, Aluminum rods", materials_fr: "Stratifié texturé, Verre trempé, Tringles en aluminium", year: "2019", client: "Residential Client" },
        gallery: [
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900061/laguna_de_mayran/ALZADO_kjq6at.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900061/laguna_de_mayran/large_484522_mevxjhth7n8fddb4smaq8gzu0_1_le6aum",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900054/laguna_de_mayran/large_484522_8hj_hktnpugfptvpkozbzsvmd_nfbrfx.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900057/laguna_de_mayran/large_484522_cfcdj2wdxcogqq0fktxhd8swz_p7ykfx.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900060/laguna_de_mayran/large_484522_dtlqtbq0ltik9y5qkwkdthogs_afp2cp.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900055/laguna_de_mayran/large_484522_8jiabzmgzwt7wv4fbamtmg9lv_kixvfj.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900059/laguna_de_mayran/large_484522_cxycatm_ixq4w3rj4lycze3j7_d8r2bv.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900059/laguna_de_mayran/large_484522_qvflf_7il2domq20k90tiryrl_cp90sb.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900052/laguna_de_mayran/large_484522_6bgqtyehifiiqrr3g_04mi9aj_ssxv1y.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900052/laguna_de_mayran/large_484522_hb_ccghzoiq900giyxynbsljx_tqvq4s.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900052/laguna_de_mayran/large_484522__knexepy6wp4arqbtdwsqderg_apd3ce.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900052/laguna_de_mayran/large_484522_x7fzea9gfo8o74_sfzlbez9_4_lliyzc.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900061/laguna_de_mayran/large_484522_foc6dyacstfe8weozqrdeyo_n_rh3lbh.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900056/laguna_de_mayran/large_484522_aqfrjhlfa5ymo073u7qxp_55i_mvrfms.jpg",
          "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900056/laguna_de_mayran/large_484522_w70ywm_pgpzrhg430q4gjtdgj_ua58dk.jpg",            
        ]
    },
    {
        id: "2005381",
        title_en: "C-Logistics Tepotzotlán Office Design",
        title_fr: "Bureaux C-Logistics Tepotzotlán",
        category: "commercial",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899538/2005381_uvc6kr.jpg",
        description_en: "A masterclass in corporate spatial strategy, this comprehensive design proposal for the new C-Logistics headquarters—located in the Tepotzotlán industrial hub—reimagines the modern workplace. The expansive project covers everything from the main reception and director suites to the general workstations, rest zones, restrooms, meeting rooms, and a corporate auditorium. To reflect the dynamic nature of a logistics giant, the core concept centers on an \"urban landscape\" woven into an open-office system. By integrating industrial concrete textures, dramatic large-format graphics, and precision LED lighting with the company’s corporate identity, the space achieves a vibrant yet comfortable corporate culture. Furthermore, the custom-engineered workstations were specifically optimized to maximize spatial efficiency, achieving the highest possible headcount without compromising ergonomics or flow.",
        description_fr: "Véritable modèle d'aménagement spatial pour les entreprises, ce projet d'envergure pour le nouveau siège social de C-Logistics, situé dans la zone industrielle de Tepotzotlán, réinvente l'espace de travail moderne. Il englobe tous les espaces, de la réception principale aux bureaux de direction, en passant par les postes de travail, les zones de détente, les toilettes, les salles de réunion et un auditorium. Afin de refléter le dynamisme d'un géant de la logistique, le concept central s'articule autour d'un \"paysage urbain\" intégré à un système de bureaux ouverts. L'alliance de textures de béton brut, de visuels grand format percutants et d'un éclairage DEL précis, en accord avec l'identité visuelle de l'entreprise, crée un environnement à la fois stimulant et confortable. D'ailleurs, les postes de travail, conçus sur mesure, ont été optimisés pour maximiser l'efficacité spatiale et accueillir un nombre maximal d'employés sans compromettre l'ergonomie ni la fluidité des flux.",
        specs: { scale: "1:100", materials_en: "Glass walls, Acoustic ceiling tiles, Aluminum panels", materials_fr: "Murs vitrés, Dalles de plafond acoustiques, Panneaux alu", year: "2019", client: "C-Logistics México" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899956/clogistic_tepoztlan/large_484522_yhg2wvitu8jkxt0yxtiycvbds_t11suo.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899956/clogistic_tepoztlan/large_484522_xdhloqcvukgckwpyddyeux70w_ixvzqf.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899959/clogistic_tepoztlan/large_484522_h7rnl3xmjjhyzdp_0xwan3mm4_aln8yp.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899959/clogistic_tepoztlan/large_484522_nnn2pln7ql_hooipjfugvb7cn_p58dip.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899959/clogistic_tepoztlan/large_484522_lrxuixw7jka38khwvsezac4vb_ijqgbr.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899959/clogistic_tepoztlan/large_484522_ramn_kfil89zdyukuzqcg6zdo_wxuqc9.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899959/clogistic_tepoztlan/large_484522_qlejqwshtxekv7sfobglzcgot_x90fql.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899956/clogistic_tepoztlan/large_484522_caahev5uzowk_b3f9t_sqsyxb_dnwup1.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899956/clogistic_tepoztlan/large_484522_z0yjw_0jatimjxphv2ve3uhvz_hh3a5k.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899956/clogistic_tepoztlan/large_484522_hzwjxtr_tiz7meipgheyromq6_fvx1ps.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899957/clogistic_tepoztlan/large_484522_cyc7u6uou8gdburpqvp8yhv0f_avuzeg.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899958/clogistic_tepoztlan/large_484522_gzo63ru7rwr_yk9v0yhqxhg3s_sa3m0j.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899958/clogistic_tepoztlan/large_484522_igzh82loqoucp6egh7y49ovkk_ct9lpo.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899958/clogistic_tepoztlan/large_484522_vszdhkmm2fcpoiiv6dwlnc5vi_x5lwi3.jpg"
        ]
    },
    {
        id: "2005383",
        title_en: "C-Logistics San Jerónimo Office",
        category: "commercial",
        title_fr: "Bureaux C-Logistics San Jerónimo",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899539/2005383_g9df51.jpg",
        description_en: "A masterclass in executive prestige, this office design balances commanding authority with refined modernism. The space centers around a clean, geometric executive desk that serves as the room's architectural anchor. To maintain an airy, transparent flow while preserving acoustic privacy, custom floor-to-ceiling glass paneling is utilized seamlessly. The layout is rounded out by a highly curated, ergonomic lounge and seating arrangement, creating a sophisticated environment optimized for both high-level focus and intimate client consultations.",
        description_fr: "Un véritable exemple de prestige exécutif, ce design de bureau allie autorité imposante et modernisme raffiné. L'espace est centré autour d'un bureau de direction épuré et géométrique qui sert d'ancre architecturale à la pièce. Afin de maintenir un flux aérien et transparent tout en préservant l'intimité acoustique, des panneaux de verre sur mesure du sol au plafond sont utilisés de manière transparente. La disposition est complétée par un coin salon et des sièges ergonomiques soigneusement sélectionnés, créant un environnement sophistiqué optimisé à la fois pour une concentration de haut niveau et des consultations client intimes.",
        specs: { scale: "1:50", materials_en: "Tempered glass, Polished steel, Oak veneer", materials_fr: "Verre trempé, Acier poli, Placage de chêne", year: "2019", client: "C-Logistics México" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899983/clogistics_sanjeronimo/large_484522_hxygy63xmluphyw64p7uzv5x__ityknw.jpg",          
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899983/clogistics_sanjeronimo/large_484522_3g4nigythpzsefyrwiuxzhn7g_zzpqvt.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899983/clogistics_sanjeronimo/large_484522_aveqcas53obqamsavlfda6xnq_hmkeib.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899983/clogistics_sanjeronimo/large_484522_eqnqdk2fx3dxpccivtznsg7du_djd0ge.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899983/clogistics_sanjeronimo/large_484522_h75m9_voqzdvcidkeoxwm58rd_korxkg.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899983/clogistics_sanjeronimo/large_484522_mklkexuferitisabog6iwi6u__rnsvtq.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899983/clogistics_sanjeronimo/large_484522_eachcjriojohadia8gfegxspc_mbwrg2.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899983/clogistics_sanjeronimo/large_484522_2gwlpqmju7mfhvwdj_b8dzb9x_tgw2ds.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899983/clogistics_sanjeronimo/large_484522_by4utphqgqqdfemnxlvy3vnvy_hs8qwo.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899983/clogistics_sanjeronimo/large_484522_pe5xok8ovqpaxtgzyi69_sgsu_hioyoi.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899983/clogistics_sanjeronimo/large_484522_yodbvquhyjmyadq8qprmsyaeo_bem73q.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899983/clogistics_sanjeronimo/large_484522_kh5fdcmgciwdy7nec4cntrcjl_nx21gi.jpg",
        ]
    },
    {
        id: "1023389",
        title_en: "Falabella Hayuelos Exhibit",
        title_fr: "Stand d'Exposition Falabella Hayuelos",
        category: "commercial",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899535/1023389_oyknuw.jpg",
        description_en: "Engineered to immerse consumers in the beauty ecosystem, this custom exhibition and experience zone was meticulously developed in strict accordance with global brand guidelines. Spanning a highly optimized $14\text{ m}^2$ footprint, the space seamlessly integrates three distinct portfolios—L'Oréal Makeup, L'Oréal Dermo-Expertise & Body, and Maybelline New York. The curated collections are masterfully showcased across six custom-engineered display bodies, balancing high-impact visual merchandising with an intuitive, interactive guest journey.",
        description_fr: "Conçu pour immerger les consommateurs dans l'écosystème de la beauté, cet espace d'exposition et d'expérience sur mesure a été méticuleusement développé en stricte conformité avec les directives mondiales de la marque. S'étendant sur une surface optimisée de 14 m², l'espace intègre harmonieusement trois gammes distinctes : L'Oréal Maquillage, L'Oréal Dermo-Expertise & Corps, et Maybelline New York. Les collections sélectionnées sont présentées de manière experte sur six corps d'affichage conçus sur mesure, équilibrant le merchandising visuel à fort impact avec un parcours invité intuitif et interactif.",
        specs: { scale: "1:20", materials_en: "MDF structure, Acrylic, High-resolution print wrap", materials_fr: "Structure MDF, Acrylique, Habillage imprimé haute res.", year: "2013", client: "Falabella Colombia" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899994/fallabella/large_484522_WOU9bgNYfbCLgAqqhT3Ij8c_k_oswnbo.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899994/fallabella/large_484522_kvw_OxpYZZ7nTP3mABuB_4f_m_ruizna.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899998/fallabella/large_484522_gSXtuZd5C2PJsZ0cxNliSIFt__dhfzhj.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900001/fallabella/large_484522_LHSqgybDem3JgFlHr4nbsA6rt_sdsb9f.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900011/fallabella/large_484522_Z872Q_S7IMfy5sBZoDlucqWvY_cpcy9x.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900010/fallabella/large_484522_aGyhLDZl3QFCrosHaUe4xqvSn_kabahx.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899994/fallabella/large_484522_aB2L6o6xlSXNKgwrRkFsY2ICL_svkeew.jpg"
        ]
    },
    {
        id: "2251155",
        title_en: "Centennial Brand Activation | KitchenAid",
        title_fr: "Activation de la marque pour le centenaire | KitchenAid",
        category: "furniture",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899541/2251155_dywjb2.jpg",
        description_en: "Custom commercial millwork manufactured for KitchenAid’s prestigious 100th-anniversary celebration, exhibited across select El Palacio de Hierro luxury department stores. Working closely from the design concepts developed by Marka DP Colombia, we precisely engineered and fabricated four specialized retail display units, meticulously recreating every intricate detail and accessory. The structural framework is crafted from premium MDF and wrapped in a flawless, high-gloss back-painted acrylic veneer, delivering a striking, sleek aesthetic that matches the premium identity of the brand.",
        description_fr: "Des agencements commerciaux sur mesure ont été créés pour célébrer le centenaire de KitchenAid et exposés dans une sélection de grands magasins de luxe El Palacio de Hierro. En étroite collaboration avec Marka DP Colombia, nous avons conçu et fabriqué avec précision quatre présentoirs spécialisés, reproduisant méticuleusement chaque détail et accessoire. La structure est fabriquée en MDF de haute qualité et revêtue d'un placage acrylique laqué brillant impeccable, offrant une esthétique élégante et raffinée, en parfaite adéquation avec l'image haut de gamme de la marque.",
        specs: { scale: "1:5", materials_en: "MDF structure, High-gloss back-painted acrylic veneer, Precision-machined joints", materials_fr: "Structure en MDF, Placage acrylique laqué brillant, Assemblages usinés avec précision", year: "2022", client: "El Palacio de Hierro" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900046/kitchenaid_100/large_484522_he34yqfntw9mb_hrnbvfymcvg_vuz3cc.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900049/kitchenaid_100/large_484522_ssahy0c0bl2xtucqgmxszzmu9_f7gr6h.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900047/kitchenaid_100/large_484522_ou2_biciscarrh2rx6janixcn_bcf8tl.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900050/kitchenaid_100/large_484522_tglycncoabdt2adn7txga04oc_ig7llz.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900051/kitchenaid_100/large_484522_uz5uaergdlvcpxupa_wzkx9fv_pjeuev.jpg"
        ]
    },
    {
        id: "1022271",
        title_en: "LG Smart Zone Exhibit",
        title_fr: "Zone d'Exposition LG Smart Zone",
        category: "pop",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899534/1022271_pef8pn.jpg",
        description_en: "High-impact retail engineering meets seamless brand interaction. This custom experiential display zone is meticulously designed for luxury department store environments, anchoring consumer engagement through integrated electronic displays and dynamic media. Engineered for a flawless aesthetic, the unit utilizes concealed security wireways and internal cable routing to completely eliminate visible clutter. The entire structure is framed by glowing, precision-etched acrylic brand backlighting, creating a striking visual beacon that commands attention on a competitive retail floor.",
        description_fr: "L'ingénierie de pointe en matière de vente au détail s'allie à une interaction de marque fluide. Cet espace d'exposition expérientiel sur mesure est conçu avec soin pour les grands magasins de luxe, optimisant l'engagement client grâce à des écrans électroniques intégrés et des contenus multimédias dynamiques. D'une esthétique irréprochable, il utilise des goulottes de sécurité dissimulées et un câblage interne pour une esthétique épurée. L'ensemble est mis en valeur par un rétroéclairage de marque en acrylique gravé avec précision, créant un point focal visuel saisissant qui capte l'attention dans un environnement commercial concurrentiel.",
        specs: { scale: "1:15", materials_en: "Gloss laminate, Translucent acrylic, LED lights", materials_fr: "Stratifié brillant, Acrylique translucide, Éclairage LED", year: "2012", client: "LG Electronics" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900072/lg/large_484522_wTdvXVUupQFAEjox4mERJKTtY_twlehe.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900070/lg/large_484522_erNowRTbkeAJEA8xaTGUTzk4N_pwijpx.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900069/lg/large_484522_baUVwLdu6uoHEV5l3vRpwZNLO_dxskcj.jpg"
        ]
    },
    {
        id: "1023390",
        title_en: "Toshiba Display Table",
        title_fr: "Tableau d'affichage Toshiba",
        category: "commercial",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900193/toshiba/large_484522_8jp7_zqg5axmztk0okwqp3zip_yihu7w.jpg",
        description_en: "Commissioned by one of the most iconic gaming brands of its era, we designed an immersive display system engineered for commanding retail presence and premium execution. The station's dynamic composition—defined by a striking interplay of sharp diagonal vectors and rigid orthogonal lines—visually communicates the brand's position as a pioneer in technological leadership. Every angle, material choice, and finish was meticulously selected to reflect the high-performance energy of the gaming community it serves.",
        description_fr: "Commandé par l'une des marques de jeu les plus emblématiques de son époque, nous avons conçu un système d'exposition immersif optimisé pour une présence commerciale forte et une exécution haut de gamme. La composition dynamique de la station, caractérisée par un jeu saisissant de vecteurs diagonaux tranchants et de lignes orthogonales rigides, communique visuellement la position de la marque en tant que pionnière du leadership technologique. Chaque angle, chaque choix de matériau et chaque finition ont été méticuleusement sélectionnés pour refléter l'énergie de haute performance de la communauté des joueurs qu'elle dessert.",
        specs: { scale: "1:25", materials_en: "MDF structure, back-painted acrylic, LED lighting", materials_fr: "Structure en MDF, acrylique laqué, éclairage LED", year: "2013", client: "Toshiba México" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900199/toshiba/large_484522_xvxxosdyf0etr6b0hmrr3h84r_rrghht.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900198/toshiba/large_484522_ipxe223iy_wk9qzmhhothoj8y_dtzgu9.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900195/toshiba/large_484522_aefmunjwgx3yevdsdctojsgul_pllxbo.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900193/toshiba/large_484522_8jp7_zqg5axmztk0okwqp3zip_yihu7w.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900196/toshiba/large_484522_bxyise9o08thrituijj84flve_vapsoq.jpg"

        ]
    },
    {
        id: "1079679",
        title_en: "Retail Packaging System | Bespoke Mug & Cup Collection",
        title_fr: "Système de Présentation | Collection de Tasses sur Mesure",
        category: "pop",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899535/1079679_oug8fi.jpg",
        description_en: "Engineered to bridge product protection with premium retail aesthetics, this custom packaging system was developed to market the brand’s diverse collection of artisanal coffee cups and mugs. Designed specifically for point-of-sale display within the brand’s flagship cafés, the structural packaging layout balances unboxing elegance with compact efficiency. The system features a cohesive visual identity that not only elevates the cups as premium retail merchandise but also reinforces the warm, curated atmosphere of the café experience.",
        description_fr: "Conçu pour allier protection du produit et esthétique haut de gamme, ce système d'emballage personnalisé a été développé pour valoriser la collection diversifiée de tasses artisanales. Pensée spécifiquement pour la vente au détail dans les cafés phares de la marque, la structure équilibre l'élégance de l'expérience client avec une efficacité compacte. L'ensemble renforce l'identité visuelle, transformant les tasses en véritables produits d'exception tout en soulignant l'ambiance chaleureuse du lieu.",
        specs: { scale: "1:2", materials_en: "Cardboard, Offset print", materials_fr: "Carton, Impression offset", year: "2014", client: "Diletto Café" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899990/diletto/484522_ih8x4ae2ktmlrrhkwd4e8g4i__aczawf.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899992/diletto/484522_pwl6vejfg95cnfr2pra53mdw__lbye0c.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899986/diletto/484522_zpnesetrruy30rakh9tg48f93_xj6tjy.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899988/diletto/484522_br8lva7jhxqri7kzo8fibqlx2_roirwh.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899985/diletto/484522_a97kqwijuuplxeqcmeiznvkzl_gvgf15.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899984/diletto/484522_rdyhlqaxzjxgqbgavwdva4bzz_gvlx8e.jpg"
        ]
    },
    {
        id: "1022382",
        title_en: "Coca Cola Floorstand Display",
        title_fr: "Présentoir de Sol Coca-Cola",
        category: "pop",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900013/coca-cola-floorstand/large_484522_frv07v7roi4qjsdncaiprjntb_vrzmz9.jpg",
        description_en: "Engineered for high-volume retail impact, this custom injection-molded point-of-sale display is optimized for the diverse Coca-Cola product range. The system features an intelligent, three-piece modular architecture molded from high-impact ABS in the iconic brand color, ensuring exceptional structural strength and durability for heavy fluid payloads. To maximize commercial versatility while drastically minimizing production costs, the units are engineered to function as standalone countertop displays or to seamlessly stack into a high-capacity floor tower, adapting effortlessly to varying retail footprints. The primary brand identity is permanently integrated via crisp offset printing, while integrated channels accommodate interchangeable Polystyrene (PS) or corrugated cardboard advertising inserts—offering a highly dynamic, cost-effective solution for seasonal campaigns.",
        description_fr: "Conçu pour optimiser l'impact en magasin, ce présentoir de vente sur mesure, moulé par injection, est optimisé pour la gamme diversifiée de produits Coca-Cola. Le système présente une architecture modulaire intelligente en trois parties, moulée en ABS haute résistance dans la couleur emblématique de la marque, garantissant une résistance structurelle et une durabilité exceptionnelles pour des charges liquides lourdes.Pour maximiser la polyvalence commerciale tout en réduisant considérablement les coûts de production, les unités sont conçues pour fonctionner comme des présentoirs de comptoir autonomes ou pour s'empiler de manière transparente dans une tour de sol haute capacité, s'adaptant sans effort aux différentes configurations de magasin. L'identité de marque principale est intégrée de manière permanente par sérigraphie, tandis que des canaux intégrés accueillent des inserts publicitaires interchangeables en polystyrène (PS) ou en carton ondulé, offrant une solution hautement dynamique et rentable pour les campagnes saisonnières.",
        specs: { scale: "1:5", materials_en: "Injection-molded ABS, offset printing", materials_fr: "ABS moulé par injection, impression offset", year: "2012", client: "The Coca-Cola Company" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900015/coca-cola-floorstand/large_484522_fw6tkdbd4a26exyehekcvwx2__phs9et.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900020/coca-cola-floorstand/large_484522_nrfapgrl7crulm9ixeh4datmm_j42zxu.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900020/coca-cola-floorstand/large_484522_iun30t2oyunuikobk2l6vpgxz_mdgzyu.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899987/coca-cola-floorstand/large_484522_ygfoz05bpgujqqtc2qjsu37z8_cl1lxt.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900017/coca-cola-floorstand/large_484522_fphbr499jpvo2l8armeic5vyu_cibvjs.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899990/coca-cola-floorstand/large_484522_edmmmlmla_0lrahcc8utbjsah_dbrqu6.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900013/coca-cola-floorstand/large_484522_frv07v7roi4qjsdncaiprjntb_vrzmz9.jpg"

        ]
    },
    {
        id: "1079680",
        title_en: "Ecko Bottles Display Stand",
        title_fr: "Présentoir de Bouteilles Ecko",
        category: "pop",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900018/ecko-bottles/large_484522_ma80njvgvqpcxbss0pcj4kzwg_dcumb0.jpg",
        description_en: "Branded retail display shelving designed for Ecko water bottles, focusing on vertical space efficiency and maximum product visibility.",
        description_fr: "Rayonnage promotionnel conçu pour les bouteilles d'eau Ecko, axé sur l'efficacité de l'espace vertical et l'exposition optimale du produit.",
        specs: { scale: "1:10", materials_en: "Styrene, Metal wire structure, Decals", materials_fr: "Styrène, Structure métallique filaire, Autocollants", year: "2013", client: "Ecko" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900016/ecko-bottles/large_484522_ydqa8dlzrmcr8njrsd23khteb_ddcwos.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900023/ecko-bottles/large_484522_h9oabutc2bzcdfdwporwz8i_y_qvawy1.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900018/ecko-bottles/large_484522_ma80njvgvqpcxbss0pcj4kzwg_dcumb0.jpg"
        ]
    },
    {
        id: "2005370",
        title_en: "Interior Design for the Hospital Civil Guerrero",
        title_fr: "Aménagement intérieur de l'hôpital Civil Guerrero",
        category: "interior",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900034/hospital/large_484522_6275i9htpljwjxkr6wepg8tha_kthetx.jpg",
        description_en: "A comprehensive exercise in modern healthcare architecture, this interior design proposal for the Hospital Civil Guerrero prioritizes patient well-being and operational efficiency. The strategic spatial planning encompasses custom wall paneling and a specialized lighting architecture, high-durability vinyl tile flooring layouts, and precision-engineered doors featuring custom CNC machining. To establish a cohesive and reassuring environment, the hospital’s overarching visual identity was meticulously derived from its corporate color palette. Featured in this selection are high-fidelity renderings of the primary administration offices and the high-traffic emergency room zones, demonstrating a seamless balance between clinical functionality and sophisticated design.",
        description_fr: "Un exercice complet d'architecture de soins de santé moderne, cette proposition d'aménagement intérieur pour l'Hôpital Civil Guerrero donne la priorité au bien-être des patients et à l'efficacité opérationnelle. La planification spatiale stratégique comprend des revêtements muraux personnalisés et une architecture d'éclairage spécialisée, des revêtements de sol en carreaux de vinyle haute durabilité et des portes de précision usinées sur mesure. Afin d'établir un environnement cohérent et rassurant, l'identité visuelle globale de l'hôpital a été méticuleusement dérivée de sa palette de couleurs d'entreprise. La sélection présentée comprend des rendus haute fidélité des principaux bureaux administratifs et des zones de la salle d'urgence à fort trafic, démontrant un équilibre parfait entre fonctionnalité clinique et design sophistiqué.",
        specs: { scale: "1:100", materials_en: "Antibacterial finishes, Tempered glass, Vinyl flooring", materials_fr: "Finis antibactériens, Verre trempé, Revêtement vinyle", year: "2018", client: "Medical Group" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900031/hospital/large_484522_bmb9ir3nlkd3jzlugajipum3a_essjuh.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899993/hospital/large_484522_ffyzubwmgwy6_wgcyb6_s_zfr_eoyojw.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900037/hospital/large_484522_igskg_mlh4t0efdv9muhrbjra_lodq6p.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900005/hospital/large_484522_6xuyl5m02gas70ygg4gwo9j3o_gdkimv.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900041/hospital/large_484522_qypokhevu2b4ckmfcmiijak85_jumod2.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900036/hospital/large_484522_hs0ywqtptmz6mxhkijhlbbo8h_zhxxj5.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900043/hospital/large_484522_sowmp8wymjrly3krpktlv50ed_frokrz.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900036/hospital/large_484522_hs0ywqtptmz6mxhkijhlbbo8h_zhxxj5.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900007/hospital/large_484522_bdxyqxuzswmmeqliuthdzmy6l_rlrys1.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900034/hospital/large_484522_6275i9htpljwjxkr6wepg8tha_kthetx.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900040/hospital/large_484522_oforyr_wkrzpw6vaxnuqjtych_xr5byy.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900008/hospital/large_484522_flvg4yq8dcnjaxfbgnvkgazju_yfzepj.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900038/hospital/large_484522_jzcrtysgjbm7onz9kxuj8ejal_ogackl.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900009/hospital/large_484522_g5en2pfz8cf3nkweltud_x5ac_arsn1x.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900044/hospital/large_484522_thgscfcjyrkiibhebvinb8zno_zvttfj.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900045/hospital/large_484522__bcfrjtfdor79ayrfo7r4vj0d_vzhbg9.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900039/hospital/large_484522_k7sm5bbzs4sycinnssiljvohm_qlce5q.jpg"
        ]
    }
];

// Experience timeline datasets
const timelineData = {
    en: [
        {
            date: "2017 - Present",
            title: "Owner & Principal",
            company: "nosideoedison",
            desc: "Creative direction, commercial strategy alignment, cost optimization, and custom residential & commercial furniture design.",
            specs: [
                "Designed & delivered bespoke workspace furniture for CDMX clients.",
                "Pioneered rendering-to-reality pipeline for fast-turnaround reviews.",
                "Standardized cost optimization structures for residential design units."
            ]
        },
        {
            date: "2014 - 2017",
            title: "Commercial & Design Director",
            company: "RAYUELA DISEGNO SA DE CV",
            desc: "Production program execution, structural failure detection, material supply coordination, and commercial relationship growth.",
            specs: [
                "Orchestrated production flows for retail interior installations.",
                "Assessed sheet metals, composites, and wood joints to resolve structural loads.",
                "Maintained commercial acquisition funnels for corporate display suites."
            ]
        },
        {
            date: "2013 - 2014",
            title: "Director of Design & Production",
            company: "MARKA DISEÑO Y PRODUCCIÓN",
            desc: "Established internal design department, optimized turnaround times, and constructed manufacturing and external supplier networks.",
            specs: [
                "Supervised the layout design of large department store visual exhibits.",
                "Reduced project delivery cycle times by 40%.",
                "Established standard operating criteria for material vendors."
            ]
        }
    ],
    fr: [
        {
            date: "2017 - Présent",
            title: "Propriétaire & Directeur",
            company: "nosideoedison",
            desc: "Direction artistique, alignement stratégique commercial, optimisation des coûts et conception de mobilier résidentiel & commercial sur mesure.",
            specs: [
                "Conçu & livré du mobilier d'espace de travail sur mesure pour les clients de CDMX.",
                "Pionnier du pipeline du rendu au produit réel pour des revues rapides.",
                "Standardisation des structures d'optimisation des coûts pour les unités de conception résidentielle."
            ]
        },
        {
            date: "2014 - 2017",
            title: "Directeur Commercial & Design",
            company: "RAYUELA DISEGNO SA DE CV",
            desc: "Exécution du programme de production, détection des défaillances structurelles, coordination de l'approvisionnement en matériaux et croissance des relations commerciales.",
            specs: [
                "Orchestration des flux de production pour les installations intérieures de vente au détail.",
                "Évaluation des tôles, composites et joints de bois pour résoudre les charges structurelles.",
                "Maintien des entonnoirs d'acquisition commerciale pour les suites de présentation d'entreprise."
            ]
        },
        {
            date: "2013 - 2014",
            title: "Directeur de Design & Production",
            company: "MARKA DISEÑO Y PRODUCCIÓN",
            desc: "Création du département de conception interne, optimisation des délais de livraison et construction de réseaux de fabrication et de fournisseurs externes.",
            specs: [
                "Supervisé la conception de l'agencement des grandes expositions visuelles des grands magasins.",
                "Réduit les cycles de livraison des projets de 40%.",
                "Établi des critères de fonctionnement standard pour les fournisseurs de matériaux."
            ]
        }
    ]
};

// Skill specs datasets
const skillsData = {
    en: [
        { name: "Industrial", desc: "Product Development, Prototyping" },
        { name: "Architectural", desc: "Interior Logic, Spatial Planning" },
        { name: "Materiality", desc: "Metals, Polymers, Sustainable Woods" },
        { name: "Technical", desc: "Rhino, AutoCAD, 3D Max, Manufacturing Prep" },
        { name: "Consulting", desc: "Design Systems, Brand Integration" },
        { name: "Exhibition", desc: "Fair Stands, Retail Displays, Packaging Design" }
    ],
    fr: [
        { name: "Industriel", desc: "Développement de produits, Prototypage" },
        { name: "Architectural", desc: "Logique d'intérieur, Planification spatiale" },
        { name: "Matérialité", desc: "Métaux, Polymères, Bois durables" },
        { name: "Technique", desc: "Rhino, AutoCAD, 3D Max, Préparation de fabrication" },
        { name: "Conseil", desc: "Systèmes de design, Intégration de marque" },
        { name: "Exposition", desc: "Stands de foire, Présentoirs de vente, Design d'emballage" }
    ]
};

// Current Active Language
let activeLang = "en";

// App Initialization
document.addEventListener("DOMContentLoaded", () => {
    initLanguageSelector();
    initPortfolioFilters();
    initContactForm();
    initLightbox();
    initMobileNav();
    
    // Load Saved Language or Default
    const savedLang = localStorage.getItem("portfolioLanguage") || "en";
    setLanguage(savedLang);
});

/* ==========================================================================
   Language Translation & UI Update Controller
   ========================================================================== */
function initLanguageSelector() {
    const btnEn = document.getElementById("lang-en");
    const btnFr = document.getElementById("lang-fr");

    btnEn.addEventListener("click", () => setLanguage("en"));
    btnFr.addEventListener("click", () => setLanguage("fr"));
}

function setLanguage(lang) {
    activeLang = lang;
    localStorage.setItem("portfolioLanguage", lang);

    // Update active class on buttons
    document.getElementById("lang-en").classList.toggle("active", lang === "en");
    document.getElementById("lang-fr").classList.toggle("active", lang === "fr");

    // Translate Static HTML elements labeled with data-i18n
    const elements = document.querySelectorAll("[data-i18n]");
    elements.forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (uiTranslations[lang] && uiTranslations[lang][key]) {
            el.innerHTML = uiTranslations[lang][key];
        }
    });

    // Translate Form Input Placeholders
    const placeholderConfig = placeholderTranslations[lang];
    if (placeholderConfig) {
        document.getElementById("name").placeholder = placeholderConfig.name;
        document.getElementById("email").placeholder = placeholderConfig.email;
        document.getElementById("subject").placeholder = placeholderConfig.subject;
        document.getElementById("message").placeholder = placeholderConfig.message;
    }

    // Dynamic Elements Rendering
    renderFilterButtons();
    renderPortfolio("all");
    renderTimeline();
    renderSkillsGrid();
    
    // Reset lightbox if open to reflect language updates
    if (activeProject && lightbox.classList.contains("active")) {
        openLightbox(activeProject);
    }
}

function renderFilterButtons() {
    const container = document.getElementById("portfolio-filters");
    if (!container) return;

    // Keep active filter value if exists
    let activeFilter = "all";
    const currentActiveBtn = container.querySelector(".filter-btn.active");
    if (currentActiveBtn) {
        activeFilter = currentActiveBtn.getAttribute("data-filter");
    }

    const t = uiTranslations[activeLang];
    container.innerHTML = `
        <button class="filter-btn${activeFilter === 'all' ? ' active' : ''}" data-filter="all">${t.filter_all}</button>
        <button class="filter-btn${activeFilter === 'commercial' ? ' active' : ''}" data-filter="commercial">${t.filter_commercial}</button>
        <button class="filter-btn${activeFilter === 'interior' ? ' active' : ''}" data-filter="interior">${t.filter_interior}</button>
        <button class="filter-btn${activeFilter === 'pop' ? ' active' : ''}" data-filter="pop">${t.filter_pop}</button>
        <button class="filter-btn${activeFilter === 'furniture' ? ' active' : ''}" data-filter="furniture">${t.filter_furniture}</button>
    `;

    // Rebind filter buttons event listeners
    initPortfolioFilters();
}

function renderTimeline() {
    const container = document.getElementById("experience-timeline");
    if (!container) return;

    container.innerHTML = "";
    const list = timelineData[activeLang];
    const t = uiTranslations[activeLang];

    list.forEach((node, index) => {
        const nodeEl = document.createElement("div");
        nodeEl.className = `timeline-item`;

        const specsListHtml = node.specs.map(spec => `<li>${spec}</li>`).join("");

        nodeEl.innerHTML = `
            <div class="timeline-header">
                <h3 class="timeline-title">${node.title}</h3>
                <span class="timeline-date">${node.date}</span>
            </div>
            <div class="timeline-role">${node.company}</div>
            <div class="timeline-desc">
                <p style="margin-bottom:12px;">${node.desc}</p>
                <button class="timeline-btn">${t.btn_view_specs}</button>
                <div class="timeline-specs">
                    <ul style="padding-left:16px;">
                        ${specsListHtml}
                    </ul>
                </div>
            </div>
        `;
        container.appendChild(nodeEl);
    });

    initTimelineExpansion();
}

function renderSkillsGrid() {
    const container = document.getElementById("skills-grid");
    if (!container) return;

    container.innerHTML = "";
    const list = skillsData[activeLang];

    list.forEach(item => {
        const rowEl = document.createElement("div");
        rowEl.className = "skill-row";
        rowEl.innerHTML = `
            <span class="skill-name">${item.name}</span>
            <span class="skill-desc">${item.desc}</span>
        `;
        container.appendChild(rowEl);
    });
}

/* ==========================================================================
   Portfolio Rendering & Filtering
   ========================================================================== */
function renderPortfolio(filterCategory) {
    const grid = document.getElementById("portfolio-grid");
    if (!grid) return;
    grid.innerHTML = ""; // Clear existing grid items

    const filteredProjects = filterCategory === "all" 
        ? projectsData 
        : projectsData.filter(proj => proj.category === filterCategory);

    filteredProjects.forEach((project) => {
        const card = document.createElement("div");
        card.className = "project-card";
        card.setAttribute("data-id", project.id);
        
        const title = activeLang === "en" ? project.title_en : project.title_fr;
        const categoryLabel = project.category.toUpperCase();
        
        card.innerHTML = `
            <div class="project-img-wrapper">
                <img src="${project.image}" alt="${title}" class="project-image" loading="lazy">
            </div>
            <div class="project-card-info">
                <span class="project-category font-mono">&lt;${categoryLabel}&gt;</span>
                <h3>${title}</h3>
                <span class="more-spec-tag font-mono">[+] more_spec</span>
            </div>
        `;

        card.addEventListener("click", () => openLightbox(project));
        grid.appendChild(card);
    });
}

function initPortfolioFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");

    filterButtons.forEach(btn => {
        btn.replaceWith(btn.cloneNode(true)); // remove previous listeners
    });

    const newFilterButtons = document.querySelectorAll(".filter-btn");
    newFilterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            newFilterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const filterValue = btn.getAttribute("data-filter");
            renderPortfolio(filterValue);
        });
    });
}

/* ==========================================================================
   Lightbox / Project Spec Modal Logic
   ========================================================================== */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCat = document.getElementById("lightbox-cat");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxDesc = document.getElementById("lightbox-desc");
const lightboxSpecs = document.getElementById("lightbox-specs");
const lightboxClose = document.getElementById("lightbox-close");

let activeProject = null;
let activeSlideIndex = 0;

function initLightbox() {
    if (!lightbox) return;

    lightboxClose.addEventListener("click", closeLightbox);
    
    document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("active")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowRight") navigateCarousel(1);
        if (e.key === "ArrowLeft") navigateCarousel(-1);
    });

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Carousel buttons
    const prevBtn = document.createElement("button");
    prevBtn.className = "lang-btn prev-arrow";
    prevBtn.innerHTML = "&#x2039; PREV";
    prevBtn.style.position = "absolute";
    prevBtn.style.left = "20px";
    prevBtn.style.bottom = "20px";
    prevBtn.style.zIndex = "10";
    prevBtn.style.fontFamily = "var(--font-mono)";
    prevBtn.style.fontSize = "12px";
    prevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        navigateCarousel(-1);
    });

    const nextBtn = document.createElement("button");
    nextBtn.className = "lang-btn next-arrow";
    nextBtn.innerHTML = "NEXT &#x203A;";
    nextBtn.style.position = "absolute";
    nextBtn.style.right = "20px";
    nextBtn.style.bottom = "20px";
    nextBtn.style.zIndex = "10";
    nextBtn.style.fontFamily = "var(--font-mono)";
    nextBtn.style.fontSize = "12px";
    nextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        navigateCarousel(1);
    });

    const visualContainer = lightbox.querySelector(".lightbox-visual");
    visualContainer.style.position = "relative";
    visualContainer.appendChild(prevBtn);
    visualContainer.appendChild(nextBtn);
}

function openLightbox(project) {
    activeProject = project;
    activeSlideIndex = 0;
    
    lightboxCat.textContent = `<CAT_TYPE: ${project.category.toUpperCase()}>`;
    lightboxTitle.textContent = activeLang === "en" ? project.title_en : project.title_fr;
    lightboxDesc.textContent = activeLang === "en" ? project.description_en : project.description_fr;
    
    const t = uiTranslations[activeLang];
    const materials = activeLang === "en" ? project.specs.materials_en : project.specs.materials_fr;

    lightboxSpecs.innerHTML = `
        <div class="lightbox-spec-item">
            <span class="font-mono">${t.lightbox_scale}</span>
            <span>${project.specs.scale}</span>
        </div>
        <div class="lightbox-spec-item">
            <span class="font-mono">${t.lightbox_materials}</span>
            <span>${materials}</span>
        </div>
        <div class="lightbox-spec-item">
            <span class="font-mono">${t.lightbox_year}</span>
            <span>${project.specs.year}</span>
        </div>
        <div class="lightbox-spec-item">
            <span class="font-mono">${t.lightbox_client}</span>
            <span>${project.specs.client}</span>
        </div>
        <div class="lightbox-spec-item">
            <span class="font-mono">${t.lightbox_status}</span>
            <span>${t.lightbox_status_val}</span>
        </div>
    `;

    updateCarouselView();

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
    activeProject = null;
}

function navigateCarousel(direction) {
    if (!activeProject || !activeProject.gallery || activeProject.gallery.length <= 1) return;
    activeSlideIndex = (activeSlideIndex + direction + activeProject.gallery.length) % activeProject.gallery.length;
    updateCarouselView();
}

function updateCarouselView() {
    if (!activeProject) return;
    const gallery = activeProject.gallery || [activeProject.image];
    lightboxImg.src = gallery[activeSlideIndex];
}

/* ==========================================================================
   Timeline Node Expansion
   ========================================================================== */
function initTimelineExpansion() {
    const timelineButtons = document.querySelectorAll(".timeline-btn");
    const t = uiTranslations[activeLang];

    timelineButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const drawer = btn.nextElementSibling;
            const isExpanded = drawer.style.display === "block";
            
            if (isExpanded) {
                drawer.style.display = "none";
                btn.textContent = t.btn_view_specs;
            } else {
                drawer.style.display = "block";
                btn.textContent = t.btn_hide_specs;
            }
        });
    });
}

/* ==========================================================================
   Mobile Nav Toggle
   ========================================================================== */
function initMobileNav() {
    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");
    
    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            const isVisible = navLinks.style.display === "flex";
            if (isVisible) {
                navLinks.style.display = "none";
            } else {
                navLinks.style.display = "flex";
                navLinks.style.flexDirection = "column";
                navLinks.style.position = "absolute";
                navLinks.style.top = "80px";
                navLinks.style.left = "0";
                navLinks.style.width = "100%";
                navLinks.style.background = "var(--bg-color)";
                navLinks.style.padding = "24px";
                navLinks.style.borderBottom = "1px solid var(--structural-grey)";
                navLinks.style.gap = "20px";
            }
        });
    }
}

/* ==========================================================================
   Contact Form Transmit Simulator
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    const btnSubmit = document.getElementById("btn-submit");

    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const t = uiTranslations[activeLang];
        btnSubmit.disabled = true;
        btnSubmit.textContent = t.contact_sending;
        status.style.color = "var(--secondary-color)";
        status.textContent = "";

        setTimeout(() => {
            status.style.color = "#ba1a1a";
            status.textContent = t.contact_success;
            form.reset();
            btnSubmit.disabled = false;
            btnSubmit.textContent = t.form_submit_btn;
        }, 1500);
    });
}
