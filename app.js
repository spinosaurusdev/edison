/* ==========================================================================
   Edison Sanchez Static Web Portfolio - Interactive Scripts (Concept 3)
   ========================================================================== */

// Translations Data
const uiTranslations = {
    en: {
        nav_index: "Index",
        nav_milestones: "Milestones",
        nav_specs: "Specs",
        nav_contact: "Initiate Link",
        mode_glass: "Aero Glass",
        mode_wireframe: "Wireframe",
        hero_status: "<span class=\"pulse-dot\"></span> ACTIVE // CDMX_LOCATION",
        hero_title: "Shaping <span class=\"gradient-text\">Space</span>, Product & <span class=\"gradient-text\">Experience</span>.",
        hero_description: "Greetings, my name is Edison Sanchez. I'm an experienced and skilled Industrial Designer and Design Manager bringing an impetuous hunger to design quality, marketable products and spaces that exceed goals. Focus on commercial exhibits, interior remodeling, and POP design.",
        hero_btn_primary: "Discover Works",
        hero_btn_secondary: "Profile Story",
        hero_scale_tag: "SCALE",
        portfolio_title: "Design Index",
        portfolio_subtitle: "<INDEXED_WORKS>",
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
        skills_title: "Specifications",
        skills_subtitle: "<SKILLS_AND_ENG_PROPERTIES>",
        contact_title: "Establish Link",
        contact_subtitle: "<COMMUNICATION_PORTAL>",
        contact_lead: "Available for challenging design commissions, space planning consultancy, and permanent design leadership roles.",
        form_name_label: "SENDER_NAME",
        form_email_label: "SENDER_EMAIL",
        form_subject_label: "HEADER_SUBJECT",
        form_message_label: "TRANSMISSION_BODY",
        form_submit_btn: "Initiate Transmission",
        footer_copyright: "&copy; 2026 EDISON SANCHEZ. SYSTEM SECURED.",
        footer_status: "SYS_LINK: ACTIVE // PORT_8080 // VER_5.0",
        // Filters
        filter_all: "All Projects",
        filter_commercial: "Commercial & Retail",
        filter_interior: "Interior & Spaces",
        filter_pop: "POP & Displays",
        filter_furniture: "Furniture",
        // Dynamic Timeline buttons
        btn_view_specs: "[+] VIEW_SPECS",
        btn_hide_specs: "[-] HIDE_SPECS",
        // Lightbox properties
        lightbox_scale: "SCALE_PROPERTIES:",
        lightbox_materials: "RAW_MATERIALS:",
        lightbox_year: "ORIGIN_YEAR:",
        lightbox_client: "TARGET_CLIENT:",
        lightbox_status: "VERIFIED_STATUS:",
        lightbox_status_val: "COMPLETE // OK",
        // Contact alerts
        contact_sending: "ESTABLISHING LINK...",
        contact_success: "TRANSMISSION ESTABLISHED. RESUME SENT SUCCESFULLY."
    },
    fr: {
        nav_index: "Index",
        nav_milestones: "Jalons",
        nav_specs: "Specs",
        nav_contact: "Établir Liaison",
        mode_glass: "Aero Verre",
        mode_wireframe: "Filaire",
        hero_status: "<span class=\"pulse-dot\"></span> ACTIF // CDMX_LOCALISATION",
        hero_title: "Façonner l'<span class=\"gradient-text\">Espace</span>, le Produit & l'<span class=\"gradient-text\">Expérience</span>.",
        hero_description: "Bonjour, je m'appelle Edison Sanchez. Je suis un designer industriel et responsable de conception expérimenté et qualifié, animé d'un désir impétueux de concevoir des produits et des espaces de qualité et commercialisables qui dépassent les objectifs. Accent sur les expositions commerciales, l'aménagement intérieur et la conception de PLV.",
        hero_btn_primary: "Découvrir les Travaux",
        hero_btn_secondary: "Parcours Story",
        hero_scale_tag: "ÉCHELLE",
        portfolio_title: "Index des Designs",
        portfolio_subtitle: "<TRAVAUX_INDEXES>",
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
        contact_subtitle: "<PORTAIL_COMMUNICATION>",
        contact_lead: "Disponible pour des commissions de conception complexes, du conseil en aménagement de l'espace et des rôles permanents de direction de conception.",
        form_name_label: "NOM_EXPEDITEUR",
        form_email_label: "EMAIL_EXPEDITEUR",
        form_subject_label: "OBJET_ENTETE",
        form_message_label: "CORPS_TRANSMISSION",
        form_submit_btn: "Lancer la Transmission",
        footer_copyright: "&copy; 2026 EDISON SANCHEZ. SYSTÈME SÉCURISÉ.",
        footer_status: "SYS_LINK: CONNECTE // PORT_8080 // VER_5.0",
        // Filters
        filter_all: "Tous les Projets",
        filter_commercial: "Commercial & Vente",
        filter_interior: "Intérieurs & Espaces",
        filter_pop: "PLV & Présentoirs",
        filter_furniture: "Mobilier",
        // Dynamic Timeline buttons
        btn_view_specs: "[+] VOIR_DETAILS",
        btn_hide_specs: "[-] MASQUER_DETAILS",
        // Lightbox properties
        lightbox_scale: "PROPRIETES_ECHELLE:",
        lightbox_materials: "MATERIAUX_BRUTS:",
        lightbox_year: "ANNEE_ORIGINE:",
        lightbox_client: "CLIENT_CIBLE:",
        lightbox_status: "STATUT_VERIFIE:",
        lightbox_status_val: "COMPLETE // OK",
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

// Project Dataset (Real project links parsed from Edison's Coroflot profile)
const projectsData = [
    {
        id: "2330057",
        title_en: "Sabino Senior's Kitchen",
        title_fr: "Cuisine Ergonomique Sabino Senior",
        category: "interior",
        image: "images/2330057.png",
        description_en: "Bespoke kitchen design optimized for senior ergonomics, featuring specialized heights, pull-out storage shelves, structural anti-slip countertops, and a modern neutral aesthetic.",
        description_fr: "Conception de cuisine sur mesure optimisée pour l'ergonomie des seniors, avec des hauteurs adaptées, des étagères amovibles, des comptoirs antidérapants et une esthétique neutre et moderne.",
        specs: { scale: "1:20", materials_en: "Melamine wood, Quartz, Aluminum profiles", materials_fr: "Bois mélaminé, Quartz, Profilés aluminium", year: "2023", client: "Private Client" },
        gallery: [
            "images/PORTAFOLIO/sabino_senior/large_484522_0h_p4sohktjfxthbael0psuyd.png",
            "images/PORTAFOLIO/sabino_senior/large_484522_2ruwfqohk42xyu6mcx8rpdaf2.png",
            "images/PORTAFOLIO/sabino_senior/large_484522_4ny_a5dztkryu2vboxo4ne036.png",
            "images/PORTAFOLIO/sabino_senior/large_484522_dqymexxgc36yzednceu55hldv.png",
            "images/PORTAFOLIO/sabino_senior/large_484522_gicjyfmnffnwrqxqy92msaoxt.png",
            "images/PORTAFOLIO/sabino_senior/large_484522_jrqrdtnmjepqffovfqouxyihs.png",
            "images/PORTAFOLIO/sabino_senior/large_484522_ohb3hppt5ktpulooosjp6qktg.png",
            "images/PORTAFOLIO/sabino_senior/large_484522_qomoxnbkii4esvhadoeoykiut.png"
        ]
    },
    {
        id: "2250930",
        title_en: "Sabino's Kitchen",
        title_fr: "Cuisine Résidentielle Sabino",
        category: "interior",
        image: "images/2250930.jpg",
        description_en: "A highly-modern, space-efficient kitchen layout that prioritizes clean visual lines, handleless cabinet engineering, integrated appliances, and premium finishes.",
        description_fr: "Aménagement de cuisine moderne et compact qui met l'accent sur des lignes épurées, des placards sans poignée, des appareils intégrés et des finitions haut de gamme.",
        specs: { scale: "1:20", materials_en: "Gloss lacquer, Stainless steel, Quartzite", materials_fr: "Laque brillante, Acier inoxydable, Quartzite", year: "2022", client: "Private Client" },
        gallery: [
            "images/PORTAFOLIO/sabino_valentin/large_484522_07qatjlc2kvuh0dqoytxe6x6m.jpg",
            "images/PORTAFOLIO/sabino_valentin/large_484522_0nvfsonbyh7m6ufzztis0npmo.jpg",
            "images/PORTAFOLIO/sabino_valentin/large_484522_9uc0uxyiu9e4iho8umt0p_kv6.jpg",
            "images/PORTAFOLIO/sabino_valentin/large_484522_fnjurqvozzm_ygbndqtmvvhvl.jpg",
            "images/PORTAFOLIO/sabino_valentin/large_484522_gn9mssacs8knweg8z0us5cyai.jpg",
            "images/PORTAFOLIO/sabino_valentin/large_484522_tjjjadfnsdpmudn0ntiu6mytl.jpg",
            "images/PORTAFOLIO/sabino_valentin/large_484522_uqxascixqldl305swuuewtizb.jpg",
            "images/PORTAFOLIO/sabino_valentin/large_484522_uvmesigt2timffjujsjvjjsww.jpg",
            "images/PORTAFOLIO/sabino_valentin/large_484522_vsd6brb09hcfhzp8fagu8zq0t.jpg",
            "images/PORTAFOLIO/sabino_valentin/large_484522_xxgpujbimufolahmnqu2qxuou.jpg"
        ]
    },
    {
        id: "2251103",
        title_en: "ORURO 30",
        title_fr: "ORURO 30",
        category: "interior",
        image: "images/2251103.jpg",
        description_en: "Complete apartment layout design with space-saving custom joinery. Designed to enhance natural lighting and create functional separations in a compact urban home.",
        description_fr: "Conception complète de l'agencement d'un appartement avec menuiserie sur mesure. Conçu pour optimiser la lumière naturelle et délimiter les espaces.",
        specs: { scale: "1:50", materials_en: "Oak veneer, Steel frames, Drywall partitions", materials_fr: "Placage chêne, Cadres en acier, Cloisons sèches", year: "2021", client: "Residential Developer" },
        gallery: [
            "images/PORTAFOLIO/oruro-30/large_484522_542bjwbtev5pdsjyocgnylbgv.jpg",
            "images/PORTAFOLIO/oruro-30/large_484522_9s9o93_boz0o8ewupna6xndhf.jpg",
            "images/PORTAFOLIO/oruro-30/large_484522_fqmvdr5jix_yhwznohyngzzwq.jpg",
            "images/PORTAFOLIO/oruro-30/large_484522_hhqeql7ie_prfucwasskxb2xr.jpg",
            "images/PORTAFOLIO/oruro-30/large_484522_jfn3nzdi2rumlanga9fhh6jwj.jpg",
            "images/PORTAFOLIO/oruro-30/large_484522_jk3gmujtb00jq40qk6hxrcbpt.jpg",
            "images/PORTAFOLIO/oruro-30/large_484522_jwxchsgvsemwkjqjrwu6sgtzf.jpg",
            "images/PORTAFOLIO/oruro-30/large_484522_ndzkxi5ofkfdfj37xcyswb5jn.jpg",
            "images/PORTAFOLIO/oruro-30/large_484522_ntt98f0dliapnxhjavgocqf2i.jpg",
            "images/PORTAFOLIO/oruro-30/large_484522_tl0iznm37hipl889kwhdmbuo7.jpg",
            "images/PORTAFOLIO/oruro-30/large_484522_u8vwnmvaurm_f9jja6mwopo6d.jpg",
            "images/PORTAFOLIO/oruro-30/large_484522_yoyhjzwltw05pnqaaiun3wqdn.jpg"
        ]
    },
    {
        id: "2005255",
        title_en: "Rancho San Juan Kitchen",
        title_fr: "Cuisine de Luxe Rancho San Juan",
        category: "interior",
        image: "images/2005255.jpg",
        description_en: "Spacious luxury kitchen featuring a large central island, overhead architectural light beams, and custom walnut storage components.",
        description_fr: "Cuisine de luxe spacieuse dotée d'un grand îlot central, de poutres lumineuses architecturales au plafond et de rangements personnalisés en noyer.",
        specs: { scale: "1:25", materials_en: "Walnut wood, Marble countertops, LED channels", materials_fr: "Bois de noyer, Comptoirs en marbre, Profilés LED", year: "2020", client: "Private Residence" },
        gallery: [
            "images/PORTAFOLIO/san_juan/large_484522_8kapa7rw3sos_8o9dqarptlau.jpg",
            "images/PORTAFOLIO/san_juan/large_484522_8lc_cb4ahnkg3k773flagjbrz.jpg",
            "images/PORTAFOLIO/san_juan/large_484522_dne2z6j5uljzbmpp55bne8oed.jpg",
            "images/PORTAFOLIO/san_juan/large_484522_jvebh_mhzx9cp8kkwuhbhp0gn.jpg",
            "images/PORTAFOLIO/san_juan/large_484522_kutdue8rbdwnx0z0ag45bq00u.jpg",
            "images/PORTAFOLIO/san_juan/large_484522_msx8lssj3o3kkbozy0vsymmc_.jpg",
            "images/PORTAFOLIO/san_juan/large_484522_rg6liim_whqcldnwdvxatbmrs.jpg",
            "images/PORTAFOLIO/san_juan/large_484522_tjjrzzq_5rtmp4m5ceda4hsdx.jpg"
        ]
    },
    {
        id: "2006887",
        title_en: "Salama Apartment Remodeling I",
        title_fr: "Rénovation Appartement Salama I",
        category: "interior",
        image: "images/PORTAFOLIO/salama/large_484522_ibfal9cdczq9a73_zz775tjmd.jpg",
        description_en: "Residential interior remodeling focusing on open-concept layout flow, custom carpentry, and warm modern lighting design.",
        description_fr: "Rénovation d'intérieur résidentiel mettant l'accent sur un plan ouvert, de la menuiserie personnalisée et un éclairage chaleureux.",
        specs: { scale: "1:50", materials_en: "Travertine marble, Walnut veneer, Brass details", materials_fr: "Marbre travertin, Placage noyer, Détails en laiton", year: "2020", client: "Private Client" },
        gallery: [
            "images/PORTAFOLIO/salama/large_484522_ibfal9cdczq9a73_zz775tjmd.jpg",
            "images/PORTAFOLIO/salama/large_484522_0khwvxkvootvby6gntw4hagse.jpg",
            "images/PORTAFOLIO/salama/large_484522_borvnowoljwtolinqnk4yom_j.jpg",
            "images/PORTAFOLIO/salama/large_484522_nqmj9d3c5qu5u2rch8nik2eup.jpg",
            "images/PORTAFOLIO/salama/large_484522_pok8jh_eaprdmsihorazalrbz.jpg",
            "images/PORTAFOLIO/salama/large_484522_tlz4tj3zjxdnupmvnipsfpmfs.jpg",
            "images/PORTAFOLIO/salama/large_484522_yeia8bbt8sdda0edsrxhkhozm.jpg"
        ]
    },
    {
        id: "2006888",
        title_en: "Salama Apartment Remodeling II",
        title_fr: "Rénovation Appartement Salama II",
        category: "interior",
        image: "images/PORTAFOLIO/salama-2/large_484522_tiq4ieihr497fxsv07dgo0olq.jpg",
        description_en: "Modern spatial configuration featuring custom divider panels and integrated storage solutions to maximize functional areas.",
        description_fr: "Rénovation spatiale contemporaine avec des cloisons séparatrices sur mesure et des solutions de rangement intégrées pour maximiser l'espace.",
        specs: { scale: "1:50", materials_en: "Oak, Steel plates, Lacquered MDF", materials_fr: "Chêne, Plaques d'acier, MDF laqué", year: "2021", client: "Private Client" },
        gallery: [
            "images/PORTAFOLIO/salama-2/large_484522_tiq4ieihr497fxsv07dgo0olq.jpg",
            "images/PORTAFOLIO/salama-2/large_484522_5trkp3zlc7tn5656firjkqve3.jpg",
            "images/PORTAFOLIO/salama-2/large_484522_6lh_nzgu_litg3gewa8xnuwal.jpg",
            "images/PORTAFOLIO/salama-2/large_484522_dymqsqeh_el3xtimidt4t45li.jpg",
            "images/PORTAFOLIO/salama-2/large_484522_tsittlngczodidhslplx_7yr2.jpg",
            "images/PORTAFOLIO/salama-2/large_484522_tuvyoiipgoedmadcyycfyurxz.jpg",
            "images/PORTAFOLIO/salama-2/large_484522_txvg8olgapwz3_ztvgniqesd5.jpg",
            "images/PORTAFOLIO/salama-2/large_484522_wvxourqmfjxrdr7lejxs_xi2t.jpg"
        ]
    },
    {
        id: "2006889",
        title_en: "Salama Apartment Remodeling III",
        title_fr: "Rénovation Appartement Salama III",
        category: "interior",
        image: "images/PORTAFOLIO/salama-3/large_484522_lf6er32fysgluzyytzw3jem78.jpg",
        description_en: "Bathroom and utility space optimization, incorporating ergonomic cabinetry and water-resistant materials.",
        description_fr: "Optimisation de la salle de bain et de la buanderie, avec l'installation de placards ergonomiques et de matériaux résistants à l'humidité.",
        specs: { scale: "1:25", materials_en: "Granite, Water-resistant melamine, Matte black fixtures", materials_fr: "Granite, Mélaminé hydrofuge, Robinetterie noir mat", year: "2021", client: "Private Client" },
        gallery: [
            "images/PORTAFOLIO/salama-3/large_484522_lf6er32fysgluzyytzw3jem78.jpg",
            "images/PORTAFOLIO/salama-3/large_484522_7bcdeskxm2ie0fmysas8qebml.jpg",
            "images/PORTAFOLIO/salama-3/large_484522_apuoy6glc7vxdhsh7aqnzprlv.jpg",
            "images/PORTAFOLIO/salama-3/large_484522_pmidqv2wfitw9fm8dw2flfsfj.jpg",
            "images/PORTAFOLIO/salama-3/large_484522_qq9k4sgftodg8tahwrb4enwqw.jpg",
            "images/PORTAFOLIO/salama-3/large_484522_yqobotfixlgag632yny4q6jbf.jpg",
            "images/PORTAFOLIO/salama-3/large_484522__i5lxkqr0hfbda6mwvvzczohu.jpg"
        ]
    },
    {
        id: "2006890",
        title_en: "Sayavedra Residence Design",
        title_fr: "Rénovation Résidence Sayavedra",
        category: "interior",
        image: "images/PORTAFOLIO/sayavedra/large_484522_ztg2veewd5najd_gdfack9ohx.jpg",
        description_en: "High-end residential renovation of a multi-story home, emphasizing geometric elegance, spatial hierarchy, and premium material integration.",
        description_fr: "Rénovation résidentielle haut de gamme d'une maison à étages. Met en valeur la géométrie, la hiérarchie de l'espace et les matériaux nobles.",
        specs: { scale: "1:75", materials_en: "Hardwood oak, Polished marble, Steel beams", materials_fr: "Bois de chêne massif, Marbre poli, Poutres en acier", year: "2022", client: "Private Client" },
        gallery: [
            "images/PORTAFOLIO/sayavedra/large_484522_ztg2veewd5najd_gdfack9ohx.jpg",
            "images/PORTAFOLIO/sayavedra/large_484522_6krgi3zpgbtxo2hl8qmvtmkbw.jpg",
            "images/PORTAFOLIO/sayavedra/large_484522_84h0wkfk23_p9wwyp5mhoee0n.jpg",
            "images/PORTAFOLIO/sayavedra/large_484522_8kydytrsyt9gkjf7kxny5qziv.jpg",
            "images/PORTAFOLIO/sayavedra/large_484522_dildvhujccvavcowdyzgltpcv.jpg",
            "images/PORTAFOLIO/sayavedra/large_484522_hs358_2vdiwiexxccvms9jpwx.jpg",
            "images/PORTAFOLIO/sayavedra/large_484522_ktwqtph4dqrnsqtlchbixu08g.jpg",
            "images/PORTAFOLIO/sayavedra/large_484522_lh8hx4himg4tqvltcob79uprl (1).jpg",
            "images/PORTAFOLIO/sayavedra/large_484522_oplpn63q6w4pb9_opkcp6fbuf.jpg",
            "images/PORTAFOLIO/sayavedra/large_484522_xlfcggcq8wkethkp9abe6l0xw.jpg",
            "images/PORTAFOLIO/sayavedra/large_484522_xmdindw8mncmejo39womklowl.jpg",
            "images/PORTAFOLIO/sayavedra/large_484522_zgdr9qzwjv3iukxth5akd3omf.jpg"
        ]
    },
    {
        id: "2005369",
        title_en: "Real La Viga Motel Remodeling",
        title_fr: "Rénovation du Motel Real La Viga",
        category: "interior",
        image: "images/2005369.jpg",
        description_en: "Interior design and space planning for hospitality remodeling. Heavy focus on custom wall panels, dynamic lighting, and wear-resistant commercial fabrics.",
        description_fr: "Design d'intérieur et planification de l'espace pour la rénovation hôtelière. Focus sur les panneaux muraux sur mesure, l'éclairage et les tissus résistants.",
        specs: { scale: "1:100", materials_en: "Leatherette panels, MDF veneer, RGB LED lighting", materials_fr: "Panneaux simili-cuir, Placage MDF, Éclairage LED RGB", year: "2019", client: "Motel Real La Viga" },
        gallery: [
            "images/PORTAFOLIO/motel/large_484522_0huio5ycfyltmrknq3kalc4gi.jpg",
            "images/PORTAFOLIO/motel/large_484522_7igcskgftdfhvxa_6qo3biqyv.jpg",
            "images/PORTAFOLIO/motel/large_484522_7rqkst0hgquxofquxbm9yogu_.jpg",
            "images/PORTAFOLIO/motel/large_484522_fkr0webxyv3z0nlo_bfuu4wcb.jpg",
            "images/PORTAFOLIO/motel/large_484522_i6rfptf9oxyqmkv0gzjzdiqoj.jpg",
            "images/PORTAFOLIO/motel/large_484522_ktbcjrknskq8dqpmcplqbf4ry.jpg",
            "images/PORTAFOLIO/motel/large_484522_lxn5xqwvafncsutwvq2d9owuw.jpg",
            "images/PORTAFOLIO/motel/large_484522_mrskzddefq7xmkabbytaxtkl0.jpg",
            "images/PORTAFOLIO/motel/large_484522_mugo4ts_3_kih8pqgam7egvrb.jpg",
            "images/PORTAFOLIO/motel/large_484522_qpizayq__me3rewm4ndkghljj.jpg",
            "images/PORTAFOLIO/motel/large_484522_qwm6scbmep5_xkk8ihhpsdd3n.jpg",
            "images/PORTAFOLIO/motel/large_484522_ybr3mc3gl_ns9xyc6lckhtjek.jpg",
            "images/PORTAFOLIO/motel/large_484522__gy3rwdruhzpkeg6kisy7w35r.jpg"
        ]
    },
    {
        id: "2251122",
        title_en: "TV Wall Unit",
        title_fr: "Meuble Mural TV",
        category: "furniture",
        image: "images/2251122.jpg",
        description_en: "Bespoke media center featuring geometric shelf grids, hidden cable routing channels, and floating mounting mechanics.",
        description_fr: "Centre multimédia sur mesure doté de grilles d'étagères géométriques, de passages de câbles cachés et d'un système de montage mural suspendu.",
        specs: { scale: "1:10", materials_en: "MDF Lacquered, LED strips, Steel brackets", materials_fr: "MDF laqué, Rubans LED, Supports en acier", year: "2022", client: "Bespoke Furniture Line" },
        gallery: [
            "images/PORTAFOLIO/tv_wall/large_484522_jpz9jfaj_hb5ajqngyxg5ty4b.jpg",
            "images/PORTAFOLIO/tv_wall/large_484522_up823tuzkcnjyupoo4kfcfeuw.jpg",
            "images/PORTAFOLIO/tv_wall/large_484522__h7qkynpruelgi057ik6fntca.jpg"
        ]
    },
    {
        id: "2006886",
        title_en: "Laguna De Mayran 166 Walk-In Closet",
        title_fr: "Dressing Laguna De Mayran 166",
        category: "furniture",
        image: "images/2006886.jpg",
        description_en: "Spacious modular wardrobe layout featuring dynamic organizing divisions, integrated sensor-activated LED lighting, and pull-out trays.",
        description_fr: "Grand dressing modulaire avec divisions intérieures dynamiques, éclairage LED intégré activé par capteur et tiroirs coulissants.",
        specs: { scale: "1:20", materials_en: "Textured laminate, Tempered glass, Aluminum rods", materials_fr: "Stratifié texturé, Verre trempé, Tringles en aluminium", year: "2019", client: "Residential Client" },
        gallery: [
            "images/PORTAFOLIO/laguna_de_mayran/large_484522_6bgqtyehifiiqrr3g_04mi9aj.jpg",
            "images/PORTAFOLIO/laguna_de_mayran/large_484522_8hj_hktnpugfptvpkozbzsvmd.jpg",
            "images/PORTAFOLIO/laguna_de_mayran/large_484522_8jiabzmgzwt7wv4fbamtmg9lv.jpg",
            "images/PORTAFOLIO/laguna_de_mayran/large_484522_aqfrjhlfa5ymo073u7qxp_55i.jpg",
            "images/PORTAFOLIO/laguna_de_mayran/large_484522_cfcdj2wdxcogqq0fktxhd8swz.jpg",
            "images/PORTAFOLIO/laguna_de_mayran/large_484522_cxycatm_ixq4w3rj4lycze3j7.jpg",
            "images/PORTAFOLIO/laguna_de_mayran/large_484522_dtlqtbq0ltik9y5qkwkdthogs.jpg",
            "images/PORTAFOLIO/laguna_de_mayran/large_484522_foc6dyacstfe8weozqrdeyo_n.jpg",
            "images/PORTAFOLIO/laguna_de_mayran/large_484522_hb_ccghzoiq900giyxynbsljx.jpg",
            "images/PORTAFOLIO/laguna_de_mayran/large_484522_mevxjhth7n8fddb4smaq8gzu0 (1).jpg",
            "images/PORTAFOLIO/laguna_de_mayran/large_484522_qvflf_7il2domq20k90tiryrl.jpg",
            "images/PORTAFOLIO/laguna_de_mayran/large_484522_w70ywm_pgpzrhg430q4gjtdgj.jpg",
            "images/PORTAFOLIO/laguna_de_mayran/large_484522_x7fzea9gfo8o74_sfzlbez9_4.jpg",
            "images/PORTAFOLIO/laguna_de_mayran/large_484522__knexepy6wp4arqbtdwsqderg.jpg"
        ]
    },
    {
        id: "2005381",
        title_en: "C-Logistics Tepotzotlán Office Design",
        title_fr: "Bureaux C-Logistics Tepotzotlán",
        category: "commercial",
        image: "images/2005381.jpg",
        description_en: "Corporate workspace design emphasizing collaboration, acoustic comfort, and clean architectural division of workspace operations.",
        description_fr: "Conception de bureaux d'entreprise axée sur la collaboration, le confort acoustique et une division géométrique nette des opérations de l'espace.",
        specs: { scale: "1:100", materials_en: "Glass walls, Acoustic ceiling tiles, Aluminum panels", materials_fr: "Murs vitrés, Dalles de plafond acoustiques, Panneaux alu", year: "2019", client: "C-Logistics México" },
        gallery: [
            "images/PORTAFOLIO/clogistic_tepoztlan/large_484522_caahev5uzowk_b3f9t_sqsyxb.jpg",
            "images/PORTAFOLIO/clogistic_tepoztlan/large_484522_cyc7u6uou8gdburpqvp8yhv0f.jpg",
            "images/PORTAFOLIO/clogistic_tepoztlan/large_484522_gzo63ru7rwr_yk9v0yhqxhg3s.jpg",
            "images/PORTAFOLIO/clogistic_tepoztlan/large_484522_h7rnl3xmjjhyzdp_0xwan3mm4.jpg",
            "images/PORTAFOLIO/clogistic_tepoztlan/large_484522_hzwjxtr_tiz7meipgheyromq6.jpg",
            "images/PORTAFOLIO/clogistic_tepoztlan/large_484522_igzh82loqoucp6egh7y49ovkk.jpg",
            "images/PORTAFOLIO/clogistic_tepoztlan/large_484522_lrxuixw7jka38khwvsezac4vb.jpg",
            "images/PORTAFOLIO/clogistic_tepoztlan/large_484522_nnn2pln7ql_hooipjfugvb7cn.jpg",
            "images/PORTAFOLIO/clogistic_tepoztlan/large_484522_qlejqwshtxekv7sfobglzcgot.jpg",
            "images/PORTAFOLIO/clogistic_tepoztlan/large_484522_ramn_kfil89zdyukuzqcg6zdo.jpg",
            "images/PORTAFOLIO/clogistic_tepoztlan/large_484522_vszdhkmm2fcpoiiv6dwlnc5vi.jpg",
            "images/PORTAFOLIO/clogistic_tepoztlan/large_484522_xdhloqcvukgckwpyddyeux70w.jpg",
            "images/PORTAFOLIO/clogistic_tepoztlan/large_484522_yhg2wvitu8jkxt0yxtiycvbds.jpg",
            "images/PORTAFOLIO/clogistic_tepoztlan/large_484522_z0yjw_0jatimjxphv2ve3uhvz.jpg"
        ]
    },
    {
        id: "2005383",
        title_en: "C-Logistics San Jerónimo Office",
        category: "commercial",
        title_fr: "Bureaux C-Logistics San Jerónimo",
        image: "images/2005383.jpg",
        description_en: "Executive office design focused on custom glass panels, clean geometric executive tables, and comfortable seating layouts.",
        description_fr: "Conception de bureaux de direction axée sur des panneaux de verre sur mesure, des tables géométriques et des sièges ergonomiques.",
        specs: { scale: "1:50", materials_en: "Tempered glass, Polished steel, Oak veneer", materials_fr: "Verre trempé, Acier poli, Placage de chêne", year: "2019", client: "C-Logistics México" },
        gallery: [
            "images/PORTAFOLIO/clogistics_sanjeronimo/large_484522_2gwlpqmju7mfhvwdj_b8dzb9x.jpg",
            "images/PORTAFOLIO/clogistics_sanjeronimo/large_484522_3g4nigythpzsefyrwiuxzhn7g.jpg",
            "images/PORTAFOLIO/clogistics_sanjeronimo/large_484522_aveqcas53obqamsavlfda6xnq.jpg",
            "images/PORTAFOLIO/clogistics_sanjeronimo/large_484522_by4utphqgqqdfemnxlvy3vnvy.jpg",
            "images/PORTAFOLIO/clogistics_sanjeronimo/large_484522_eachcjriojohadia8gfegxspc.jpg",
            "images/PORTAFOLIO/clogistics_sanjeronimo/large_484522_eqnqdk2fx3dxpccivtznsg7du.jpg",
            "images/PORTAFOLIO/clogistics_sanjeronimo/large_484522_h75m9_voqzdvcidkeoxwm58rd.jpg",
            "images/PORTAFOLIO/clogistics_sanjeronimo/large_484522_hxygy63xmluphyw64p7uzv5x_.jpg",
            "images/PORTAFOLIO/clogistics_sanjeronimo/large_484522_kh5fdcmgciwdy7nec4cntrcjl.jpg",
            "images/PORTAFOLIO/clogistics_sanjeronimo/large_484522_mklkexuferitisabog6iwi6u_.jpg",
            "images/PORTAFOLIO/clogistics_sanjeronimo/large_484522_pe5xok8ovqpaxtgzyi69_sgsu.jpg",
            "images/PORTAFOLIO/clogistics_sanjeronimo/large_484522_yodbvquhyjmyadq8qprmsyaeo.jpg"
        ]
    },
    {
        id: "1023389",
        title_en: "Falabella Hayuelos Exhibit",
        title_fr: "Stand d'Exposition Falabella Hayuelos",
        category: "commercial",
        image: "images/1023389.jpg",
        description_en: "Large retail exhibition display designed for the Hayuelos branch. Built with modular pieces to allow quick setup and teardown, maintaining high-impact brand visibility.",
        description_fr: "Grand présentoir d'exposition de détail conçu pour la succursale de Hayuelos. Conçu de manière modulaire pour un montage rapide.",
        specs: { scale: "1:20", materials_en: "MDF structure, Acrylic, High-resolution print wrap", materials_fr: "Structure MDF, Acrylique, Habillage imprimé haute res.", year: "2013", client: "Falabella Colombia" },
        gallery: [
            "images/PORTAFOLIO/fallabella/large_484522_aB2L6o6xlSXNKgwrRkFsY2ICL.jpg",
            "images/PORTAFOLIO/fallabella/large_484522_aGyhLDZl3QFCrosHaUe4xqvSn.jpg",
            "images/PORTAFOLIO/fallabella/large_484522_gSXtuZd5C2PJsZ0cxNliSIFt_.jpg",
            "images/PORTAFOLIO/fallabella/large_484522_kvw_OxpYZZ7nTP3mABuB_4f_m.jpg",
            "images/PORTAFOLIO/fallabella/large_484522_LHSqgybDem3JgFlHr4nbsA6rt.jpg",
            "images/PORTAFOLIO/fallabella/large_484522_WOU9bgNYfbCLgAqqhT3Ij8c_k.jpg",
            "images/PORTAFOLIO/fallabella/large_484522_Z872Q_S7IMfy5sBZoDlucqWvY.jpg"
        ]
    },
     {
        id: "2251155",
        title_en: "100 Years Furniture Prototype",
        title_fr: "Prototype Mobilier 100 Ans",
        category: "furniture",
        image: "images/2251155.jpg",
        description_en: "Concept furniture design exploring structural longevity. Engineered to stand the test of time through robust joints, modular replacement options, and solid hardwood elements.",
        description_fr: "Concept de mobilier explorant la longévité structurelle. Conçu pour durer grâce à des joints robustes, des pièces modulaires remplaçables et du bois massif.",
        specs: { scale: "1:5", materials_en: "Solid ash wood, Brass fasteners, Vegetable oil finish", materials_fr: "Bois de frêne massif, Attaches en laiton, Fini à l'huile végétale", year: "2022", client: "Exhibition Entry" },
        gallery: [
            "images/2251155.jpg",
            "images/20211224_145957.jpg",
            "images/20211224_150012.jpg",
            "images/20211224_150030.jpg",
            "images/20211224_150039.jpg",
            "images/20211224_150118.jpg",
            "images/20211224_150215.jpg"
        ]
    },
     {
        id: "1022271",
        title_en: "LG Smart Zone Exhibit",
        title_fr: "Zone d'Exposition LG Smart Zone",
        category: "pop",
        image: "images/1022271.jpg",
        description_en: "Interactive brand display zone engineered for department stores. Integrates electronic screens, hidden security wireways, and glowing acrylic brand backlights.",
        description_fr: "Espace d'exposition interactif développé pour les grands magasins. Intègre des écrans, des câbles cachés et des rétroéclairages en acrylique.",
        specs: { scale: "1:15", materials_en: "Gloss laminate, Translucent acrylic, LED lights", materials_fr: "Stratifié brillant, Acrylique translucide, Éclairage LED", year: "2012", client: "LG Electronics" },
        gallery: [
            "images/PORTAFOLIO/lg/large_484522_baUVwLdu6uoHEV5l3vRpwZNLO.jpg",
            "images/PORTAFOLIO/lg/large_484522_erNowRTbkeAJEA8xaTGUTzk4N.jpg",
            "images/PORTAFOLIO/lg/large_484522_wTdvXVUupQFAEjox4mERJKTtY.jpg"
        ]
    },
    {
        id: "1023390",
        title_en: "Toshiba Commercial Exhibition Stand",
        title_fr: "Stand de Salon Commercial Toshiba",
        category: "commercial",
        image: "images/PORTAFOLIO/toshiba/large_484522_8jp7_zqg5axmztk0okwqp3zip.jpg",
        description_en: "Large-scale interactive brand booth designed for consumer electronics trade shows, featuring integrated video walls and product demo desks.",
        description_fr: "Grand stand de marque interactif conçu pour les salons d'électronique grand public. Intègre des murs d'écrans et des bureaux de démonstration.",
        specs: { scale: "1:25", materials_en: "Aluminum truss structures, Plexiglass, LED screens", materials_fr: "Structures d'aluminium, Plexiglass, Écrans LED", year: "2013", client: "Toshiba México" },
        gallery: [
            "images/PORTAFOLIO/toshiba/large_484522_8jp7_zqg5axmztk0okwqp3zip.jpg",
            "images/PORTAFOLIO/toshiba/large_484522_aefmunjwgx3yevdsdctojsgul.jpg",
            "images/PORTAFOLIO/toshiba/large_484522_bxyise9o08thrituijj84flve.jpg",
            "images/PORTAFOLIO/toshiba/large_484522_ipxe223iy_wk9qzmhhothoj8y.jpg",
            "images/PORTAFOLIO/toshiba/large_484522_xvxxosdyf0etr6b0hmrr3h84r.jpg"
        ]
    },
    {
        id: "1079679",
        title_en: "Diletto Cafe Coffee Cup Box",
        title_fr: "Présentoir de Tasses Diletto Café",
        category: "pop",
        image: "images/1079679.jpg",
        description_en: "Custom point-of-sale display stand designed for coffee cups, shaped visually like an oversized branding box to increase retail shelf presence.",
        description_fr: "Présentoir de point de vente personnalisé conçu pour les tasses à café, en forme de boîte géante pour optimiser l'impact visuel.",
        specs: { scale: "1:2", materials_en: "Cardboard, Vacuum-formed plastic, Offset print", materials_fr: "Carton, Plastique thermoformé, Impression offset", year: "2014", client: "Diletto Café" },
        gallery: [
            "images/PORTAFOLIO/diletto/484522_a97kqwijuuplxeqcmeiznvkzl.jpg",
            "images/PORTAFOLIO/diletto/484522_br8lva7jhxqri7kzo8fibqlx2.jpg",
            "images/PORTAFOLIO/diletto/484522_ih8x4ae2ktmlrrhkwd4e8g4i_.jpg",
            "images/PORTAFOLIO/diletto/484522_pwl6vejfg95cnfr2pra53mdw_.jpg",
            "images/PORTAFOLIO/diletto/484522_rdyhlqaxzjxgqbgavwdva4bzz.jpg",
            "images/PORTAFOLIO/diletto/484522_zpnesetrruy30rakh9tg48f93.jpg"
        ]
    },
    {
        id: "1022381",
        title_en: "Coca Cola London 2012 Display",
        title_fr: "Présentoir Coca Cola Londres 2012",
        category: "pop",
        image: "images/1022381.jpg",
        description_en: "Limited edition promotional stand designed for Coca Cola's sponsorship campaign of the London 2012 Olympic Games.",
        description_fr: "Présentoir promotionnel en édition limitée conçu pour la campagne de parrainage de Coca-Cola lors des Jeux Olympiques de Londres 2012.",
        specs: { scale: "1:10", materials_en: "Corrugated board, Styrene header, Plastic hooks", materials_fr: "Carton ondulé, En-tête en styrène, Crochets en plastique", year: "2012", client: "The Coca-Cola Company" },
        gallery: [
            "images/PORTAFOLIO/coca-cola-floorstand/large_484522_edmmmlmla_0lrahcc8utbjsah.jpg",
            "images/PORTAFOLIO/coca-cola-floorstand/large_484522_fphbr499jpvo2l8armeic5vyu.jpg",
            "images/PORTAFOLIO/coca-cola-floorstand/large_484522_frv07v7roi4qjsdncaiprjntb.jpg",
            "images/PORTAFOLIO/coca-cola-floorstand/large_484522_fw6tkdbd4a26exyehekcvwx2_.jpg",
            "images/PORTAFOLIO/coca-cola-floorstand/large_484522_glfddov_wwzpvuninat9df976.jpg",
            "images/PORTAFOLIO/coca-cola-floorstand/large_484522_iun30t2oyunuikobk2l6vpgxz.jpg",
            "images/PORTAFOLIO/coca-cola-floorstand/large_484522_nrfapgrl7crulm9ixeh4datmm.jpg",
            "images/PORTAFOLIO/coca-cola-floorstand/large_484522_ygfoz05bpgujqqtc2qjsu37z8.jpg"
        ]
    },
    {
        id: "1022406",
        title_en: "Coca Cola 3x3 & 4x4 Exhibit Display",
        title_fr: "Stand d'Exposition Coca Cola 3x3 & 4x4",
        category: "commercial",
        image: "images/1022406.jpg",
        description_en: "Modular exhibition stand designed to scale from 3x3 meters to 4x4 meters, featuring quick-locking aluminum joints and tension fabric prints.",
        description_fr: "Stand d'exposition modulaire extensible de 3x3m à 4x4m, doté de raccords d'aluminium autobloquants et de toiles tendues imprimées.",
        specs: { scale: "1:20", materials_en: "Aluminum profile extrusion, Stretch polyester fabric", materials_fr: "Profilés d'aluminium extrudé, Toile polyester extensible", year: "2012", client: "The Coca-Cola Company" },
        gallery: [
            "images/PORTAFOLIO/coca-cola/large_484522_67p0PRlmzRr4a7DOh3hhJqt94.jpg",
            "images/PORTAFOLIO/coca-cola/large_484522_AJRBKVWGA77s3I9CEv4_PCH8r.jpg",
            "images/PORTAFOLIO/coca-cola/large_484522_HD4e3NfIyjVYVFntgsa3ihTBK.jpg",
            "images/PORTAFOLIO/coca-cola/large_484522_sajeesaRZ99Ro8d_trtQSI6W5.jpg",
            "images/PORTAFOLIO/coca-cola/large_484522_YsSkcVo7OG2YKTl9FVsrjb8V_.jpg"
        ]
    },
    {
        id: "1548216",
        title_en: "Panasonic Wearable Camera Concept",
        title_fr: "Concept Caméra Portative Panasonic",
        category: "pop",
        image: "images/1548216.jpg",
        description_en: "Industrial design concept exploring user ergonomics, waterproofing, and quick-attach helmet mounts for outdoor recording cameras.",
        description_fr: "Concept de design industriel étudiant l'ergonomie, l'étanchéité et les fixations rapides sur casque pour caméra de sport.",
        specs: { scale: "1:1", materials_en: "ABS plastic, Silicon grips, Polycarbonate lens shell", materials_fr: "Plastique ABS, Poignées silicone, Lentille polycarbonate", year: "2013", client: "Concept study" },
        gallery: [
            "images/PORTAFOLIO/panasonic-camera/large_484522_6iawybriqdavplqr6opbjszfj.jpg",
            "images/PORTAFOLIO/panasonic-camera/large_484522_ap4eo9y0oko06mr5u4cbhtpjq.jpg",
            "images/PORTAFOLIO/panasonic-camera/large_484522_icq2jfevrlvdgdcezpwxxc24v.jpg",
            "images/PORTAFOLIO/panasonic-camera/large_484522_uxntvqljdmgzxc2fkcbm9x_mc.jpg",
            "images/PORTAFOLIO/panasonic-camera/large_484522_vlooece77iejojhtqykiqgbrh.jpg"
        ]
    },
    {
        id: "1548219",
        title_en: "Electrolux Itinerant Furniture",
        title_fr: "Stand Mobile Événementiel Electrolux",
        category: "commercial",
        image: "images/1548219.jpg",
        description_en: "Mobile demonstration unit built for active live-cooking displays. Features wheels, fold-down prep tables, and fully functional induction burners.",
        description_fr: "Unité de démonstration mobile conçue pour le live-cooking. Comprend des roues, des plateaux rabattables et des plaques à induction.",
        specs: { scale: "1:10", materials_en: "Stainless steel framing, Solid wood table, Heavy caster wheels", materials_fr: "Châssis acier inox, Plateau en bois massif, Roues pivotantes", year: "2014", client: "Electrolux" },
        gallery: [
            "images/PORTAFOLIO/electrolux-stand/large_484522_cxilwrhxo96_zlsoh7sd__fdo.jpg",
            "images/PORTAFOLIO/electrolux-stand/large_484522_h7fp_hgugwlsj92amrtjqyz0k.jpg",
            "images/PORTAFOLIO/electrolux-stand/large_484522_i2wtfh0ljb3235x8yc8rohe3h.jpg",
            "images/PORTAFOLIO/electrolux-stand/large_484522_qhv38xgvrzijorotanfbjjq2x.jpg",
            "images/PORTAFOLIO/electrolux-stand/large_484522_r5e3gvrgyolhq_y8jnqgari8k.jpg",
            "images/PORTAFOLIO/electrolux-stand/large_484522_sft85fvvm0pojz857vqvglxlb.jpg",
            "images/PORTAFOLIO/electrolux-stand/large_484522_wckflcwtkqtnmrrkkzcto70ao.jpg"
        ]
    },
    {
        id: "1548220",
        title_en: "Electrolux Retail Accessories",
        title_fr: "Présentoirs Accessoires Electrolux",
        category: "commercial",
        image: "images/PORTAFOLIO/accesories-electrolux/large_484522_oookl_uxqvyjrlle_pv8ybohh.jpg",
        description_en: "Custom retail accessory display cases designed for Electrolux premium appliances. Features high-quality materials and integrated branding.",
        description_fr: "Présentoirs d'accessoires sur mesure conçus pour la gamme d'appareils haut de gamme Electrolux. Finitions soignées et logo intégré.",
        specs: { scale: "1:10", materials_en: "Acrylic, Steel, Painted MDF", materials_fr: "Acrylique, Acier, MDF peint", year: "2014", client: "Electrolux" },
        gallery: [
            "images/PORTAFOLIO/accesories-electrolux/large_484522_oookl_uxqvyjrlle_pv8ybohh.jpg",
            "images/PORTAFOLIO/accesories-electrolux/large_484522_wytqvkwtd26hfuuw2dgq2pdfp.jpg",
            "images/PORTAFOLIO/accesories-electrolux/large_484522_xahnlsbrm7u8be0q9jupfknh5.jpg",
            "images/PORTAFOLIO/accesories-electrolux/large_484522_xiioaxk5h43rsryyru87lujag.jpg"
        ]
    },
    {
        id: "1022382",
        title_en: "Coca Cola Floorstand Display",
        title_fr: "Présentoir de Sol Coca-Cola",
        category: "pop",
        image: "images/PORTAFOLIO/coca-cola-floorstand/large_484522_frv07v7roi4qjsdncaiprjntb.jpg",
        description_en: "Point-of-sale corrugated cardboard display stand designed for Coca-Cola's promotional product range, optimized for high structural strength and eye-catching aesthetics.",
        description_fr: "Présentoir de sol en carton ondulé conçu pour les promotions Coca-Cola. Optimisé pour résister aux charges et attirer l'attention des clients.",
        specs: { scale: "1:5", materials_en: "Corrugated Cardboard, Glossy offset print", materials_fr: "Carton ondulé, Impression offset brillante", year: "2012", client: "The Coca-Cola Company" },
        gallery: [
            "images/PORTAFOLIO/coca-cola-floorstand/large_484522_frv07v7roi4qjsdncaiprjntb.jpg",
            "images/PORTAFOLIO/coca-cola-floorstand/large_484522_edmmmlmla_0lrahcc8utbjsah.jpg",
            "images/PORTAFOLIO/coca-cola-floorstand/large_484522_fphbr499jpvo2l8armeic5vyu.jpg",
            "images/PORTAFOLIO/coca-cola-floorstand/large_484522_fw6tkdbd4a26exyehekcvwx2_.jpg",
            "images/PORTAFOLIO/coca-cola-floorstand/large_484522_glfddov_wwzpvuninat9df976.jpg",
            "images/PORTAFOLIO/coca-cola-floorstand/large_484522_iun30t2oyunuikobk2l6vpgxz.jpg",
            "images/PORTAFOLIO/coca-cola-floorstand/large_484522_nrfapgrl7crulm9ixeh4datmm.jpg",
            "images/PORTAFOLIO/coca-cola-floorstand/large_484522_ygfoz05bpgujqqtc2qjsu37z8.jpg"
        ]
    },
    {
        id: "1079680",
        title_en: "Ecko Bottles Display Stand",
        title_fr: "Présentoir de Bouteilles Ecko",
        category: "pop",
        image: "images/PORTAFOLIO/ecko-bottles/large_484522_ma80njvgvqpcxbss0pcj4kzwg.jpg",
        description_en: "Branded retail display shelving designed for Ecko water bottles, focusing on vertical space efficiency and maximum product visibility.",
        description_fr: "Rayonnage promotionnel conçu pour les bouteilles d'eau Ecko, axé sur l'efficacité de l'espace vertical et l'exposition optimale du produit.",
        specs: { scale: "1:10", materials_en: "Styrene, Metal wire structure, Decals", materials_fr: "Styrène, Structure métallique filaire, Autocollants", year: "2013", client: "Ecko" },
        gallery: [
            "images/PORTAFOLIO/ecko-bottles/large_484522_ma80njvgvqpcxbss0pcj4kzwg.jpg",
            "images/PORTAFOLIO/ecko-bottles/large_484522_h9oabutc2bzcdfdwporwz8i_y.jpg",
            "images/PORTAFOLIO/ecko-bottles/large_484522_ydqa8dlzrmcr8njrsd23khteb.jpg"
        ]
    },
    {
        id: "2005370",
        title_en: "Healthcare Clinic Space Planning",
        title_fr: "Aménagement d'une Clinique Médicale",
        category: "interior",
        image: "images/PORTAFOLIO/hospital/large_484522_6275i9htpljwjxkr6wepg8tha.jpg",
        description_en: "Interior spatial design and furniture planning for clinical/hospital environments, optimizing user flow, sanitation standards, and patient comfort.",
        description_fr: "Aménagement intérieur et disposition du mobilier pour les environnements cliniques et hospitaliers. Flux optimisés et normes sanitaires respectées.",
        specs: { scale: "1:100", materials_en: "Antibacterial finishes, Tempered glass, Vinyl flooring", materials_fr: "Finis antibactériens, Verre trempé, Revêtement vinyle", year: "2018", client: "Medical Group" },
        gallery: [
            "images/PORTAFOLIO/hospital/large_484522_6275i9htpljwjxkr6wepg8tha.jpg",
            "images/PORTAFOLIO/hospital/large_484522_6xuyl5m02gas70ygg4gwo9j3o.jpg",
            "images/PORTAFOLIO/hospital/large_484522_a6igjyrp5ozm7udplsvu9goy6.jpg",
            "images/PORTAFOLIO/hospital/large_484522_bdxyqxuzswmmeqliuthdzmy6l.jpg",
            "images/PORTAFOLIO/hospital/large_484522_bmb9ir3nlkd3jzlugajipum3a.jpg",
            "images/PORTAFOLIO/hospital/large_484522_ffyzubwmgwy6_wgcyb6_s_zfr.jpg",
            "images/PORTAFOLIO/hospital/large_484522_flvg4yq8dcnjaxfbgnvkgazju.jpg",
            "images/PORTAFOLIO/hospital/large_484522_g5en2pfz8cf3nkweltud_x5ac.jpg",
            "images/PORTAFOLIO/hospital/large_484522_hs0ywqtptmz6mxhkijhlbbo8h.jpg",
            "images/PORTAFOLIO/hospital/large_484522_igskg_mlh4t0efdv9muhrbjra.jpg",
            "images/PORTAFOLIO/hospital/large_484522_jzcrtysgjbm7onz9kxuj8ejal.jpg",
            "images/PORTAFOLIO/hospital/large_484522_k7sm5bbzs4sycinnssiljvohm.jpg",
            "images/PORTAFOLIO/hospital/large_484522_oforyr_wkrzpw6vaxnuqjtych.jpg",
            "images/PORTAFOLIO/hospital/large_484522_qypokhevu2b4ckmfcmiijak85.jpg",
            "images/PORTAFOLIO/hospital/large_484522_sowmp8wymjrly3krpktlv50ed.jpg",
            "images/PORTAFOLIO/hospital/large_484522_thgscfcjyrkiibhebvinb8zno.jpg",
            "images/PORTAFOLIO/hospital/large_484522__bcfrjtfdor79ayrfo7r4vj0d.jpg"
        ]
    },
    {
        id: "2251156",
        title_en: "KitchenAid 100 Years Anniversary Stand",
        title_fr: "Zone Démo Centenaire KitchenAid",
        category: "commercial",
        image: "images/PORTAFOLIO/kitchenaid_100/large_484522_ou2_biciscarrh2rx6janixcn.jpg",
        description_en: "High-impact retail experience zone and modular display stand celebrating KitchenAid's centenary milestone, showcasing premium mixers and appliances.",
        description_fr: "Espace promotionnel haut de gamme et stand modulaire célébrant les 100 ans de KitchenAid. Met en valeur les robots de cuisine et appareils.",
        specs: { scale: "1:20", materials_en: "Polished wood, Stainless steel, Acrylic lightboxes", materials_fr: "Bois poli, Acier inoxydable, Caissons lumineux acrylique", year: "2019", client: "KitchenAid" },
        gallery: [
            "images/PORTAFOLIO/kitchenaid_100/large_484522_ou2_biciscarrh2rx6janixcn.jpg",
            "images/PORTAFOLIO/kitchenaid_100/large_484522_he34yqfntw9mb_hrnbvfymcvg.jpg",
            "images/PORTAFOLIO/kitchenaid_100/large_484522_ssahy0c0bl2xtucqgmxszzmu9.jpg",
            "images/PORTAFOLIO/kitchenaid_100/large_484522_tglycncoabdt2adn7txga04oc.jpg",
            "images/PORTAFOLIO/kitchenaid_100/large_484522_uz5uaergdlvcpxupa_wzkx9fv.jpg"
        ]
    },
    {
        id: "1022367",
        title_en: "Bosch Heater Column",
        title_fr: "Colonne Démo Chauffe-Eau Bosch",
        category: "pop",
        image: "images/1022367.jpg",
        description_en: "Point-of-sale demonstration unit designed for Bosch heaters. Shows the inner components of water heaters in a retail environment while respecting brand visual guidelines.",
        description_fr: "Présentoir de démonstration conçu pour les radiateurs Bosch. Révèle le mécanisme interne tout en respectant l'identité visuelle de la marque.",
        specs: { scale: "1:5", materials_en: "Sheet metal, Plexiglass, Screen-printed branding", materials_fr: "Tôle métallique, Plexiglass, Sérigraphie de marque", year: "2012", client: "Robert Bosch GmbH" },
        gallery: [
            "images/PORTAFOLIO/bosch/large_484522_8M7kmlU_MPY9zhrt0yqw88ks4.jpg",
            "images/PORTAFOLIO/bosch/large_484522_s9initBYOVGt8LAGg5G3J3nbd.jpg",
            "images/PORTAFOLIO/bosch/large_484522__T9ZzPc7kxCvZMAp_lphAuSfH.jpg"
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
        {
            title: "CORE_SKILLS.JSON",
            items: [
                { name: "3D Modeling & Prototyping", status: "EXPERT", class: "val-high" },
                { name: "Exhibit & Stand Design", status: "EXPERT", class: "val-high" },
                { name: "Furniture Design", status: "ADVANCED", class: "val-high" },
                { name: "Interior & Spatial Layouts", status: "ADVANCED", class: "val-high" },
                { name: "Human Factors / Ergonomics", status: "INTERMEDIATE", class: "val-mid" }
            ]
        },
        {
            title: "SOFTWARE_ENV.XML",
            items: [
                { name: "Rhino 3D / Alias Studio", status: "RUNNING", class: "val-active" },
                { name: "3D Studio Max", status: "RUNNING", class: "val-active" },
                { name: "Adobe Photoshop", status: "RUNNING", class: "val-active" },
                { name: "Adobe Illustrator & InDesign", status: "RUNNING", class: "val-active" },
                { name: "Office & Fabrication Softs", status: "RUNNING", class: "val-active" }
            ]
        },
        {
            title: "FABRICATION.LOG",
            items: [
                { name: "Lathe Machining (Wood/Metal)", status: "ACTIVE", class: "val-eng" },
                { name: "Vacuum Forming", status: "ACTIVE", class: "val-eng" },
                { name: "Molding & Casting", status: "ACTIVE", class: "val-eng" },
                { name: "3D Print Prototyping", status: "ACTIVE", class: "val-eng" },
                { name: "Model sculpting & building", status: "ACTIVE", class: "val-eng" }
            ]
        }
    ],
    fr: [
        {
            title: "CORE_SKILLS.JSON",
            items: [
                { name: "Modélisation 3D & Prototypage", status: "EXPERT", class: "val-high" },
                { name: "Conception Stands & Expositions", status: "EXPERT", class: "val-high" },
                { name: "Conception de Mobilier", status: "AVANCE", class: "val-high" },
                { name: "Aménagements Intérieurs", status: "AVANCE", class: "val-high" },
                { name: "Facteurs Humains / Ergonomie", status: "INTERMEDIAIRE", class: "val-mid" }
            ]
        },
        {
            title: "SOFTWARE_ENV.XML",
            items: [
                { name: "Rhino 3D / Alias Studio", status: "EXECUTION", class: "val-active" },
                { name: "3D Studio Max", status: "EXECUTION", class: "val-active" },
                { name: "Adobe Photoshop", status: "EXECUTION", class: "val-active" },
                { name: "Adobe Illustrator & InDesign", status: "EXECUTION", class: "val-active" },
                { name: "Logiciels CAO & Bureau", status: "EXECUTION", class: "val-active" }
            ]
        },
        {
            title: "FABRICATION.LOG",
            items: [
                { name: "Usinage au Tour (Bois/Métal)", status: "ACTIF", class: "val-eng" },
                { name: "Thermoformage", status: "ACTIF", class: "val-eng" },
                { name: "Moulage & Coulage", status: "ACTIF", class: "val-eng" },
                { name: "Impression 3D Prototypage", status: "ACTIF", class: "val-eng" },
                { name: "Sculpture & Modélisme", status: "ACTIF", class: "val-eng" }
            ]
        }
    ]
};

// Current Active Language
let activeLang = "en";

// App Initialization
document.addEventListener("DOMContentLoaded", () => {
    initLanguageSelector();
    initCursor();
    initBlueprintMode();
    initPortfolioFilters();
    initContactForm();
    initLightbox();
    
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
        if (uiTranslations[lang][key]) {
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
        nodeEl.className = `timeline-node${index === 0 ? " active" : ""}`;
        nodeEl.setAttribute("data-index", index);

        // Generate list items for detailed specs
        const specsListHtml = node.specs.map(spec => `<li>${spec}</li>`).join("");

        nodeEl.innerHTML = `
            <div class="timeline-marker"></div>
            <div class="timeline-header">
                <span class="timeline-date font-code">${node.date}</span>
                <h3 class="timeline-title">${node.title}</h3>
                <span class="timeline-company">${node.company}</span>
            </div>
            <div class="timeline-body">
                <p>${node.desc}</p>
                <button class="btn-expand-timeline font-code">${t.btn_view_specs}</button>
                <div class="timeline-details-expand">
                    <ul>
                        ${specsListHtml}
                    </ul>
                </div>
            </div>
        `;
        container.appendChild(nodeEl);
    });

    // Rebind expansion drawer click events
    initTimelineExpansion();
}

function renderSkillsGrid() {
    const container = document.getElementById("skills-grid");
    if (!container) return;

    container.innerHTML = "";
    const panels = skillsData[activeLang];

    panels.forEach(panel => {
        const panelEl = document.createElement("div");
        panelEl.className = "spec-panel";

        const listItemsHtml = panel.items.map(item => `
            <li>
                <span>${item.name}</span>
                <span class="list-value ${item.class}">${item.status}</span>
            </li>
        `).join("");

        panelEl.innerHTML = `
            <div class="panel-header">
                <span class="panel-dot"></span>
                <span class="panel-title font-code">${panel.title}</span>
            </div>
            <ul class="panel-list">
                ${listItemsHtml}
            </ul>
        `;
        container.appendChild(panelEl);
    });
}

/* ==========================================================================
   Custom Neon Halo Cursor Logic
   ========================================================================== */
function initCursor() {
    const cursor = document.getElementById("custom-cursor");
    
    // Disable custom cursor on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
        cursor.style.display = "none";
        return;
    }

    document.addEventListener("mousemove", (e) => {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
    });

    // Handle hover states on interactive items
    const clickables = "a, button, .portfolio-card, input, textarea, .filter-btn, .lang-btn";
    
    document.addEventListener("mouseover", (e) => {
        if (e.target.closest(clickables)) {
            document.body.classList.add("cursor-active");
        }
    });

    document.addEventListener("mouseout", (e) => {
        if (e.target.closest(clickables)) {
            document.body.classList.remove("cursor-active");
        }
    });
}

/* ==========================================================================
   Cyber Wireframe Toggle Controller
   ========================================================================== */
function initBlueprintMode() {
    const toggle = document.getElementById("blueprint-toggle");
    
    // Check localStorage for saved user preference
    const savedPreference = localStorage.getItem("wireframeMode");
    if (savedPreference === "enabled") {
        document.body.classList.add("blueprint-mode");
    }

    toggle.addEventListener("click", () => {
        const isWireframe = document.body.classList.toggle("blueprint-mode");
        
        // Save preference in localStorage
        if (isWireframe) {
            localStorage.setItem("wireframeMode", "enabled");
        } else {
            localStorage.setItem("wireframeMode", "disabled");
        }
    });
}

/* ==========================================================================
   Portfolio Rendering & Filtering
   ========================================================================== */
function renderPortfolio(filterCategory) {
    const grid = document.getElementById("portfolio-grid");
    grid.innerHTML = ""; // Clear existing grid items

    const filteredProjects = filterCategory === "all" 
        ? projectsData 
        : projectsData.filter(proj => proj.category === filterCategory);

    filteredProjects.forEach(project => {
        const card = document.createElement("div");
        card.className = "portfolio-card";
        card.setAttribute("data-id", project.id);
        
        // Match translated attributes
        const title = activeLang === "en" ? project.title_en : project.title_fr;
        
        card.innerHTML = `
            <div class="card-visual">
                <img src="${project.image}" alt="${title}" class="card-img" loading="lazy">
            </div>
            <div class="card-details">
                <span class="card-category font-code">&lt;${project.category}&gt;</span>
                <h3 class="card-title">${title}</h3>
                <span class="card-action">
                    <span class="font-code">[+] EXPLORE_SPEC</span>
                </span>
            </div>
        `;

        card.addEventListener("click", () => openLightbox(project));
        grid.appendChild(card);
    });
}

function initPortfolioFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            // Remove active class from all filter buttons
            filterButtons.forEach(b => b.classList.remove("active"));
            
            // Add active class to clicked button
            btn.classList.add("active");

            // Filter portfolio grid
            const filterValue = btn.getAttribute("data-filter");
            renderPortfolio(filterValue);
        });
    });
}

