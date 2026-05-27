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
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899542/2330057_i1uoyk.png",
        description_en: "Bespoke kitchen design optimized for senior ergonomics, featuring specialized heights, pull-out storage shelves, structural anti-slip countertops, and a modern neutral aesthetic.",
        description_fr: "Conception de cuisine sur mesure optimisée pour l'ergonomie des seniors, avec des hauteurs adaptées, des étagères amovibles, des comptoirs antidérapants et une esthétique neutre et moderne.",
        specs: { scale: "1:20", materials_en: "Melamine wood, Quartz, Aluminum profiles", materials_fr: "Bois mélaminé, Quartz, Profilés aluminium", year: "2023", client: "Private Client" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900112/sabino_senior/large_484522_0h_p4sohktjfxthbael0psuyd_naodvr.png",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900114/sabino_senior/large_484522_2ruwfqohk42xyu6mcx8rpdaf2_g1akkw.png",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900115/sabino_senior/large_484522_4ny_a5dztkryu2vboxo4ne036_lvsuxi.png",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900116/sabino_senior/large_484522_dqymexxgc36yzednceu55hldv_ehfxnk.png",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900118/sabino_senior/large_484522_gicjyfmnffnwrqxqy92msaoxt_uzj18e.png",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900119/sabino_senior/large_484522_jrqrdtnmjepqffovfqouxyihs_htc83y.png",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900120/sabino_senior/large_484522_ohb3hppt5ktpulooosjp6qktg_odpbk8.png",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900122/sabino_senior/large_484522_qomoxnbkii4esvhadoeoykiut_czfxoi.png"
        ]
    },
    {
        id: "2250930",
        title_en: "Sabino's Kitchen",
        title_fr: "Cuisine Résidentielle Sabino",
        category: "interior",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899540/2250930_krntrs.jpg",
        description_en: "A highly-modern, space-efficient kitchen layout that prioritizes clean visual lines, handleless cabinet engineering, integrated appliances, and premium finishes.",
        description_fr: "Aménagement de cuisine moderne et compact qui met l'accent sur des lignes épurées, des placards sans poignée, des appareils intégrés et des finitions haut de gamme.",
        specs: { scale: "1:20", materials_en: "Gloss lacquer, Stainless steel, Quartzite", materials_fr: "Laque brillante, Acier inoxydable, Quartzite", year: "2022", client: "Private Client" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900122/sabino_valentin/large_484522_07qatjlc2kvuh0dqoytxe6x6m_ldjaef.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900125/sabino_valentin/large_484522_0nvfsonbyh7m6ufzztis0npmo_yfu6ow.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900126/sabino_valentin/large_484522_9uc0uxyiu9e4iho8umt0p_kv6_dpltyi.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900127/sabino_valentin/large_484522_fnjurqvozzm_ygbndqtmvvhvl_oduiet.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900128/sabino_valentin/large_484522_gn9mssacs8knweg8z0us5cyai_oqhuoh.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900130/sabino_valentin/large_484522_tjjjadfnsdpmudn0ntiu6mytl_z9lxyb.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900131/sabino_valentin/large_484522_uqxascixqldl305swuuewtizb_yn9r4h.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900132/sabino_valentin/large_484522_uvmesigt2timffjujsjvjjsww_ffgohp.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900134/sabino_valentin/large_484522_vsd6brb09hcfhzp8fagu8zq0t_upcim3.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900135/sabino_valentin/large_484522_xxgpujbimufolahmnqu2qxuou_kitq4l.jpg"
        ]
    },
    {
        id: "2251103",
        title_en: "ORURO 30",
        title_fr: "ORURO 30",
        category: "interior",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899540/2251103_zc0pcd.jpg",
        description_en: "Complete apartment layout design with space-saving custom joinery. Designed to enhance natural lighting and create functional separations in a compact urban home.",
        description_fr: "Conception complète de l'agencement d'un appartement avec menuiserie sur mesure. Conçu pour optimiser la lumière naturelle et délimiter les espaces.",
        specs: { scale: "1:50", materials_en: "Oak veneer, Steel frames, Drywall partitions", materials_fr: "Placage chêne, Cadres en acier, Cloisons sèches", year: "2021", client: "Residential Developer" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900089/oruro-30/large_484522_542bjwbtev5pdsjyocgnylbgv_mj5uch.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900091/oruro-30/large_484522_9s9o93_boz0o8ewupna6xndhf_dsa1ra.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900092/oruro-30/large_484522_fqmvdr5jix_yhwznohyngzzwq_j0rzkl.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900093/oruro-30/large_484522_hhqeql7ie_prfucwasskxb2xr_kfycsz.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900094/oruro-30/large_484522_jfn3nzdi2rumlanga9fhh6jwj_kn6q9k.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900097/oruro-30/large_484522_jk3gmujtb00jq40qk6hxrcbpt_plrrdi.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900098/oruro-30/large_484522_jwxchsgvsemwkjqjrwu6sgtzf_um2dgn.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900099/oruro-30/large_484522_ndzkxi5ofkfdfj37xcyswb5jn_opjnuw.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900100/oruro-30/large_484522_ntt98f0dliapnxhjavgocqf2i_awsbig.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900102/oruro-30/large_484522_tl0iznm37hipl889kwhdmbuo7_gntxsb.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900103/oruro-30/large_484522_u8vwnmvaurm_f9jja6mwopo6d_gxcnkn.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900104/oruro-30/large_484522_yoyhjzwltw05pnqaaiun3wqdn_xygmmh.jpg"
        ]
    },
    {
        id: "2005255",
        title_en: "Rancho San Juan Kitchen",
        title_fr: "Cuisine de Luxe Rancho San Juan",
        category: "interior",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899537/2005255_bgwa8f.jpg",
        description_en: "Spacious luxury kitchen featuring a large central island, overhead architectural light beams, and custom walnut storage components.",
        description_fr: "Cuisine de luxe spacieuse dotée d'un grand îlot central, de poutres lumineuses architecturales au plafond et de rangements personnalisés en noyer.",
        specs: { scale: "1:25", materials_en: "Walnut wood, Marble countertops, LED channels", materials_fr: "Bois de noyer, Comptoirs en marbre, Profilés LED", year: "2020", client: "Private Residence" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900166/san_juan/large_484522_8kapa7rw3sos_8o9dqarptlau_fdusrg.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900167/san_juan/large_484522_8lc_cb4ahnkg3k773flagjbrz_cod03q.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900169/san_juan/large_484522_dne2z6j5uljzbmpp55bne8oed_mdftoy.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900170/san_juan/large_484522_jvebh_mhzx9cp8kkwuhbhp0gn_xuwkcu.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900171/san_juan/large_484522_kutdue8rbdwnx0z0ag45bq00u_cw4rwt.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900172/san_juan/large_484522_msx8lssj3o3kkbozy0vsymmc__maifxa.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900174/san_juan/large_484522_rg6liim_whqcldnwdvxatbmrs_eo1icg.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900175/san_juan/large_484522_tjjrzzq_5rtmp4m5ceda4hsdx_vm3ptf.jpg"
        ]
    },
    {
        id: "2006887",
        title_en: "Salama Apartment Remodeling I",
        title_fr: "Rénovation Appartement Salama I",
        category: "interior",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900139/salama/large_484522_ibfal9cdczq9a73_zz775tjmd_eq2ro7.jpg",
        description_en: "Residential interior remodeling focusing on open-concept layout flow, custom carpentry, and warm modern lighting design.",
        description_fr: "Rénovation d'intérieur résidentiel mettant l'accent sur un plan ouvert, de la menuiserie personnalisée et un éclairage chaleureux.",
        specs: { scale: "1:50", materials_en: "Travertine marble, Walnut veneer, Brass details", materials_fr: "Marbre travertin, Placage noyer, Détails en laiton", year: "2020", client: "Private Client" },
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
        id: "2006888",
        title_en: "Salama Apartment Remodeling II",
        title_fr: "Rénovation Appartement Salama II",
        category: "interior",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900150/salama-2/large_484522_tiq4ieihr497fxsv07dgo0olq_jvyodw.jpg",
        description_en: "Modern spatial configuration featuring custom divider panels and integrated storage solutions to maximize functional areas.",
        description_fr: "Rénovation spatiale contemporaine avec des cloisons séparatrices sur mesure et des solutions de rangement intégrées pour maximiser l'espace.",
        specs: { scale: "1:50", materials_en: "Oak, Steel plates, Lacquered MDF", materials_fr: "Chêne, Plaques d'acier, MDF laqué", year: "2021", client: "Private Client" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900150/salama-2/large_484522_tiq4ieihr497fxsv07dgo0olq_jvyodw.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900145/salama-2/large_484522_5trkp3zlc7tn5656firjkqve3_kypoi3.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900146/salama-2/large_484522_6lh_nzgu_litg3gewa8xnuwal_vjojfm.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900148/salama-2/large_484522_dymqsqeh_el3xtimidt4t45li_pk8svq.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900151/salama-2/large_484522_tsittlngczodidhslplx_7yr2_qk64lo.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900152/salama-2/large_484522_tuvyoiipgoedmadcyycfyurxz_dwnhss.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900153/salama-2/large_484522_txvg8olgapwz3_ztvgniqesd5_amrmfj.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900155/salama-2/large_484522_wvxourqmfjxrdr7lejxs_xi2t_vohuaw.jpg"
        ]
    },
    {
        id: "2006889",
        title_en: "Salama Apartment Remodeling III",
        title_fr: "Rénovation Appartement Salama III",
        category: "interior",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900159/salama-3/large_484522_lf6er32fysgluzyytzw3jem78_qxpzyz.jpg",
        description_en: "Bathroom and utility space optimization, incorporating ergonomic cabinetry and water-resistant materials.",
        description_fr: "Optimisation de la salle de bain et de la buanderie, avec l'installation de placards ergonomiques et de matériaux résistants à l'humidité.",
        specs: { scale: "1:25", materials_en: "Granite, Water-resistant melamine, Matte black fixtures", materials_fr: "Granite, Mélaminé hydrofuge, Robinetterie noir mat", year: "2021", client: "Private Client" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900159/salama-3/large_484522_lf6er32fysgluzyytzw3jem78_qxpzyz.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900156/salama-3/large_484522_7bcdeskxm2ie0fmysas8qebml_oiuvkb.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900158/salama-3/large_484522_apuoy6glc7vxdhsh7aqnzprlv_vpp9ds.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900160/salama-3/large_484522_pmidqv2wfitw9fm8dw2flfsfj_pwfbfx.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900161/salama-3/large_484522_qq9k4sgftodg8tahwrb4enwqw_uu326l.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900163/salama-3/large_484522_yqobotfixlgag632yny4q6jbf_hm6pqa.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900164/salama-3/large_484522__i5lxkqr0hfbda6mwvvzczohu_p7arid.jpg"
        ]
    },
    {
        id: "2006890",
        title_en: "Sayavedra Residence Design",
        title_fr: "Rénovation Résidence Sayavedra",
        category: "interior",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900192/sayavedra/large_484522_ztg2veewd5najd_gdfack9ohx_alukoy.jpg",
        description_en: "High-end residential renovation of a multi-story home, emphasizing geometric elegance, spatial hierarchy, and premium material integration.",
        description_fr: "Rénovation résidentielle haut de gamme d'une maison à étages. Met en valeur la géométrie, la hiérarchie de l'espace et les matériaux nobles.",
        specs: { scale: "1:75", materials_en: "Hardwood oak, Polished marble, Steel beams", materials_fr: "Bois de chêne massif, Marbre poli, Poutres en acier", year: "2022", client: "Private Client" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900192/sayavedra/large_484522_ztg2veewd5najd_gdfack9ohx_alukoy.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900176/sayavedra/large_484522_6krgi3zpgbtxo2hl8qmvtmkbw_cauxhv.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900178/sayavedra/large_484522_84h0wkfk23_p9wwyp5mhoee0n_dugcmy.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900180/sayavedra/large_484522_8kydytrsyt9gkjf7kxny5qziv_l9kz6a.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900181/sayavedra/large_484522_dildvhujccvavcowdyzgltpcv_drmzml.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900182/sayavedra/large_484522_hs358_2vdiwiexxccvms9jpwx_ybm8go.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900184/sayavedra/large_484522_ktwqtph4dqrnsqtlchbixu08g_ymjwsm.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900185/sayavedra/large_484522_lh8hx4himg4tqvltcob79uprl_1_ple8ej.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900187/sayavedra/large_484522_oplpn63q6w4pb9_opkcp6fbuf_tnpqqr.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900187/sayavedra/large_484522_xlfcggcq8wkethkp9abe6l0xw_b8x9ow.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900189/sayavedra/large_484522_xmdindw8mncmejo39womklowl_gozxcs.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900190/sayavedra/large_484522_zgdr9qzwjv3iukxth5akd3omf_f1azqk.jpg"
        ]
    },
    {
        id: "2005369",
        title_en: "Real La Viga Motel Remodeling",
        title_fr: "Rénovation du Motel Real La Viga",
        category: "interior",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899537/2005369_cfj1i4.jpg",
        description_en: "Interior design and space planning for hospitality remodeling. Heavy focus on custom wall panels, dynamic lighting, and wear-resistant commercial fabrics.",
        description_fr: "Design d'intérieur et planification de l'espace pour la rénovation hôtelière. Focus sur les panneaux muraux sur mesure, l'éclairage et les tissus résistants.",
        specs: { scale: "1:100", materials_en: "Leatherette panels, MDF veneer, RGB LED lighting", materials_fr: "Panneaux simili-cuir, Placage MDF, Éclairage LED RGB", year: "2019", client: "Motel Real La Viga" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900073/motel/large_484522_0huio5ycfyltmrknq3kalc4gi_j2voof.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900075/motel/large_484522_7igcskgftdfhvxa_6qo3biqyv_vzlpbl.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900076/motel/large_484522_7rqkst0hgquxofquxbm9yogu__y2dvee.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900077/motel/large_484522_fkr0webxyv3z0nlo_bfuu4wcb_nnbiv7.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900078/motel/large_484522_i6rfptf9oxyqmkv0gzjzdiqoj_kwvrt2.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900080/motel/large_484522_ktbcjrknskq8dqpmcplqbf4ry_krnwb6.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900081/motel/large_484522_lxn5xqwvafncsutwvq2d9owuw_addna1.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900082/motel/large_484522_mrskzddefq7xmkabbytaxtkl0_gkszzl.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900083/motel/large_484522_mugo4ts_3_kih8pqgam7egvrb_oltsmu.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900084/motel/large_484522_qpizayq__me3rewm4ndkghljj_xxxw7m.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900086/motel/large_484522_qwm6scbmep5_xkk8ihhpsdd3n_c5xdxp.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900087/motel/large_484522_ybr3mc3gl_ns9xyc6lckhtjek_bw5w7d.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900088/motel/large_484522__gy3rwdruhzpkeg6kisy7w35r_yrbsja.jpg"
        ]
    },
    {
        id: "2251122",
        title_en: "TV Wall Unit",
        title_fr: "Meuble Mural TV",
        category: "furniture",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899541/2251122_u3o4hm.jpg",
        description_en: "Bespoke media center featuring geometric shelf grids, hidden cable routing channels, and floating mounting mechanics.",
        description_fr: "Centre multimédia sur mesure doté de grilles d'étagères géométriques, de passages de câbles cachés et d'un système de montage mural suspendu.",
        specs: { scale: "1:10", materials_en: "MDF Lacquered, LED strips, Steel brackets", materials_fr: "MDF laqué, Rubans LED, Supports en acier", year: "2022", client: "Bespoke Furniture Line" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899950/tv_wall/large_484522_jpz9jfaj_hb5ajqngyxg5ty4b_z7wiw9.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899951/tv_wall/large_484522_up823tuzkcnjyupoo4kfcfeuw_stwrqf.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899952/tv_wall/large_484522__h7qkynpruelgi057ik6fntca_eeor0g.jpg"
        ]
    },
    {
        id: "2006886",
        title_en: "Laguna De Mayran 166 Walk-In Closet",
        title_fr: "Dressing Laguna De Mayran 166",
        category: "furniture",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899539/2006886_orjofm.jpg",
        description_en: "Spacious modular wardrobe layout featuring dynamic organizing divisions, integrated sensor-activated LED lighting, and pull-out trays.",
        description_fr: "Grand dressing modulaire avec divisions intérieures dynamiques, éclairage LED intégré activé par capteur et tiroirs coulissants.",
        specs: { scale: "1:20", materials_en: "Textured laminate, Tempered glass, Aluminum rods", materials_fr: "Stratifié texturé, Verre trempé, Tringles en aluminium", year: "2019", client: "Residential Client" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900052/laguna_de_mayran/large_484522_6bgqtyehifiiqrr3g_04mi9aj_ssxv1y.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900054/laguna_de_mayran/large_484522_8hj_hktnpugfptvpkozbzsvmd_nfbrfx.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900055/laguna_de_mayran/large_484522_8jiabzmgzwt7wv4fbamtmg9lv_kixvfj.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900056/laguna_de_mayran/large_484522_aqfrjhlfa5ymo073u7qxp_55i_mvrfms.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900057/laguna_de_mayran/large_484522_cfcdj2wdxcogqq0fktxhd8swz_p7ykfx.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900059/laguna_de_mayran/large_484522_cxycatm_ixq4w3rj4lycze3j7_d8r2bv.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900060/laguna_de_mayran/large_484522_dtlqtbq0ltik9y5qkwkdthogs_afp2cp.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900061/laguna_de_mayran/large_484522_foc6dyacstfe8weozqrdeyo_n_rh3lbh.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900062/laguna_de_mayran/large_484522_hb_ccghzoiq900giyxynbsljx_tqvq4s.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900063/laguna_de_mayran/large_484522_mevxjhth7n8fddb4smaq8gzu0_1_le6aum.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900064/laguna_de_mayran/large_484522_qvflf_7il2domq20k90tiryrl_cp90sb.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900066/laguna_de_mayran/large_484522_w70ywm_pgpzrhg430q4gjtdgj_ua58dk.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900067/laguna_de_mayran/large_484522_x7fzea9gfo8o74_sfzlbez9_4_lliyzc.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900068/laguna_de_mayran/large_484522__knexepy6wp4arqbtdwsqderg_apd3ce.jpg"
        ]
    },
    {
        id: "2005381",
        title_en: "C-Logistics Tepotzotlán Office Design",
        title_fr: "Bureaux C-Logistics Tepotzotlán",
        category: "commercial",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899538/2005381_uvc6kr.jpg",
        description_en: "Corporate workspace design emphasizing collaboration, acoustic comfort, and clean architectural division of workspace operations.",
        description_fr: "Conception de bureaux d'entreprise axée sur la collaboration, le confort acoustique et une division géométrique nette des opérations de l'espace.",
        specs: { scale: "1:100", materials_en: "Glass walls, Acoustic ceiling tiles, Aluminum panels", materials_fr: "Murs vitrés, Dalles de plafond acoustiques, Panneaux alu", year: "2019", client: "C-Logistics México" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899956/clogistic_tepoztlan/large_484522_caahev5uzowk_b3f9t_sqsyxb_dnwup1.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899957/clogistic_tepoztlan/large_484522_cyc7u6uou8gdburpqvp8yhv0f_avuzeg.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899958/clogistic_tepoztlan/large_484522_gzo63ru7rwr_yk9v0yhqxhg3s_sa3m0j.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899959/clogistic_tepoztlan/large_484522_h7rnl3xmjjhyzdp_0xwan3mm4_aln8yp.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899960/clogistic_tepoztlan/large_484522_hzwjxtr_tiz7meipgheyromq6_fvx1ps.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899962/clogistic_tepoztlan/large_484522_igzh82loqoucp6egh7y49ovkk_ct9lpo.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899963/clogistic_tepoztlan/large_484522_lrxuixw7jka38khwvsezac4vb_ijqgbr.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899964/clogistic_tepoztlan/large_484522_nnn2pln7ql_hooipjfugvb7cn_p58dip.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899965/clogistic_tepoztlan/large_484522_qlejqwshtxekv7sfobglzcgot_x90fql.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899966/clogistic_tepoztlan/large_484522_ramn_kfil89zdyukuzqcg6zdo_wxuqc9.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899967/clogistic_tepoztlan/large_484522_vszdhkmm2fcpoiiv6dwlnc5vi_x5lwi3.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899968/clogistic_tepoztlan/large_484522_xdhloqcvukgckwpyddyeux70w_ixvzqf.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899969/clogistic_tepoztlan/large_484522_yhg2wvitu8jkxt0yxtiycvbds_t11suo.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899970/clogistic_tepoztlan/large_484522_z0yjw_0jatimjxphv2ve3uhvz_hh3a5k.jpg"
        ]
    },
    {
        id: "2005383",
        title_en: "C-Logistics San Jerónimo Office",
        category: "commercial",
        title_fr: "Bureaux C-Logistics San Jerónimo",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899539/2005383_g9df51.jpg",
        description_en: "Executive office design focused on custom glass panels, clean geometric executive tables, and comfortable seating layouts.",
        description_fr: "Conception de bureaux de direction axée sur des panneaux de verre sur mesure, des tables géométriques et des sièges ergonomiques.",
        specs: { scale: "1:50", materials_en: "Tempered glass, Polished steel, Oak veneer", materials_fr: "Verre trempé, Acier poli, Placage de chêne", year: "2019", client: "C-Logistics México" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899983/clogistics_sanjeronimo/large_484522_2gwlpqmju7mfhvwdj_b8dzb9x_tgw2ds.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899971/clogistics_sanjeronimo/large_484522_3g4nigythpzsefyrwiuxzhn7g_zzpqvt.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899972/clogistics_sanjeronimo/large_484522_aveqcas53obqamsavlfda6xnq_hmkeib.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899973/clogistics_sanjeronimo/large_484522_by4utphqgqqdfemnxlvy3vnvy_hs8qwo.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899974/clogistics_sanjeronimo/large_484522_eachcjriojohadia8gfegxspc_mbwrg2.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899975/clogistics_sanjeronimo/large_484522_eqnqdk2fx3dxpccivtznsg7du_djd0ge.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899976/clogistics_sanjeronimo/large_484522_h75m9_voqzdvcidkeoxwm58rd_korxkg.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899978/clogistics_sanjeronimo/large_484522_hxygy63xmluphyw64p7uzv5x__ityknw.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899980/clogistics_sanjeronimo/large_484522_kh5fdcmgciwdy7nec4cntrcjl_nx21gi.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899981/clogistics_sanjeronimo/large_484522_mklkexuferitisabog6iwi6u__rnsvtq.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899979/clogistics_sanjeronimo/large_484522_pe5xok8ovqpaxtgzyi69_sgsu_hioyoi.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899982/clogistics_sanjeronimo/large_484522_yodbvquhyjmyadq8qprmsyaeo_bem73q.jpg"
        ]
    },
    {
        id: "1023389",
        title_en: "Falabella Hayuelos Exhibit",
        title_fr: "Stand d'Exposition Falabella Hayuelos",
        category: "commercial",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899535/1023389_oyknuw.jpg",
        description_en: "Large retail exhibition display designed for the Hayuelos branch. Built with modular pieces to allow quick setup and teardown, maintaining high-impact brand visibility.",
        description_fr: "Grand présentoir d'exposition de détail conçu pour la succursale de Hayuelos. Conçu de manière modulaire pour un montage rapide.",
        specs: { scale: "1:20", materials_en: "MDF structure, Acrylic, High-resolution print wrap", materials_fr: "Structure MDF, Acrylique, Habillage imprimé haute res.", year: "2013", client: "Falabella Colombia" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899994/fallabella/large_484522_aB2L6o6xlSXNKgwrRkFsY2ICL_svkeew.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900010/fallabella/large_484522_aGyhLDZl3QFCrosHaUe4xqvSn_kabahx.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899998/fallabella/large_484522_gSXtuZd5C2PJsZ0cxNliSIFt__dhfzhj.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900000/fallabella/large_484522_kvw_OxpYZZ7nTP3mABuB_4f_m_ruizna.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900001/fallabella/large_484522_LHSqgybDem3JgFlHr4nbsA6rt_sdsb9f.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900004/fallabella/large_484522_WOU9bgNYfbCLgAqqhT3Ij8c_k_oswnbo.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900011/fallabella/large_484522_Z872Q_S7IMfy5sBZoDlucqWvY_cpcy9x.jpg"
        ]
    },
     {
        id: "2251155",
        title_en: "100 Years Furniture Prototype",
        title_fr: "Prototype Mobilier 100 Ans",
        category: "furniture",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899541/2251155_dywjb2.jpg",
        description_en: "Concept furniture design exploring structural longevity. Engineered to stand the test of time through robust joints, modular replacement options, and solid hardwood elements.",
        description_fr: "Concept de mobilier explorant la longévité structurelle. Conçu pour durer grâce à des joints robustes, des pièces modulaires remplaçables et du bois massif.",
        specs: { scale: "1:5", materials_en: "Solid ash wood, Brass fasteners, Vegetable oil finish", materials_fr: "Bois de frêne massif, Attaches en laiton, Fini à l'huile végétale", year: "2022", client: "Exhibition Entry" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899541/2251155_dywjb2.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900051/kitchenaid_100/large_484522_uz5uaergdlvcpxupa_wzkx9fv_pjeuev.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900050/kitchenaid_100/large_484522_tglycncoabdt2adn7txga04oc_ig7llz.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900047/kitchenaid_100/large_484522_ou2_biciscarrh2rx6janixcn_bcf8tl.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900046/kitchenaid_100/large_484522_he34yqfntw9mb_hrnbvfymcvg_vuz3cc.jpg"
        ]
    },
     {
        id: "1022271",
        title_en: "LG Smart Zone Exhibit",
        title_fr: "Zone d'Exposition LG Smart Zone",
        category: "pop",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899534/1022271_pef8pn.jpg",
        description_en: "Interactive brand display zone engineered for department stores. Integrates electronic screens, hidden security wireways, and glowing acrylic brand backlights.",
        description_fr: "Espace d'exposition interactif développé pour les grands magasins. Intègre des écrans, des câbles cachés et des rétroéclairages en acrylique.",
        specs: { scale: "1:15", materials_en: "Gloss laminate, Translucent acrylic, LED lights", materials_fr: "Stratifié brillant, Acrylique translucide, Éclairage LED", year: "2012", client: "LG Electronics" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900069/lg/large_484522_baUVwLdu6uoHEV5l3vRpwZNLO_dxskcj.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900070/lg/large_484522_erNowRTbkeAJEA8xaTGUTzk4N_pwijpx.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900072/lg/large_484522_wTdvXVUupQFAEjox4mERJKTtY_twlehe.jpg"
        ]
    },
    {
        id: "1023390",
        title_en: "Toshiba Commercial Exhibition Stand",
        title_fr: "Stand de Salon Commercial Toshiba",
        category: "commercial",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900193/toshiba/large_484522_8jp7_zqg5axmztk0okwqp3zip_yihu7w.jpg",
        description_en: "Large-scale interactive brand booth designed for consumer electronics trade shows, featuring integrated video walls and product demo desks.",
        description_fr: "Grand stand de marque interactif conçu pour les salons d'électronique grand public. Intègre des murs d'écrans et des bureaux de démonstration.",
        specs: { scale: "1:25", materials_en: "Aluminum truss structures, Plexiglass, LED screens", materials_fr: "Structures d'aluminium, Plexiglass, Écrans LED", year: "2013", client: "Toshiba México" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900193/toshiba/large_484522_8jp7_zqg5axmztk0okwqp3zip_yihu7w.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900195/toshiba/large_484522_aefmunjwgx3yevdsdctojsgul_pllxbo.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900196/toshiba/large_484522_bxyise9o08thrituijj84flve_vapsoq.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900198/toshiba/large_484522_ipxe223iy_wk9qzmhhothoj8y_dtzgu9.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900199/toshiba/large_484522_xvxxosdyf0etr6b0hmrr3h84r_rrghht.jpg"
        ]
    },
    {
        id: "1079679",
        title_en: "Diletto Cafe Coffee Cup Box",
        title_fr: "Présentoir de Tasses Diletto Café",
        category: "pop",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899535/1079679_oug8fi.jpg",
        description_en: "Custom point-of-sale display stand designed for coffee cups, shaped visually like an oversized branding box to increase retail shelf presence.",
        description_fr: "Présentoir de point de vente personnalisé conçu pour les tasses à café, en forme de boîte géante pour optimiser l'impact visuel.",
        specs: { scale: "1:2", materials_en: "Cardboard, Vacuum-formed plastic, Offset print", materials_fr: "Carton, Plastique thermoformé, Impression offset", year: "2014", client: "Diletto Café" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899985/diletto/484522_a97kqwijuuplxeqcmeiznvkzl_gvgf15.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899988/diletto/484522_br8lva7jhxqri7kzo8fibqlx2_roirwh.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899990/diletto/484522_ih8x4ae2ktmlrrhkwd4e8g4i__aczawf.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899992/diletto/484522_pwl6vejfg95cnfr2pra53mdw__lbye0c.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899984/diletto/484522_rdyhlqaxzjxgqbgavwdva4bzz_gvlx8e.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899986/diletto/484522_zpnesetrruy30rakh9tg48f93_xj6tjy.jpg"
        ]
    },
    {
        id: "1022381",
        title_en: "Coca Cola London 2012 Display",
        title_fr: "Présentoir Coca Cola Londres 2012",
        category: "pop",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899534/1022381_aruves.jpg",
        description_en: "Limited edition promotional stand designed for Coca Cola's sponsorship campaign of the London 2012 Olympic Games.",
        description_fr: "Présentoir promotionnel en édition limitée conçu pour la campagne de parrainage de Coca-Cola lors des Jeux Olympiques de Londres 2012.",
        specs: { scale: "1:10", materials_en: "Corrugated board, Styrene header, Plastic hooks", materials_fr: "Carton ondulé, En-tête en styrène, Crochets en plastique", year: "2012", client: "The Coca-Cola Company" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899990/coca-cola-floorstand/large_484522_edmmmlmla_0lrahcc8utbjsah_dbrqu6.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900017/coca-cola-floorstand/large_484522_fphbr499jpvo2l8armeic5vyu_cibvjs.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900013/coca-cola-floorstand/large_484522_frv07v7roi4qjsdncaiprjntb_vrzmz9.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900015/coca-cola-floorstand/large_484522_fw6tkdbd4a26exyehekcvwx2__phs9et.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900000/coca-cola-floorstand/large_484522_glfddov_wwzpvuninat9df976_lk7o49.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900020/coca-cola-floorstand/large_484522_iun30t2oyunuikobk2l6vpgxz_mdgzyu.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900020/coca-cola-floorstand/large_484522_nrfapgrl7crulm9ixeh4datmm_j42zxu.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899987/coca-cola-floorstand/large_484522_ygfoz05bpgujqqtc2qjsu37z8_cl1lxt.jpg"
        ]
    },
    {
        id: "1022406",
        title_en: "Coca Cola 3x3 & 4x4 Exhibit Display",
        title_fr: "Stand d'Exposition Coca Cola 3x3 & 4x4",
        category: "commercial",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899534/1022406_yy7fs7.jpg",
        description_en: "Modular exhibition stand designed to scale from 3x3 meters to 4x4 meters, featuring quick-locking aluminum joints and tension fabric prints.",
        description_fr: "Stand d'exposition modulaire extensible de 3x3m à 4x4m, doté de raccords d'aluminium autobloquants et de toiles tendues imprimées.",
        specs: { scale: "1:20", materials_en: "Aluminum profile extrusion, Stretch polyester fabric", materials_fr: "Profilés d'aluminium extrudé, Toile polyester extensible", year: "2012", client: "The Coca-Cola Company" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900012/coca-cola/large_484522_67p0PRlmzRr4a7DOh3hhJqt94_dqugec.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899996/coca-cola/large_484522_AJRBKVWGA77s3I9CEv4_PCH8r_tfkceu.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900003/coca-cola/large_484522_HD4e3NfIyjVYVFntgsa3ihTBK_twxx5e.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900028/coca-cola/large_484522_sajeesaRZ99Ro8d_trtQSI6W5_qkmxjj.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900027/coca-cola/large_484522_YsSkcVo7OG2YKTl9FVsrjb8V__vpx4ce.jpg"
        ]
    },
    {
        id: "1548216",
        title_en: "Panasonic Wearable Camera Concept",
        title_fr: "Concept Caméra Portative Panasonic",
        category: "pop",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899536/1548216_in3owh.jpg",
        description_en: "Industrial design concept exploring user ergonomics, waterproofing, and quick-attach helmet mounts for outdoor recording cameras.",
        description_fr: "Concept de design industriel étudiant l'ergonomie, l'étanchéité et les fixations rapides sur casque pour caméra de sport.",
        specs: { scale: "1:1", materials_en: "ABS plastic, Silicon grips, Polycarbonate lens shell", materials_fr: "Plastique ABS, Poignées silicone, Lentille polycarbonate", year: "2013", client: "Concept study" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900105/panasonic-camera/large_484522_6iawybriqdavplqr6opbjszfj_vz9jqz.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900107/panasonic-camera/large_484522_ap4eo9y0oko06mr5u4cbhtpjq_xkaqyq.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900108/panasonic-camera/large_484522_icq2jfevrlvdgdcezpwxxc24v_nyizpb.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900110/panasonic-camera/large_484522_uxntvqljdmgzxc2fkcbm9x_mc_u1n4hx.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900111/panasonic-camera/large_484522_vlooece77iejojhtqykiqgbrh_vufj7a.jpg"
        ]
    },
    {
        id: "1548219",
        title_en: "Electrolux Itinerant Furniture",
        title_fr: "Stand Mobile Événementiel Electrolux",
        category: "commercial",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899536/1548219_kisc2o.jpg",
        description_en: "Mobile demonstration unit built for active live-cooking displays. Features wheels, fold-down prep tables, and fully functional induction burners.",
        description_fr: "Unité de démonstration mobile conçue pour le live-cooking. Comprend des roues, des plateaux rabattables et des plaques à induction.",
        specs: { scale: "1:10", materials_en: "Stainless steel framing, Solid wood table, Heavy caster wheels", materials_fr: "Châssis acier inox, Plateau en bois massif, Roues pivotantes", year: "2014", client: "Electrolux" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900025/electrolux-stand/large_484522_cxilwrhxo96_zlsoh7sd__fdo_epndcz.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900026/electrolux-stand/large_484522_h7fp_hgugwlsj92amrtjqyz0k_jgofie.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900029/electrolux-stand/large_484522_i2wtfh0ljb3235x8yc8rohe3h_kzmqws.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900022/electrolux-stand/large_484522_qhv38xgvrzijorotanfbjjq2x_cj26xi.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900030/electrolux-stand/large_484522_r5e3gvrgyolhq_y8jnqgari8k_z7wbzl.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900032/electrolux-stand/large_484522_sft85fvvm0pojz857vqvglxlb_cztjzo.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900035/electrolux-stand/large_484522_wckflcwtkqtnmrrkkzcto70ao_ogezsh.jpg"
        ]
    },
    {
        id: "1548220",
        title_en: "Electrolux Retail Accessories",
        title_fr: "Présentoirs Accessoires Electrolux",
        category: "commercial",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899904/accesories-electrolux/large_484522_oookl_uxqvyjrlle_pv8ybohh_yrfjah.jpg",
        description_en: "Custom retail accessory display cases designed for Electrolux premium appliances. Features high-quality materials and integrated branding.",
        description_fr: "Présentoirs d'accessoires sur mesure conçus pour la gamme d'appareils haut de gamme Electrolux. Finitions soignées et logo intégré.",
        specs: { scale: "1:10", materials_en: "Acrylic, Steel, Painted MDF", materials_fr: "Acrylique, Acier, MDF peint", year: "2014", client: "Electrolux" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899904/accesories-electrolux/large_484522_oookl_uxqvyjrlle_pv8ybohh_yrfjah.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899904/accesories-electrolux/large_484522_wytqvkwtd26hfuuw2dgq2pdfp_u2te77.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899905/accesories-electrolux/large_484522_xahnlsbrm7u8be0q9jupfknh5_nuyd7y.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899906/accesories-electrolux/large_484522_xiioaxk5h43rsryyru87lujag_vm0lpo.jpg"
        ]
    },
    {
        id: "1022382",
        title_en: "Coca Cola Floorstand Display",
        title_fr: "Présentoir de Sol Coca-Cola",
        category: "pop",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900013/coca-cola-floorstand/large_484522_frv07v7roi4qjsdncaiprjntb_vrzmz9.jpg",
        description_en: "Point-of-sale corrugated cardboard display stand designed for Coca-Cola's promotional product range, optimized for high structural strength and eye-catching aesthetics.",
        description_fr: "Présentoir de sol en carton ondulé conçu pour les promotions Coca-Cola. Optimisé pour résister aux charges et attirer l'attention des clients.",
        specs: { scale: "1:5", materials_en: "Corrugated Cardboard, Glossy offset print", materials_fr: "Carton ondulé, Impression offset brillante", year: "2012", client: "The Coca-Cola Company" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900013/coca-cola-floorstand/large_484522_frv07v7roi4qjsdncaiprjntb_vrzmz9.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899990/coca-cola-floorstand/large_484522_edmmmlmla_0lrahcc8utbjsah_dbrqu6.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900017/coca-cola-floorstand/large_484522_fphbr499jpvo2l8armeic5vyu_cibvjs.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900015/coca-cola-floorstand/large_484522_fw6tkdbd4a26exyehekcvwx2__phs9et.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900000/coca-cola-floorstand/large_484522_glfddov_wwzpvuninat9df976_lk7o49.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900020/coca-cola-floorstand/large_484522_iun30t2oyunuikobk2l6vpgxz_mdgzyu.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900020/coca-cola-floorstand/large_484522_nrfapgrl7crulm9ixeh4datmm_j42zxu.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899987/coca-cola-floorstand/large_484522_ygfoz05bpgujqqtc2qjsu37z8_cl1lxt.jpg"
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
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900018/ecko-bottles/large_484522_ma80njvgvqpcxbss0pcj4kzwg_dcumb0.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900023/ecko-bottles/large_484522_h9oabutc2bzcdfdwporwz8i_y_qvawy1.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900016/ecko-bottles/large_484522_ydqa8dlzrmcr8njrsd23khteb_ddcwos.jpg"
        ]
    },
    {
        id: "2005370",
        title_en: "Healthcare Clinic Space Planning",
        title_fr: "Aménagement d'une Clinique Médicale",
        category: "interior",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900034/hospital/large_484522_6275i9htpljwjxkr6wepg8tha_kthetx.jpg",
        description_en: "Interior spatial design and furniture planning for clinical/hospital environments, optimizing user flow, sanitation standards, and patient comfort.",
        description_fr: "Aménagement intérieur et disposition du mobilier pour les environnements cliniques et hospitaliers. Flux optimisés et normes sanitaires respectées.",
        specs: { scale: "1:100", materials_en: "Antibacterial finishes, Tempered glass, Vinyl flooring", materials_fr: "Finis antibactériens, Verre trempé, Revêtement vinyle", year: "2018", client: "Medical Group" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900034/hospital/large_484522_6275i9htpljwjxkr6wepg8tha_kthetx.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900005/hospital/large_484522_6xuyl5m02gas70ygg4gwo9j3o_gdkimv.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900006/hospital/large_484522_a6igjyrp5ozm7udplsvu9goy6_izgwhh.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900007/hospital/large_484522_bdxyqxuzswmmeqliuthdzmy6l_rlrys1.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900031/hospital/large_484522_bmb9ir3nlkd3jzlugajipum3a_essjuh.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899993/hospital/large_484522_ffyzubwmgwy6_wgcyb6_s_zfr_eoyojw.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900008/hospital/large_484522_flvg4yq8dcnjaxfbgnvkgazju_yfzepj.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900009/hospital/large_484522_g5en2pfz8cf3nkweltud_x5ac_arsn1x.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900036/hospital/large_484522_hs0ywqtptmz6mxhkijhlbbo8h_zhxxj5.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900037/hospital/large_484522_igskg_mlh4t0efdv9muhrbjra_lodq6p.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900038/hospital/large_484522_jzcrtysgjbm7onz9kxuj8ejal_ogackl.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900039/hospital/large_484522_k7sm5bbzs4sycinnssiljvohm_qlce5q.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900040/hospital/large_484522_oforyr_wkrzpw6vaxnuqjtych_xr5byy.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900041/hospital/large_484522_qypokhevu2b4ckmfcmiijak85_jumod2.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900043/hospital/large_484522_sowmp8wymjrly3krpktlv50ed_frokrz.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900044/hospital/large_484522_thgscfcjyrkiibhebvinb8zno_zvttfj.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900045/hospital/large_484522__bcfrjtfdor79ayrfo7r4vj0d_vzhbg9.jpg"
        ]
    },
    {
        id: "2251156",
        title_en: "KitchenAid 100 Years Anniversary Stand",
        title_fr: "Zone Démo Centenaire KitchenAid",
        category: "commercial",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900047/kitchenaid_100/large_484522_ou2_biciscarrh2rx6janixcn_bcf8tl.jpg",
        description_en: "High-impact retail experience zone and modular display stand celebrating KitchenAid's centenary milestone, showcasing premium mixers and appliances.",
        description_fr: "Espace promotionnel haut de gamme et stand modulaire célébrant les 100 ans de KitchenAid. Met en valeur les robots de cuisine et appareils.",
        specs: { scale: "1:20", materials_en: "Polished wood, Stainless steel, Acrylic lightboxes", materials_fr: "Bois poli, Acier inoxydable, Caissons lumineux acrylique", year: "2019", client: "KitchenAid" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900047/kitchenaid_100/large_484522_ou2_biciscarrh2rx6janixcn_bcf8tl.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900046/kitchenaid_100/large_484522_he34yqfntw9mb_hrnbvfymcvg_vuz3cc.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900049/kitchenaid_100/large_484522_ssahy0c0bl2xtucqgmxszzmu9_f7gr6h.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900050/kitchenaid_100/large_484522_tglycncoabdt2adn7txga04oc_ig7llz.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779900051/kitchenaid_100/large_484522_uz5uaergdlvcpxupa_wzkx9fv_pjeuev.jpg"
        ]
    },
    {
        id: "1022367",
        title_en: "Bosch Heater Column",
        title_fr: "Colonne Démo Chauffe-Eau Bosch",
        category: "pop",
        image: "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899533/1022367_nabdvq.jpg",
        description_en: "Point-of-sale demonstration unit designed for Bosch heaters. Shows the inner components of water heaters in a retail environment while respecting brand visual guidelines.",
        description_fr: "Présentoir de démonstration conçu pour les radiateurs Bosch. Révèle le mécanisme interne tout en respectant l'identité visuelle de la marque.",
        specs: { scale: "1:5", materials_en: "Sheet metal, Plexiglass, Screen-printed branding", materials_fr: "Tôle métallique, Plexiglass, Sérigraphie de marque", year: "2012", client: "Robert Bosch GmbH" },
        gallery: [
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899953/bosch/large_484522_8M7kmlU_MPY9zhrt0yqw88ks4_uu0zty.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899954/bosch/large_484522_s9initBYOVGt8LAGg5G3J3nbd_htpwml.jpg",
            "https://res.cloudinary.com/dpo2dbbtb/image/upload/v1779899955/bosch/large_484522__T9ZzPc7kxCvZMAp_lphAuSfH_vqrn0x.jpg"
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