/* ==========================================================================
   Lightbox / Project Spec Modal Logic with Carousel Slider
   ========================================================================== */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCat = document.getElementById("lightbox-cat");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxDesc = document.getElementById("lightbox-desc");
const lightboxSpecs = document.getElementById("lightbox-specs");
const lightboxClose = document.getElementById("lightbox-close");

// Carousel State
let activeProject = null;
let activeSlideIndex = 0;

function initLightbox() {
    lightboxClose.addEventListener("click", closeLightbox);
    
    // Close lightbox on escape key and navigation on arrow keys
    document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("active")) return;
        
        if (e.key === "Escape") {
            closeLightbox();
        } else if (e.key === "ArrowRight") {
            navigateCarousel(1);
        } else if (e.key === "ArrowLeft") {
            navigateCarousel(-1);
        }
    });

    // Close lightbox when clicking background overlay
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Carousel button setup
    const prevBtn = document.createElement("button");
    prevBtn.className = "carousel-arrow prev-arrow";
    prevBtn.innerHTML = "&#x2039;"; // Left Single Angle Quotation Mark
    prevBtn.setAttribute("aria-label", "Previous image");
    prevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        navigateCarousel(-1);
    });

    const nextBtn = document.createElement("button");
    nextBtn.className = "carousel-arrow next-arrow";
    nextBtn.innerHTML = "&#x203A;"; // Right Single Angle Quotation Mark
    nextBtn.setAttribute("aria-label", "Next image");
    nextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        navigateCarousel(1);
    });

    // Append arrows to lightbox visual container after load
    const visualContainer = lightbox.querySelector(".lightbox-visual");
    visualContainer.appendChild(prevBtn);
    visualContainer.appendChild(nextBtn);

    // Create dot navigation container
    const dotsContainer = document.createElement("div");
    dotsContainer.className = "carousel-dots";
    visualContainer.appendChild(dotsContainer);
}

function openLightbox(project) {
    activeProject = project;
    activeSlideIndex = 0;
    
    lightboxCat.textContent = `<CAT_TYPE: ${project.category.toUpperCase()}>`;
    lightboxTitle.textContent = activeLang === "en" ? project.title_en : project.title_fr;
    lightboxDesc.textContent = activeLang === "en" ? project.description_en : project.description_fr;
    
    const t = uiTranslations[activeLang];
    const materials = activeLang === "en" ? project.specs.materials_en : project.specs.materials_fr;

    // Build specific specs listing
    lightboxSpecs.innerHTML = `
        <div><span>${t.lightbox_scale}</span> <span>${project.specs.scale}</span></div>
        <div><span>${t.lightbox_materials}</span> <span>${materials}</span></div>
        <div><span>${t.lightbox_year}</span> <span>${project.specs.year}</span></div>
        <div><span>${t.lightbox_client}</span> <span>${project.specs.client}</span></div>
        <div><span>${t.lightbox_status}</span> <span>${t.lightbox_status_val}</span></div>
    `;

    updateCarouselView();

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden"; // Disable background scrolling
}

function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = ""; // Re-enable scrolling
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
    const currentImgUrl = gallery[activeSlideIndex];
    
    lightboxImg.src = currentImgUrl;
    const title = activeLang === "en" ? activeProject.title_en : activeProject.title_fr;
    lightboxImg.alt = `${title} - View ${activeSlideIndex + 1}`;

    const prevArrow = lightbox.querySelector(".prev-arrow");
    const nextArrow = lightbox.querySelector(".next-arrow");
    const dotsContainer = lightbox.querySelector(".carousel-dots");

    // Clear previous dots
    dotsContainer.innerHTML = "";

    if (gallery.length > 1) {
        prevArrow.style.display = "flex";
        nextArrow.style.display = "flex";
        
        // Generate new dots
        gallery.forEach((_, idx) => {
            const dot = document.createElement("span");
            dot.className = `carousel-dot${idx === activeSlideIndex ? " active" : ""}`;
            dot.addEventListener("click", (e) => {
                e.stopPropagation();
                activeSlideIndex = idx;
                updateCarouselView();
            });
            dotsContainer.appendChild(dot);
        });
    } else {
        prevArrow.style.display = "none";
        nextArrow.style.display = "none";
    }
}

/* ==========================================================================
   Timeline Node Expansion
   ========================================================================== */
function initTimelineExpansion() {
    const timelineButtons = document.querySelectorAll(".btn-expand-timeline");
    const t = uiTranslations[activeLang];

    timelineButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const node = btn.closest(".timeline-node");
            const drawer = node.querySelector(".timeline-details-expand");
            
            // Toggle active classes
            const isExpanded = drawer.classList.toggle("expanded");
            node.classList.toggle("active");

            // Change button labels dynamically
            if (isExpanded) {
                btn.textContent = t.btn_hide_specs;
            } else {
                btn.textContent = t.btn_view_specs;
            }
        });
    });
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
        status.className = "form-status";
        status.textContent = "";

        // Simulate network transmit delay
        setTimeout(() => {
            status.classList.add("success");
            status.textContent = t.contact_success;
            
            // Clear inputs
            form.reset();
            
            // Reset button
            btnSubmit.disabled = false;
            btnSubmit.textContent = t.form_submit_btn;
        }, 1500);
    });
}
