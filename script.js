document.addEventListener('DOMContentLoaded', () => {

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                // Opcional: remover la clase si quieres que la animación se repita
                // entry.target.classList.remove('visible'); 
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll, .slide-left, .slide-right');
    animatedElements.forEach(el => observer.observe(el));

    // --- DICCIONARIO DE TRADUCCIONES ---
    const translations = {
        nav_somos_pioneer: { es: 'Somos Pioneer', en: 'About Pioneer' },
        nav_fondos: { es: 'Fondos de Inversión', en: 'Investment Funds' },
        nav_gobernabilidad: { es: 'Gobernabilidad Corporativa', en: 'Corporate Governance' },
        nav_noticias: { es: 'Noticias', en: 'News' },
        nav_biblioteca: { es: 'Biblioteca', en: 'Library' },
        video_placeholder: { es: 'Espacio reservado para el video', en: 'Video placeholder' },
        valor_1: { es: 'Nos trazamos una línea que crece en espiral. Abriendo caminos. Innovando.', en: 'We trace a line that grows in a spiral. Opening paths. Innovating.' },
        valor_2: { es: 'Impulsados por capital 100% dominicano y procurando que el beneficio retorne para todos.', en: 'Driven by 100% Dominican capital and ensuring that the benefit returns to all.' },
        valor_3: { es: 'Expandiendo el capital de nuestros inversionistas. Para crear un mejor futuro... PARA TODOS', en: 'Expanding our investors\' capital. To create a better future... FOR ALL' },
        que_hacemos_title: { es: '¿Qué hacemos?', en: 'What We Do' },
        que_hacemos_p1: { es: 'Pioneer es una Sociedad Administradora de Fondos de Inversión líder en el mercado de capitales de la República Dominicana. Nos hemos caracterizado por fortalecer cada día una posición de liderazgo en la industria y mantener el entusiasmo y enfoque de continuar siendo pioneros en el mercado de fondos de inversión en el país – siempre bajo los lineamientos de eficiencia, profesionalidad y transparencia.', en: 'Pioneer is a leading Investment Fund Management Company in the capital market of the Dominican Republic. We have been characterized by strengthening our leadership position in the industry every day and maintaining the enthusiasm and focus to continue being pioneers in the country\'s investment fund market – always under the guidelines of efficiency, professionalism, and transparency.' },
        que_hacemos_p2: { es: 'Nos especializamos en administrar fondos de terceros, a través de patrimonios independientes llamados Fondos de Inversión. Contamos con un equipo altamente calificado que suma más de 30 años de experiencia en el ámbito de los negocios financieros y bancarios.', en: 'We specialize in managing third-party funds, through independent estates called Investment Funds. We have a highly qualified team with more than 30 years of experience in the financial and banking business field.' },
        impacto_title: { es: 'Invertimos con el objetivo de impactar.', en: 'We invest with the goal of making an impact.' },
        impacto_p1: { es: 'Somos la primera SAFI en registrar un Fondo de Inversión; un Fondo Inmobiliario; recibir fondos de inversionistas institucionales; invertir en el Sector Turismo; invertir en el Sector de Zonas Francas; y registrar un Fondo de Impacto Social en el mercado de valores de la República Dominicana.', en: 'We are the first SAFI to register an Investment Fund; a Real Estate Fund; receive funds from institutional investors; invest in the Tourism Sector; invest in the Free Trade Zone Sector; and register a Social Impact Fund in the stock market of the Dominican Republic.' },
        impacto_p2: { es: 'Todo lo hacemos basado en nuestros principios, que definen nuestro carácter y cultura. Son las convicciones compartidas que aportamos a nuestra conducta profesional y personal. Son una fortaleza fundamental y única de nuestro negocio.', en: 'Everything we do is based on our principles, which define our character and culture. They are the shared convictions that we bring to our professional and personal conduct. They are a fundamental and unique strength of our business.' },
        principio_conocimiento_title: { es: 'Conocimiento', en: 'Knowledge' },
        principio_conocimiento_p: { es: 'Creemos en el saber como fundamento de la excelencia y la profesionalidad, para hacer sostenible lo que hacemos.', en: 'We believe in knowledge as the foundation of excellence and professionalism, to make what we do sustainable.' },
        principio_relacion_title: { es: 'Relación', en: 'Relationship' },
        principio_relacion_p: { es: 'Trabajamos para merecer la confianza de nuestros clientes y generar alianzas de largo plazo que fortalezcan el vínculo y el negocio.', en: 'We work to earn the trust of our clients and generate long-term alliances that strengthen the bond and the business.' },
        principio_etica_title: { es: 'Ética', en: 'Ethics' },
        principio_etica_p: { es: 'Nuestras decisiones y acciones se basan en hacer lo correcto y en respetar la integridad y principios de quienes interactúan con nosotros.', en: 'Our decisions and actions are based on doing what is right and respecting the integrity and principles of those who interact with us.' },
        principio_transparencia_title: { es: 'Transparencia', en: 'Transparency' },
        principio_transparencia_p: { es: 'Creemos en la objetividad del trabajo y somos diáfanos y claros en nuestras relaciones.', en: 'We believe in the objectivity of work and are transparent and clear in our relationships.' },
        conozca_fondos: { es: 'Conozca Nuestros Fondos', en: 'Discover Our Funds' },
        fondo_1_name: { es: 'Fondo de Inversión Cerrado Pioneer United Renta Fija', en: 'Pioneer United Fixed Income Closed-End Investment Fund' },
        fondo_2_name: { es: 'Fondo de Inversión Cerrado Inmobiliaria Pioneer', en: 'Pioneer Real Estate Closed-End Investment Fund' },
        fondo_3_name: { es: 'Fondo Cerrado de Desarrollo de Sociedades Pioneer', en: 'Pioneer Corporate Development Closed-End Fund' },
        fondo_4_name: { es: 'Fondo de Inversión Cerrado Pioneer Inmobiliario II', en: 'Pioneer Real Estate II Closed-End Investment Fund' },
        fondo_5_name: { es: 'Fondo de Inversión Cerrado de Desarrollo con Impacto Social Pioneer', en: 'Pioneer Social Impact Development Closed-End Investment Fund' },
        fondo_6_name: { es: 'Fondo de Inversión Cerrado de Desarrollo de Sociedades Pioneer II', en: 'Pioneer Corporate Development II Closed-End Investment Fund' },
        fondo_7_name: { es: 'Fondo de Inversión Cerrado de Desarrollo con Impacto Social Pioneer II', en: 'Pioneer Social Impact Development II Closed-End Investment Fund' },
        noticias_title: { es: 'Últimas Actualizaciones', en: 'Latest Updates' },
        noticias_subtitle: { es: 'Mantente informado sobre nuestros últimos logros y perspectivas del mercado', en: 'Stay informed about our latest achievements and market outlook' },
        noticia1_title: { es: 'Desempeño Q3 de Fondos Supera Expectativas', en: 'Q3 Fund Performance Exceeds Expectations' },
        noticia1_excerpt: { es: 'Nuestro portafolio diversificado continúa entregando rendimientos sólidos, con todos los fondos superando los benchmarks del mercado.', en: 'Our diversified portfolio continues to deliver strong returns, with all funds outperforming market benchmarks.' },
        noticia2_title: { es: 'Lanzamiento de Nueva Iniciativa de Inversión Sostenible', en: 'Launch of New Sustainable Investment Initiative' },
        noticia2_excerpt: { es: 'Pioneer Funds anuncia compromiso con principios ESG con nueva estrategia de inversión verde.', en: 'Pioneer Funds announces commitment to ESG principles with a new green investment strategy.' },
        noticia3_title: { es: 'Premio a Excelencia en Cumplimiento Regulatorio', en: 'Award for Excellence in Regulatory Compliance' },
        noticia3_excerpt: { es: 'Reconocidos por autoridades nacionales por gobernabilidad destacada y prácticas transparentes de reporte.', en: 'Recognized by national authorities for outstanding governance and transparent reporting practices.' },
        leer_mas: { es: 'Leer Más &rarr;', en: 'Read More &rarr;' },
        ver_todas_noticias: { es: 'Ver Todas las Noticias', en: 'View All News' },
        footer_enlaces_clave: { es: 'ENLACES CLAVE', en: 'KEY LINKS' },
        footer_explora: { es: 'EXPLORA PIONEER', en: 'EXPLORE PIONEER' },
        footer_negocio: { es: 'Nuestro Negocio', en: 'Our Business' },
        footer_contactanos: { es: 'CONTÁCTANOS', en: 'CONTACT US' },
        footer_medios_contacto: { es: 'Medios de Contacto', en: 'Contact Methods' },
        footer_horario: { es: 'Horario', en: 'Hours' },
        footer_dias: { es: 'Lunes a Viernes', en: 'Monday to Friday' },
        
        // --- NUEVAS TRADUCCIONES GOBERNABILIDAD ---
        nav_comites_apoyo: { es: 'Comités de Apoyo', en: 'Support Committees' },
        nav_comite_inversiones: { es: 'Comité de Inversiones', en: 'Investment Committees' },
        nav_informes_gobernabilidad: { es: 'Informes del Gobierno Corporativo', en: 'Corporate Governance Reports' },
        
        gob_apoyo_title: { es: 'Comités de Apoyo del Consejo de Administración', en: 'Board of Directors Support Committees' },
        gob_apoyo_intro: { es: 'El Consejo de Administración es asistido por un conjunto de Comités de Apoyo con el objetivo de eficientizar el logro de las metas y propósitos estratégicos de la sociedad.', en: 'The Board of Directors is assisted by a set of Support Committees with the objective of streamlining the achievement of the company\'s strategic goals and purposes.' },
        gob_riesgo_title: { es: 'Comité de Riesgo', en: 'Risk Committee' },
        gob_riesgo_desc: { es: 'El Comité de Riesgo asiste al Consejo de Administración en cumplimiento de sus responsabilidades de supervisión en relación con la gestión de riesgo, sin perjuicio de lo dispuesto por la normativa especial vigente en materia de riesgos.', en: 'The Risk Committee assists the Board of Directors in fulfilling its oversight responsibilities regarding risk management, without prejudice to the provisions of special current regulations on risk.' },
        gob_auditoria_title: { es: 'Comité de Auditoría y Cumplimiento', en: 'Audit and Compliance Committee' },
        gob_auditoria_desc: { es: 'El Comité de Auditoría y Cumplimiento asiste al Consejo de Administración en su función de supervisión mediante la evaluación de los procedimientos contables y de control interno, la forma de relacionarse con el auditor externos y de cuentas y en general las obligaciones de cumplimiento regulatorio y la revisión del ambiente de control de la sociedad incluido el sistema de gestión de riesgos implementado.', en: 'The Audit and Compliance Committee assists the Board of Directors in its oversight function by evaluating accounting and internal control procedures, the relationship with external and accounts auditors, and general regulatory compliance obligations and the review of the company\'s control environment, including the implemented risk management system.' },
        gob_nombramiento_title: { es: 'Comité de Nombramiento y Remuneraciones', en: 'Nomination and Remuneration Committee' },
        gob_nombramiento_desc: { es: 'El Comité de Nombramiento y Remuneraciones apoya al Consejo de Administración en el ejercicio de sus funciones de carácter decisorio o de asesoría asociadas a las materias de nombramientos y remuneración de los miembros del consejo de administración y alta gerencia.', en: 'The Nomination and Remuneration Committee supports the Board of Directors in the exercise of its decision-making or advisory functions related to the appointment and remuneration of the members of the board of directors and senior management.' },
        
        gob_inversiones_title: { es: 'Comités de Inversiones', en: 'Investment Committees' },
        gob_inversiones_intro: { es: 'Los Comités de Inversiones son los órganos responsables de evaluar, recomendar y aprobar los lineamientos para la toma de decisiones de inversión de los recursos que serán ejecutados por el Administrador de cada Fondo y están conformados por un número impar no menor de tres (3) personas físicas de reconocido prestigio. Estos comités cuentan con un Reglamento de Funcionamiento a través del cual se rige su gestión.', en: 'The Investment Committees are the bodies responsible for evaluating, recommending, and approving the guidelines for investment decisions of the resources to be executed by the Administrator of each Fund and are composed of an odd number of no less than three (3) individuals of recognized prestige. These committees have a Rules of Procedure that governs their management.' },
        
        fund_name_impacto_social_2: { es: 'Fondo de Inversión Cerrado de Desarrollo con Impacto Social Pioneer II', en: 'Pioneer Social Impact Development Closed-End Investment Fund II' },
        fund_name_desarrollo_sociedades: { es: 'Fondo Cerrado de Desarrollo de Sociedades Pioneer', en: 'Pioneer Corporate Development Closed-End Fund' },
        fund_name_inmobiliaria_2: { es: 'Fondo Cerrado de Inversión Inmobiliaria Pioneer II', en: 'Pioneer Real Estate II Closed-End Investment Fund' },
        fund_name_impacto_social_1: { es: 'Fondo Cerrado de Impacto Social Pioneer', en: 'Pioneer Social Impact Closed-End Fund' },
        fund_name_desarrollo_sociedades_2: { es: 'Fondo Cerrado de Desarrollo de Sociedades Pioneer II', en: 'Pioneer Corporate Development II Closed-End Fund' },
        role_admin_fondo: { es: 'Administradora del Fondo', en: 'Fund Administrator' },

        gob_informes_title: { es: 'Informes de Gobierno Corporativo', en: 'Corporate Governance Reports' },
        gob_informes_search_placeholder: { es: 'Busca la información de tu interés', en: 'Search for information of interest' },
        
        report_2024: { es: 'Informe Anual Gobierno Corporativo 2024', en: 'Annual Corporate Governance Report 2024' },
        date_may_2025: { es: '14 de mayo de 2025', en: 'May 14, 2025' },
        report_2023: { es: 'Informe de Gobierno Corporativo 2023', en: 'Corporate Governance Report 2023' },
        date_jul_2024: { es: '2 de julio de 2024', en: 'July 2, 2024' },
        report_2022: { es: 'Informe de Gobierno Corporativo 2022', en: 'Corporate Governance Report 2022' },
        date_may_2023: { es: '12 de mayo de 2023', en: 'May 12, 2023' },
        report_2021: { es: 'Informe de Gobierno Corporativo 2021', en: 'Corporate Governance Report 2021' },
        date_jun_2022: { es: '28 de junio de 2022', en: 'June 28, 2022' },
        report_2020: { es: 'Informe de Gobierno Corporativo 2020', en: 'Corporate Governance Report 2020' },
        date_mar_2022_1: { es: '15 de marzo de 2022', en: 'March 15, 2022' },
        report_2019: { es: 'Informe de Gobierno Corporativo 2019', en: 'Corporate Governance Report 2019' },
        date_mar_2022_2: { es: '15 de marzo de 2022', en: 'March 15, 2022' },
        report_2018: { es: 'Informe de Gobierno Corporativo 2018', en: 'Corporate Governance Report 2018' },
        date_mar_2022_3: { es: '15 de marzo de 2022', en: 'March 15, 2022' },

        // --- TRADUCCIONES FONDOS DETALLE ---
        fondo_renta_fija_title: { es: 'Fondo de Inversión Cerrado Pioneer United Renta Fija', en: 'Pioneer United Fixed Income Closed-End Investment Fund' },
        fondo_renta_fija_desc: { es: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', en: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
        fondo_inmobiliaria_title: { es: 'Fondo de Inversión Cerrado Inmobiliaria Pioneer', en: 'Pioneer Real Estate Closed-End Investment Fund' },
        fondo_inmobiliaria_desc: { es: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus magna, vel scelerisque nisl consectetur et.', en: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus magna, vel scelerisque nisl consectetur et.' },
        fondo_desarrollo_sociedades_title: { es: 'Fondo Cerrado de Desarrollo de Sociedades Pioneer', en: 'Pioneer Corporate Development Closed-End Fund' },
        fondo_desarrollo_sociedades_desc: { es: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.', en: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.' },
        fondo_inmobiliario_ii_title: { es: 'Fondo de Inversión Cerrado Pioneer Inmobiliario II', en: 'Pioneer Real Estate II Closed-End Investment Fund' },
        fondo_inmobiliario_ii_desc: { es: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam porta sem malesuada magna mollis euismod.', en: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam porta sem malesuada magna mollis euismod.' },
        fondo_impacto_social_title: { es: 'Fondo de Inversión Cerrado de Desarrollo con Impacto Social Pioneer', en: 'Pioneer Social Impact Development Closed-End Investment Fund' },
        fondo_impacto_social_desc: { es: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id ligula porta felis euismod semper.', en: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id ligula porta felis euismod semper.' },
        fondo_desarrollo_sociedades_ii_title: { es: 'Fondo de Inversión Cerrado de Desarrollo de Sociedades Pioneer II', en: 'Pioneer Corporate Development II Closed-End Fund' },
        fondo_desarrollo_sociedades_ii_desc: { es: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ullamcorper nulla non metus auctor fringilla.', en: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ullamcorper nulla non metus auctor fringilla.' },
        fondo_impacto_social_ii_title: { es: 'Fondo de Inversión Cerrado de Desarrollo con Impacto Social Pioneer II', en: 'Pioneer Social Impact Development II Closed-End Investment Fund' },
        fondo_impacto_social_ii_desc: { es: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam id dolor id nibh ultricies vehicula ut id elit.', en: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam id dolor id nibh ultricies vehicula ut id elit.' },
        
        fondo_stat_title: { es: 'Valoración de la Cuota', en: 'Unit Valuation' },
        fondo_stat_valor_cuota: { es: 'Valor Cuota', en: 'Unit Value' },
        fondo_stat_valor_anterior: { es: 'Valor Cuota Anterior', en: 'Previous Unit Value' },
        fondo_stat_patrimonio: { es: 'Patrimonio', en: 'Assets Under Management' },
        fondo_stat_total_cuotas: { es: 'Total Cuotas', en: 'Total Units' },
        fondo_stat_n_aportantes: { es: 'N° Aportantes', en: 'No. of Unitholders' },
        
        fondo_rend_title: { es: 'Rendimientos RD$ (se consideran dividendos repartidos hasta la fecha)', en: 'Returns RD$ (dividends distributed to date are considered)' },
        fondo_rend_dolares_title: { es: 'Valor Cuota en Dólares (%)', en: 'Unit Value in Dollars (%)' },
        fondo_volatilidad_title: { es: 'Volatilidad', en: 'Volatility' },
        
        fondo_periodo_inicio: { es: 'Desde su inicio', en: 'Since Inception' },
        fondo_periodo_30d: { es: 'Últimos 30 días', en: 'Last 30 days' },
        fondo_periodo_90d: { es: 'Últimos 90 días', en: 'Last 90 days' },
        fondo_periodo_180d: { es: 'Últimos 180 días', en: 'Last 180 days' },
        fondo_periodo_365d: { es: 'Últimos 365 días', en: 'Last 365 days' },
        
        fondo_comite_title: { es: 'Comité de Inversión', en: 'Investment Committee' },
        fondo_comite_desc: { es: 'El Comité de Inversión está formado por profesionales con experiencia reconocida en distintos campos de inversión. Cada miembro aporta su conocimiento para la toma de decisiones estratégicas del fondo.', en: 'The Investment Committee is composed of professionals with recognized experience in different investment fields. Each member contributes their knowledge to make strategic decisions for the fund.' },
        fondo_comite_presidente: { es: 'Presidente', en: 'President' },
        fondo_comite_vicepresidente: { es: 'Vicepresidente', en: 'Vice President' },
        fondo_comite_miembro: { es: 'Miembro', en: 'Member' },
        fondo_comite_independiente: { es: 'Independiente', en: 'Independent' },
        fondo_comite_suplente: { es: 'Suplente', en: 'Alternate' },
        
        fondo_doc_title: { es: 'Documentos', en: 'Documents' },
        fondo_doc_tab_historico: { es: 'Valor Histórico de las Cuotas', en: 'Historical Unit Value' },
        fondo_doc_tab_ficham: { es: 'Ficha Mensual', en: 'Monthly Factsheet' },
        fondo_doc_tab_fichad: { es: 'Fichas Diaria', en: 'Daily Factsheet' },
        fondo_doc_tab_publicaciones: { es: 'Publicaciones Trimestrales', en: 'Quarterly Publications' },
        fondo_doc_tab_riesgo: { es: 'Calificacion de Riesgo', en: 'Risk Rating' },
        fondo_doc_tab_memorias: { es: 'Memorias Anuales', en: 'Annual Reports' },
        fondo_doc_tab_hechos: { es: 'Hechos Relevantes', en: 'Material Facts' },
        fondo_doc_tab_aviso: { es: 'Aviso de la Oferta Publica', en: 'Public Offering Notice' },
        fondo_doc_tab_folleto: { es: 'Folleto Informativo y Reglamento', en: 'Prospectus and Regulations' },
        fondo_doc_tab_aportantes: { es: 'Representante de Aportantes', en: 'Unitholder Representative' },
        fondo_doc_empty: { es: 'No hay documentos disponibles en este momento.', en: 'No documents are available at this time.' }
    };

    // --- FUNCIÓN GLOBAL DE TRADUCCIÓN ---
    function applyTranslations(container, lang) {
        container.querySelectorAll('[data-translate-key]').forEach(el => {
            const key = el.getAttribute('data-translate-key');
            if (translations[key] && translations[key][lang]) {
                el.innerHTML = translations[key][lang];
            }
        });

        container.querySelectorAll('[data-translate-key-placeholder]').forEach(el => {
            const key = el.getAttribute('data-translate-key-placeholder');
            if (translations[key] && translations[key][lang]) {
                el.placeholder = translations[key][lang];
            }
        });
    }

    // --- FUNCIÓN DE CAMBIO DE IDIOMA ---
    const langLinks = document.querySelectorAll('.lang-link');
    
    const setLanguage = (lang) => {
        applyTranslations(document.body, lang); // Aplica a toda la página
        
        langLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-lang') === lang) {
                link.classList.add('active');
            }
        });
        
        // Guardar preferencia de idioma (opcional)
        localStorage.setItem('preferredLanguage', lang);
    };

    langLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const selectedLang = link.getAttribute('data-lang');
            setLanguage(selectedLang);
        });
    });

    // Cargar idioma preferido o por defecto
    const preferredLanguage = localStorage.getItem('preferredLanguage') || 'en'; // <-- CAMBIO AQUÍ: 'es' cambiado a 'en'
    setLanguage(preferredLanguage);


    // --- DATOS BIOGRAFÍAS COMPLETAS ---
    const biografias = {
        hector: {
            nombre: 'Héctor Garrido',
            cargo: 'Presidente',
            contenido: `
                <h4>Sociedad Administradora de Fondos de Inversión Pioneer</h4>
                <h4>Experiencia en Consejos de Administración</h4>
                <ul>
                    <li>Miembro AMCHAM</li>
                    <li>VP Consejo ADOSAFI</li>
                    <li>Consejo de Directores BVRD</li>
                    <li>Consejo de Directores APBRD</li>
                </ul>
                <h4>Universidad Iberoamericana (UNIBE), RD</h4>
                <p>Licenciado en Administración de Empresas (Cum-Laude)</p>
                <h4>Universidad Iberoamericana (UNIBE), RD</h4>
                <p>Docente en Administración, Finanzas y Estados Financieros</p>
                <p><strong>BUSINESS PERFORMANCE | SHAREHOLDER VALUE | OPERATIONAL EXCELLENCE | FINANCIAL DISCIPLINE</strong></p>
                <p>Su distinguida carrera de más de 25 años en el área de finanzas corporativas le ha hecho merecedor de importantes posiciones en la banca nacional.</p>
                <p>A lo largo de su trayectoria laboral, ha desarrollado ampliamente el portafolio de negocios de las corporaciones para las que ha laborado, destacándose por el logro de importantes metas.</p>
                <p>Su capacidad de negociación y manejo de la industria se extiende desde el sector financiero, con amplio conocimiento del mercado bursátil, hasta los sectores de desarrollo inmobiliario, turístico, agroindustrial, eléctrico y aeroportuario, entre otros.</p>
                <p>En la actualidad, se desempeña como Presidente y Socio de Pioneer Sociedad Administradora de Fondos de Inversión, S.A.</p>
                <p>De mente analítica, se distingue por su enfoque en el trabajo en equipo y colaborativo; y su compromiso con sus clientes. Su claridad de visión y sus instintos empresariales han contribuido con el crecimiento sólido y continuo de la empresa.</p>
                <p><strong>Idiomas:</strong> bilingüe (inglés y español)</p>
                <p><strong>Sobre Pioneer SAFI:</strong> más de 10 años de experiencia administrando fondos de inversión en la República Dominicana. A septiembre de 2021, es el cuarto administrador de fondos de inversión más grande del país (si se mide por sus activos bajo administración). Actualmente Pioneer SAFI administra seis fondos de inversión cerrados: un fondo de renta fija, dos fondos inmobiliarios, dos fondos de capital y uno de impacto social. Sus activos bajo administración ascienden a US $315 MM (octubre de 2021)</p>
                <p><strong>PIONEER:</strong> Primera sociedad en registrar y colocar en su totalidad un fondo de inversión de oferta pública en la República Dominicana. Primera en registrar un fondo de renta variable, un fondo de renta inmobiliaria y un fondo de impacto social. Primera en invertir en el sector turismo. Primera en invertir en el sector de zona franca.</p>
            `
        },
        yamil: {
            nombre: 'Yamil Isaías',
            cargo: 'Vice-Presidente Ejecutivo',
            contenido: `
                <h4>Sociedad Administradora de Fondos de Inversión Pioneer</h4>
                <h4>Experiencia en Consejos de Administración</h4>
                <ul>
                    <li>Presidente ASOHTSEIMI (PROMICHES)</li>
                    <li>Miembro AMCHAM</li>
                    <li>Miembro ADOSAFI (Ex-presidente)</li>
                    <li>Miembro mesa de trabajo de finanzas AIRD</li>
                    <li>Consejo de Directores BVRD</li>
                    <li>Consejo de Directores APBRD</li>
                    <li>Consejo de Directores American School of SD</li>
                </ul>
                <h4>Universidad de Fairfield, Connecticut, EEUU.</h4>
                <p>Licenciado en Economía</p>
                <p>Estudios secundarios en Ciencias Políticas y Económicas LATAM.</p>
                <p><strong>BUSINESS PERFORMANCE | SHAREHOLDER VALUE | OPERATIONAL EXCELLENCE | FINANCIAL DISCIPLINE</strong></p>
                <p>Posee más de 20 años de experiencia en el área de finanzas corporativas. Ha ocupado distintas posiciones en la banca nacional.</p>
                <p>A lo largo de su trayectoria laboral ha logrado la consecución de importantes metas que lo han hecho merecedor de reconocimiento y distinción en el sector.</p>
                <p>En la actualidad, se desempeña como Vicepresidente Ejecutivo – Gerente de Inversión y Socio, de Pioneer Sociedad Administradora de Fondos de Inversión, S.A.</p>
                <p>Su visión ha contribuido al alma pionera de la empresa; y su pasión, a acelerar la acción y potenciar la transformación hacia las sostenibilidad en la industria de inversión del país.</p>
                <p>Lidera con el ejemplo. Siempre orientado a cumplir y sobrepasar las metas establecidas. Pro-activo al momento de tomar decisiones. Directo y consistente cuando se requiere presentar resultados. Siempre presto a orientar al equipo a dar el máximo de su potencial.</p>
                <p>Es reconocido en el sector financiero por su buen manejo ético, profesional y de las relaciones humanas.</p>
                <p><strong>Idiomas:</strong> bilingüe (inglés y español)</p>
                <p><strong>Sobre Pioneer SAFI:</strong> más de 10 años de experiencia administrando fondos de inversión en la República Dominicana. A septiembre de 2021, es el cuarto administrador de fondos de inversión más grande del país (si se mide por sus activos bajo administración). Actualmente Pioneer SAFI administra seis fondos de inversión cerrados: un fondo de renta fija, dos fondos inmobiliarios, dos fondos de capital y uno de impacto social. Sus activos bajo administración ascienden a US $315 MM (octubre de 2021).</p>
                <p><strong>PIONEER:</strong> Primera sociedad en registrar y colocar en su totalidad un fondo de inversión de oferta pública en la República Dominicana. Primera en registrar un fondo de renta variable, un fondo de renta inmobiliaria y un fondo de impacto social. Primera en invertir en el sector turismo. Primera en invertir en el sector de zona franca.</p>
            `
        }
    };

    // --- DATOS DE LOS FONDOS ---
    const fondosData = {
        'fondo-renta-fija': {
            titleKey: 'fondo_renta_fija_title',
            descriptionKey: 'fondo_renta_fija_desc',
            stats: { cuota: '$ 1,438.391831', valorCuota: '$ 1,438.056733', patrimonio: '9,735,709.550000', totalCuotas: '6,768.234', numeroAportantes: '1,245' },
            rendimientos: [
                { periodoKey: 'fondo_periodo_inicio', valor: '8.89%' },
                { periodoKey: 'fondo_periodo_30d', valor: '9.12%' },
                { periodoKey: 'fondo_periodo_90d', valor: '10.81%' },
                { periodoKey: 'fondo_periodo_180d', valor: '12.16%' },
                { periodoKey: 'fondo_periodo_365d', valor: '12.02%' }
            ],
            volatilidad: [
                { periodoKey: 'fondo_periodo_30d', valor: '2.395438%' },
                { periodoKey: 'fondo_periodo_90d', valor: '2.242098%' },
                { periodoKey: 'fondo_periodo_180d', valor: '2.324812%' },
                { periodoKey: 'fondo_periodo_365d', valor: '0.581946%' }
            ],
            comite: [
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_presidente' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_vicepresidente' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_miembro' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_independiente' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_miembro' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_suplente' }
            ]
        },
        'fondo-inmobiliaria': {
            titleKey: 'fondo_inmobiliaria_title',
            descriptionKey: 'fondo_inmobiliaria_desc',
            stats: { cuota: '$ 2,156.482910', valorCuota: '$ 2,156.123847', patrimonio: '12,847,392.780000', totalCuotas: '5,956.123', numeroAportantes: '2,187' },
            rendimientos: [
                { periodoKey: 'fondo_periodo_inicio', valor: '7.45%' },
                { periodoKey: 'fondo_periodo_30d', valor: '8.45%' },
                { periodoKey: 'fondo_periodo_90d', valor: '11.23%' },
                { periodoKey: 'fondo_periodo_180d', valor: '13.87%' },
                { periodoKey: 'fondo_periodo_365d', valor: '14.52%' }
            ],
            volatilidad: [
                { periodoKey: 'fondo_periodo_30d', valor: '3.125678%' },
                { periodoKey: 'fondo_periodo_90d', valor: '2.987456%' },
                { periodoKey: 'fondo_periodo_180d', valor: '3.456123%' },
                { periodoKey: 'fondo_periodo_365d', valor: '1.234567%' }
            ],
            comite: [
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_presidente' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_vicepresidente' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_miembro' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_independiente' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_miembro' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_suplente' }
            ]
        },
        'fondo-desarrollo-sociedades': {
            titleKey: 'fondo_desarrollo_sociedades_title',
            descriptionKey: 'fondo_desarrollo_sociedades_desc',
            stats: { cuota: '$ 1,892.745621', valorCuota: '$ 1,892.456789', patrimonio: '8,456,123.340000', totalCuotas: '4,471.890', numeroAportantes: '876' },
            rendimientos: [
                { periodoKey: 'fondo_periodo_inicio', valor: '9.78%' },
                { periodoKey: 'fondo_periodo_30d', valor: '10.78%' },
                { periodoKey: 'fondo_periodo_90d', valor: '12.45%' },
                { periodoKey: 'fondo_periodo_180d', valor: '14.92%' },
                { periodoKey: 'fondo_periodo_365d', valor: '16.23%' }
            ],
            volatilidad: [
                { periodoKey: 'fondo_periodo_30d', valor: '4.567890%' },
                { periodoKey: 'fondo_periodo_90d', valor: '3.987654%' },
                { periodoKey: 'fondo_periodo_180d', valor: '4.123456%' },
                { periodoKey: 'fondo_periodo_365d', valor: '1.876543%' }
            ],
            comite: [
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_presidente' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_vicepresidente' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_miembro' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_independiente' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_miembro' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_suplente' }
            ]
        },
        'fondo-inmobiliario-ii': {
            titleKey: 'fondo_inmobiliario_ii_title',
            descriptionKey: 'fondo_inmobiliario_ii_desc',
            stats: { cuota: '$ 2,567.891234', valorCuota: '$ 2,567.523456', patrimonio: '15,234,567.890000', totalCuotas: '5,931.567', numeroAportantes: '3,456' },
            rendimientos: [
                { periodoKey: 'fondo_periodo_inicio', valor: '8.34%' },
                { periodoKey: 'fondo_periodo_30d', valor: '9.34%' },
                { periodoKey: 'fondo_periodo_90d', valor: '11.67%' },
                { periodoKey: 'fondo_periodo_180d', valor: '13.45%' },
                { periodoKey: 'fondo_periodo_365d', valor: '15.78%' }
            ],
            rendimientosDolares: [
                { periodoKey: 'fondo_periodo_inicio', valor: '7.89%' },
                { periodoKey: 'fondo_periodo_30d', valor: '8.23%' },
                { periodoKey: 'fondo_periodo_90d', valor: '9.67%' },
                { periodoKey: 'fondo_periodo_180d', valor: '10.14%' },
                { periodoKey: 'fondo_periodo_365d', valor: '11.78%' }
            ],
            volatilidad: [
                { periodoKey: 'fondo_periodo_30d', valor: '2.765432%' },
                { periodoKey: 'fondo_periodo_90d', valor: '2.543210%' },
                { periodoKey: 'fondo_periodo_180d', valor: '2.987654%' },
                { periodoKey: 'fondo_periodo_365d', valor: '0.987654%' }
            ],
            comite: [
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_presidente' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_vicepresidente' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_miembro' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_independiente' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_miembro' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_suplente' }
            ]
        },
        'fondo-impacto-social': {
            titleKey: 'fondo_impacto_social_title',
            descriptionKey: 'fondo_impacto_social_desc',
            stats: { cuota: '$ 1,678.234567', valorCuota: '$ 1,678.012345', patrimonio: '7,892,345.670000', totalCuotas: '4,703.456', numeroAportantes: '654' },
            rendimientos: [
                { periodoKey: 'fondo_periodo_inicio', valor: '7.92%' },
                { periodoKey: 'fondo_periodo_30d', valor: '8.92%' },
                { periodoKey: 'fondo_periodo_90d', valor: '10.34%' },
                { periodoKey: 'fondo_periodo_180d', valor: '12.78%' },
                { periodoKey: 'fondo_periodo_365d', valor: '13.91%' }
            ],
            volatilidad: [
                { periodoKey: 'fondo_periodo_30d', valor: '3.456789%' },
                { periodoKey: 'fondo_periodo_90d', valor: '3.123456%' },
                { periodoKey: 'fondo_periodo_180d', valor: '3.654321%' },
                { periodoKey: 'fondo_periodo_365d', valor: '1.456789%' }
            ],
            comite: [
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_presidente' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_vicepresidente' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_miembro' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_independiente' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_miembro' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_suplente' }
            ]
        },
        'fondo-desarrollo-sociedades-ii': {
            titleKey: 'fondo_desarrollo_sociedades_ii_title',
            descriptionKey: 'fondo_desarrollo_sociedades_ii_desc',
            stats: { cuota: '$ 1,923.456789', valorCuota: '$ 1,923.234567', patrimonio: '9,123,456.780000', totalCuotas: '4,743.567', numeroAportantes: '1,987' },
            rendimientos: [
                { periodoKey: 'fondo_periodo_inicio', valor: '10.23%' },
                { periodoKey: 'fondo_periodo_30d', valor: '11.23%' },
                { periodoKey: 'fondo_periodo_90d', valor: '13.56%' },
                { periodoKey: 'fondo_periodo_180d', valor: '15.89%' },
                { periodoKey: 'fondo_periodo_365d', valor: '17.34%' }
            ],
            volatilidad: [
                { periodoKey: 'fondo_periodo_30d', valor: '4.987654%' },
                { periodoKey: 'fondo_periodo_90d', valor: '4.567890%' },
                { periodoKey: 'fondo_periodo_180d', valor: '4.876543%' },
                { periodoKey: 'fondo_periodo_365d', valor: '2.123456%' }
            ],
            comite: [
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_presidente' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_vicepresidente' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_miembro' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_independiente' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_miembro' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_suplente' }
            ]
        },
        'fondo-impacto-social-ii': {
            titleKey: 'fondo_impacto_social_ii_title',
            descriptionKey: 'fondo_impacto_social_ii_desc',
            stats: { cuota: '$ 1,756.789012', valorCuota: '$ 1,756.567890', patrimonio: '8,234,567.890000', totalCuotas: '4,688.234', numeroAportantes: '789' },
            rendimientos: [
                { periodoKey: 'fondo_periodo_inicio', valor: '8.67%' },
                { periodoKey: 'fondo_periodo_30d', valor: '9.67%' },
                { periodoKey: 'fondo_periodo_90d', valor: '11.89%' },
                { periodoKey: 'fondo_periodo_180d', valor: '13.45%' },
                { periodoKey: 'fondo_periodo_365d', valor: '14.78%' }
            ],
            volatilidad: [
                { periodoKey: 'fondo_periodo_30d', valor: '3.789012%' },
                { periodoKey: 'fondo_periodo_90d', valor: '3.456789%' },
                { periodoKey: 'fondo_periodo_180d', valor: '3.876543%' },
                { periodoKey: 'fondo_periodo_365d', valor: '1.567890%' }
            ],
            comite: [
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_presidente' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_vicepresidente' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_miembro' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_independiente' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_miembro' },
                { nombre: 'Diego Santana', cargoKey: 'fondo_comite_suplente' }
            ]
        }
    };

    // --- ELEMENTOS DEL DOM ---
    const navLinks = document.querySelectorAll('nav a[data-submenu]');
    const submenuContainer = document.getElementById('submenu-container');
    const submenuContentEl = submenuContainer.querySelector('.submenu-content');
    
    const fondoDetalleSection = document.getElementById('fondo-detalle');
    const fondoDetalleContainer = document.querySelector('.fondo-detalle-container');
    
    const somosPioneerSection = document.getElementById('somos-pioneer-detalle');
    const somosPioneerContainer = document.querySelector('.somos-pioneer-container');

    const gobernabilidadSection = document.getElementById('gobernabilidad-detalle');
    const gobernabilidadContainer = document.querySelector('.gobernabilidad-container');

    const homeSections = document.querySelectorAll('#que-hacemos-section, #fondos-home, .principios-section, .noticias-section, .mapa-activos-section');
    const logoDividers = document.querySelectorAll('.logo-divider-home');

    const submenuData = {
        'somos-pioneer': {
            links: [
                { text: 'Liderazgo', key: 'liderazgo' },
                { text: 'Consejo de Directores', key: 'consejo' },
                { text: 'Programa RSC', key: 'programa-rsc' }
            ]
        },
        'fondos-inversion': {
            links: [
                { text: 'Fondo Cerrado Pioneer United Renta Fija', fondoKey: 'fondo-renta-fija' },
                { text: 'Fondo Cerrado Inmobiliaria Pioneer', fondoKey: 'fondo-inmobiliaria' },
                { text: 'Fondo Cerrado Desarrollo de Sociedades Pioneer', fondoKey: 'fondo-desarrollo-sociedades' },
                { text: 'Fondo Cerrado Pioneer Inmobiliario II', fondoKey: 'fondo-inmobiliario-ii' },
                { text: 'Fondo Cerrado Desarrollo con Impacto Social Pioneer', fondoKey: 'fondo-impacto-social' },
                { text: 'Fondo Cerrado Desarrollo de Sociedades Pioneer II', fondoKey: 'fondo-desarrollo-sociedades-ii' },
                { text: 'Fondo Cerrado Desarrollo con Impacto Social Pioneer II', fondoKey: 'fondo-impacto-social-ii' }
            ]
        },
        'gobernabilidad': {
            links: [
                { text: 'Comités de Apoyo', key: 'comites-apoyo', 'data-translate-key': 'nav_comites_apoyo' },
                { text: 'Comité de Inversiones', key: 'comite-inversiones', 'data-translate-key': 'nav_comite_inversiones' },
                { text: 'Informes del Gobierno Corporativo', key: 'informes-gobernabilidad', 'data-translate-key': 'nav_informes_gobernabilidad' }
            ]
        }
    };

    let activeSubmenu = null;

    // --- EVENT LISTENERS NAVEGACIÓN ---
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const submenuKey = link.getAttribute('data-submenu');

            if (link.classList.contains('active')) {
                hideAll();
                return;
            }

            if (submenuData[submenuKey]) {
                showSubmenu(submenuKey, link);
            } else {
                hideAll();
            }
        });
    });

    function showSubmenu(key, activeLink) {
        const data = submenuData[key];
        let listItems = '';

        if (key === 'fondos-inversion') {
            listItems = data.links.map(link => 
                `<li><a href="#" data-fondo="${link.fondoKey}">${link.text}</a></li>`
            ).join('');
            submenuContentEl.innerHTML = `<ul class="submenu-links">${listItems}</ul>`;
            
            submenuContentEl.querySelectorAll('a[data-fondo]').forEach(fondoLink => {
                fondoLink.addEventListener('click', (e) => {
                    e.preventDefault();
                    showFondoDetalle(fondoLink.getAttribute('data-fondo'));
                });
            });

        } else if (key === 'somos-pioneer') {
            listItems = data.links.map(link => 
                `<li><a href="#" data-pioneer="${link.key}">${link.text}</a></li>`
            ).join('');
            submenuContentEl.innerHTML = `<ul class="submenu-links">${listItems}</ul>`;
            
            submenuContentEl.querySelectorAll('a[data-pioneer]').forEach(pioneerLink => {
                pioneerLink.addEventListener('click', (e) => {
                    e.preventDefault();
                    showSomosPioneerContent(pioneerLink.getAttribute('data-pioneer'));
                });
            });
        
        } else if (key === 'gobernabilidad') {
            listItems = data.links.map(link => 
                `<li><a href="#" data-gobernabilidad="${link.key}" data-translate-key="${link['data-translate-key']}">${link.text}</a></li>`
            ).join('');
            submenuContentEl.innerHTML = `<ul class="submenu-links">${listItems}</ul>`;
            
            submenuContentEl.querySelectorAll('a[data-gobernabilidad]').forEach(gobLink => {
                gobLink.addEventListener('click', (e) => {
                    e.preventDefault();
                    showGobernabilidadContent(gobLink.getAttribute('data-gobernabilidad'));
                });
            });
        }

        // Aplicar traducción al submenú recién creado
        const currentLang = localStorage.getItem('preferredLanguage') || 'en';
        applyTranslations(submenuContentEl, currentLang);

        submenuContainer.classList.remove('hidden');
        navLinks.forEach(l => l.classList.remove('active'));
        activeLink.classList.add('active');
        activeSubmenu = key;
        
        // Scroll al submenu
        setTimeout(() => {
            const headerHeight = document.querySelector('header')?.offsetHeight || 190; // Fallback a la nueva altura
            const elementPosition = submenuContainer.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = elementPosition - headerHeight; // <-- CAMBIO AQUÍ: 10px buffer eliminado

            window.scrollTo({ 
                top: offsetPosition, 
                behavior: 'smooth' 
            });
        }, 100);
    }

    function hideSubmenu() {
        submenuContainer.classList.add('hidden');
        navLinks.forEach(l => l.classList.remove('active'));
        activeSubmenu = null;
    }

    function hideAll() {
        hideSubmenu();
        fondoDetalleSection.classList.add('hidden');
        somosPioneerSection.classList.add('hidden');
        gobernabilidadSection.classList.add('hidden');
        homeSections.forEach(sec => sec.style.display = 'block');
        logoDividers.forEach(div => div.style.display = 'block');
    }

    function hideAllContentSections() {
        homeSections.forEach(sec => sec.style.display = 'none');
        logoDividers.forEach(div => div.style.display = 'none');
        fondoDetalleSection.classList.add('hidden');
        somosPioneerSection.classList.add('hidden');
        gobernabilidadSection.classList.add('hidden');
    }

    // --- GOBERNABILIDAD CONTENT ---
    function showGobernabilidadContent(key) {
        hideAllContentSections();
        gobernabilidadSection.classList.remove('hidden');

        // Ocultar todos los bloques de contenido
        gobernabilidadContainer.querySelectorAll('.gobernabilidad-content-block').forEach(block => {
            block.classList.add('hidden');
        });

        // Mostrar el bloque de contenido específico
        const contentBlock = document.getElementById(`${key}-content`);
        if (contentBlock) {
            contentBlock.classList.remove('hidden');
        }

        // Iniciar el carrusel si es la sección de inversiones
        if (key === 'comite-inversiones') {
            initInversionesCarousel();
        }

        setTimeout(() => {
            gobernabilidadSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }

    // --- SOMOS PIONEER CONTENT ---
    function showSomosPioneerContent(key) {
        hideAllContentSections();
        somosPioneerSection.classList.remove('hidden');
        
        if (key === 'liderazgo') {
            somosPioneerContainer.innerHTML = `
                <div class="liderazgo-section">
                    <h2 class="section-title-pioneer">Liderazgo</h2>
                    <div class="liderazgo-grid">
                        <div class="lider-card">
                            <div class="lider-image-placeholder" style="background-image: url('hector.png');"></div>
                            <div class="lider-info">
                                <h3>Héctor Garrido</h3>
                                <p class="lider-cargo">Presidente</p>
                                <p class="lider-quote">"Hoy somos un patrimonio de más de 19 mil millones de pesos, conformado por muchas de las inversiones más relevantes de la República Dominicana en los sectores de Turismo, Bienes Raíces, Zonas Francas, Energía e Instrumentos Financieros".</p>
                                <button class="bio-button" data-bio="hector">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                                    </svg>
                                    Biografía
                                </button>
                                <a href="https://do.linkedin.com/company/pioneer-investment-funds-administradora-de-fondos-s-a-" target="_blank" class="linkedin-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"></path></svg>
                                </a>
                            </div>
                        </div>
                        
                        <div class="lider-card">
                            <div class="lider-image-placeholder" style="background-image: url('yamil.png');"></div>
                            <div class="lider-info">
                                <h3>Yamil Isaías</h3>
                                <p class="lider-cargo">Vicepresidente Ejecutivo</p>
                                <p class="lider-quote">"Estamos orgullosos del impacto que genera cada una de nuestras inversiones. El mercado de valores ha contribuido enormemente a la dinamización económica de la República Dominicana".</p>
                                <button class="bio-button" data-bio="yamil">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                                    </svg>
                                    Biografía
                                </button>
                                <a href="https://do.linkedin.com/company/pioneer-investment-funds-administradora-de-fondos-s-a-" target="_blank" class="linkedin-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"></path></svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            
            somosPioneerContainer.querySelectorAll('.bio-button').forEach(btn => {
                btn.addEventListener('click', () => {
                    showBiografia(btn.getAttribute('data-bio'));
                });
            });
            
        } else if (key === 'consejo') {
            somosPioneerContainer.innerHTML = `
                <div class="consejo-section">
                    <h2 class="section-title-pioneer">Consejo de Directores</h2>
                    <div class="consejo-grid">
                        <div class="consejo-card">
                            <div class="consejo-image-placeholder"></div>
                            <div class="consejo-info">
                                <div class="consejo-name">José Díez Cabral</div>
                                <div class="consejo-cargo">Presidente</div>
                                <a href="https://do.linkedin.com/company/pioneer-investment-funds-administradora-de-fondos-s-a-" target="_blank" class="linkedin-icon">
                                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"></path></svg>
                                </a>
                            </div>
                        </div>
                        <div class="consejo-card">
                            <div class="consejo-image-placeholder"></div>
                            <div class="consejo-info">
                                <div class="consejo-name">Luis León Herbert</div>
                                <div class="consejo-cargo">Vicepresidente</div>
                                <a href="https://do.linkedin.com/company/pioneer-investment-funds-administradora-de-fondos-s-a-" target="_blank" class="linkedin-icon">
                                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"></path></svg>
                                </a>
                            </div>
                        </div>
                        <div class="consejo-card">
                            <div class="consejo-image-placeholder"></div>
                            <div class="consejo-info">
                                <div class="consejo-name">Héctor Garrido Mejía</div>
                                <div class="consejo-cargo">Secretario</div>
                                <a href="https://do.linkedin.com/company/pioneer-investment-funds-administradora-de-fondos-s-a-" target="_blank" class="linkedin-icon">
                                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"></path></svg>
                                </a>
                            </div>
                        </div>
                        <div class="consejo-card">
                            <div class="consejo-image-placeholder"></div>
                            <div class="consejo-info">
                                <div class="consejo-name">Carlos Sosa Castro</div>
                                <div class="consejo-cargo">Tesorero</div>
                                <a href="https://do.linkedin.com/company/pioneer-investment-funds-administradora-de-fondos-s-a-" target="_blank" class="linkedin-icon">
                                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"></path></svg>
                                </a>
                            </div>
                        </div>
                        <div class="consejo-card">
                            <div class="consejo-image-placeholder"></div>
                            <div class="consejo-info">
                                <div class="consejo-name">Yamil Isaías García</div>
                                <div class="consejo-cargo">Vocal</div>
                                <a href="https://do.linkedin.com/company/pioneer-investment-funds-administradora-de-fondos-s-a-" target="_blank" class="linkedin-icon">
                                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"></path></svg>
                                </a>
                            </div>
                        </div>
                        <div class="consejo-card">
                            <div class="consejo-image-placeholder"></div>
                            <div class="consejo-info">
                                <div class="consejo-name">Maribel Pérez Núñez</div>
                                <div class="consejo-cargo">Vocal</div>
                                <a href="https://do.linkedin.com/company/pioneer-investment-funds-administradora-de-fondos-s-a-" target="_blank" class="linkedin-icon">
                                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"></path></svg>
                                </a>
                            </div>
                        </div>
                        <div class="consejo-card consejo-card-centered">
                            <div class="consejo-image-placeholder"></div>
                            <div class="consejo-info">
                                <div class="consejo-name">Juan González Pimentel</div>
                                <div class="consejo-cargo">Vocal</div>
                                <a href="https://do.linkedin.com/company/pioneer-investment-funds-administradora-de-fondos-s-a-" target="_blank" class="linkedin-icon">
                                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"></path></svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            
        } else if (key === 'programa-rsc') {
            somosPioneerContainer.innerHTML = `
                <div class="rsc-section">
                    <div class="rsc-header">
                        <h2 class="section-title-pioneer-white">Programa de Responsabilidad Social Corporativa</h2>
                    </div>
                    <div class="rsc-content">
                        <p class="rsc-intro">Creemos que los principios sociales, ambientales y de gobernabilidad son cruciales para desarrollar empresas y activos fuertes y resilientes que retornen valor sostenible y a largo plazo para nuestros inversionistas.</p>
                        <p class="rsc-text">Nuestra política de responsabilidad social corporativa busca favorecer una cultura de responsabilidad en la empresa, con carácter global, que contribuya a mejorar la calidad de vida en general, impulsar el desarrollo económico, social y cultural; así como el bienestar emocional de las personas, en las comunidades en las la sociedad o los fondos que administra está presente. Nuestro enfoque es salud, arte y cultura.</p>
                        <p class="rsc-objective">Nuestro objetivo es predicar con el ejemplo y aplicar nuestros conocimientos para impulsar el cambio.</p>
                        
                        <h3 class="rsc-miembros-title">Miembros activos de:</h3>
                        <div class="rsc-logos">
                            <a href="https://adosafi.org/" target="_blank" class="rsc-logo-card">
                                <div class="rsc-logo-image">ADOSAFI</div>
                            </a>
                            <a href="https://asonahores.com/" target="_blank" class="rsc-logo-card">
                                <div class="rsc-logo-image">ASONAHORES</div>
                            </a>
                            <a href="https://exploremiches.com/" target="_blank" class="rsc-logo-card">
                                <div class="rsc-logo-image">PROMICHES</div>
                            </a>
                            <a href="https://amcham.org.do/" target="_blank" class="rsc-logo-card">
                                <div class="rsc-logo-image">AMCHAMDR</div>
                            </a>
                        </div>
                    </div>
                </div>
            `;
        }

        setTimeout(() => {
            somosPioneerSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }

    // --- BIOGRAFÍA MODAL ---
    function showBiografia(bioType) {
        const bio = biografias[bioType];
        if (!bio) return;

        let modal = document.getElementById('bio-modal');
        if (!modal) return;
        
        const modalBody = modal.querySelector('.bio-modal-body');
        
        modalBody.innerHTML = `
            <h2>${bio.nombre}</h2>
            <h3>${bio.cargo}</h3>
            ${bio.contenido}
        `;
        
        modal.classList.remove('hidden');
        modal.style.display = 'flex';
        
        const closeBtn = modal.querySelector('.bio-modal-close');
        closeBtn.onclick = (e) => {
            e.stopPropagation();
            modal.classList.add('hidden');
            modal.style.display = 'none';
        };
        
        modal.onclick = (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
                modal.style.display = 'none';
            }
        };
    }

    // --- FONDOS DETALLE ---
    function showFondoDetalle(fondoKey) {
        const fondo = fondosData[fondoKey];
        if (!fondo) return;

        hideAllContentSections();

        const statsHTML = `
            <div class="stat-item">
                <div class="stat-label" data-translate-key="fondo_stat_valor_cuota"></div>
                <div class="stat-value">${fondo.stats.cuota}</div>
            </div>
            <div class="stat-item">
                <div class="stat-label" data-translate-key="fondo_stat_valor_anterior"></div>
                <div class="stat-value">${fondo.stats.valorCuota}</div>
            </div>
            <div class="stat-item">
                <div class="stat-label" data-translate-key="fondo_stat_patrimonio"></div>
                <div class="stat-value">${fondo.stats.patrimonio}</div>
            </div>
            <div class="stat-item">
                <div class="stat-label" data-translate-key="fondo_stat_total_cuotas"></div>
                <div class="stat-value">${fondo.stats.totalCuotas}</div>
            </div>
            <div class="stat-item">
                <div class="stat-label" data-translate-key="fondo_stat_n_aportantes"></div>
                <div class="stat-value">${fondo.stats.numeroAportantes}</div>
            </div>
        `;

        const rendimientosHTML = fondo.rendimientos.map(r => `
            <div class="rendimiento-item">
                <div class="rendimiento-periodo" data-translate-key="${r.periodoKey}"></div>
                <div class="rendimiento-valor">${r.valor}</div>
            </div>
        `).join('');

        let rendimientosDolaresHTML = '';
        if (fondo.rendimientosDolares) {
            const dolaresItems = fondo.rendimientosDolares.map(r => `
                <div class="rendimiento-item">
                    <div class="rendimiento-periodo" data-translate-key="${r.periodoKey}"></div>
                    <div class="rendimiento-valor">${r.valor}</div>
                </div>
            `).join('');
            
            rendimientosDolaresHTML = `
                <div class="rendimiento-dolares">
                    <h3 class="rendimiento-dolares-title" data-translate-key="fondo_rend_dolares_title"></h3>
                    <div class="rendimiento-grid">
                        ${dolaresItems}
                    </div>
                </div>
            `;
        }

        const volatilidadHTML = fondo.volatilidad.map(v => `
            <div class="volatilidad-item">
                <div class="volatilidad-periodo" data-translate-key="${v.periodoKey}"></div>
                <div class="volatilidad-valor">${v.valor}</div>
            </div>
        `).join('');

        const comiteHTML = fondo.comite.map(m => `
            <div class="comite-member">
                <div class="member-name">${m.nombre}</div>
                <div class="member-role" data-translate-key="${m.cargoKey}"></div>
            </div>
        `).join('');

        fondoDetalleContainer.innerHTML = `
            <div class="fondo-header">
                <h1 class="fondo-title-main" data-translate-key="${fondo.titleKey}"></h1>
                <p class="fondo-description" data-translate-key="${fondo.descriptionKey}"></p>
            </div>

            <div class="fondo-stats">
                <h2 class="stats-title" data-translate-key="fondo_stat_title"></h2>
                <div class="stats-grid">
                    ${statsHTML}
                </div>
            </div>

            <div class="fondo-rendimiento">
                <h2 class="rendimiento-title" data-translate-key="fondo_rend_title"></h2>
                <div class="rendimiento-grid">
                    ${rendimientosHTML}
                </div>
                
                ${rendimientosDolaresHTML}
                
                <div class="volatilidad-section">
                    <h3 class="volatilidad-title" data-translate-key="fondo_volatilidad_title"></h3>
                    <div class="volatilidad-grid">
                        ${volatilidadHTML}
                    </div>
                </div>
            </div>

            <div class="fondo-comite">
                <h2 class="comite-title" data-translate-key="fondo_comite_title"></h2>
                <p class="comite-description" data-translate-key="fondo_comite_desc"></p>
                <div class="comite-grid">
                    ${comiteHTML}
                </div>
            </div>

            <div class="fondo-documentos">
                <h2 class="documentos-title" data-translate-key="fondo_doc_title"></h2>
                <div class="documentos-tabs">
                    <button class="doc-tab" data-tab="histórico" data-translate-key="fondo_doc_tab_historico"></button>
                    <button class="doc-tab" data-tab="ficham" data-translate-key="fondo_doc_tab_ficham"></button>
                    <button class="doc-tab" data-tab="fichad" data-translate-key="fondo_doc_tab_fichad"></button>
                    <button class="doc-tab" data-tab="publicaciones" data-translate-key="fondo_doc_tab_publicaciones"></button>
                    <button class="doc-tab" data-tab="riesgo" data-translate-key="fondo_doc_tab_riesgo"></button>
                    <button class="doc-tab" data-tab="memorias" data-translate-key="fondo_doc_tab_memorias"></button>
                    <button class="doc-tab" data-tab="hechos" data-translate-key="fondo_doc_tab_hechos"></button>
                    <button class="doc-tab" data-tab="aviso" data-translate-key="fondo_doc_tab_aviso"></button>
                    <button class="doc-tab" data-tab="folleto" data-translate-key="fondo_doc_tab_folleto"></button>
                    <button class="doc-tab" data-tab="aportantes" data-translate-key="fondo_doc_tab_aportantes"></button>
                </div>
                <div class="documentos-list">
                    <div class="documentos-empty" data-translate-key="fondo_doc_empty"></div>
                </div>
            </div>
        `;

        // Aplicar traducciones al contenido recién insertado
        const currentLang = localStorage.getItem('preferredLanguage') || 'en';
        applyTranslations(fondoDetalleContainer, currentLang);

        const docTabs = fondoDetalleContainer.querySelectorAll('.doc-tab');
        const documentosList = fondoDetalleContainer.querySelector('.documentos-list');
        
        docTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                docTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                // Volver a aplicar la traducción al mensaje de "vacío"
                documentosList.innerHTML = `<div class="documentos-empty" data-translate-key="fondo_doc_empty"></div>`;
                applyTranslations(documentosList, currentLang);
            });
        });

        fondoDetalleSection.classList.remove('hidden');
        
        setTimeout(() => {
            fondoDetalleSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }

    // --- LÓGICA DEL CARRUSEL DE INVERSIONES ---
    function initInversionesCarousel() {
        const track = document.querySelector('.inversiones-carousel-track');
        if (!track) return; // Salir si el carrusel no está en la página

        const slides = Array.from(track.children);
        const nextButton = document.querySelector('.carousel-btn.next');
        const prevButton = document.querySelector('.carousel-btn.prev');
        const slideWidth = slides[0].getBoundingClientRect().width;
        let currentIndex = 0;

        // Organizar slides
        const setSlidePosition = (slide, index) => {
            slide.style.left = slideWidth * index + 'px';
        };
        slides.forEach(setSlidePosition);

        const moveToSlide = (targetIndex) => {
            track.style.transform = 'translateX(-' + slides[targetIndex].style.left + ')';
            currentIndex = targetIndex;
            updateButtons();
        };

        const updateButtons = () => {
            prevButton.classList.remove('hidden');
            nextButton.classList.remove('hidden');
            if (currentIndex === 0) {
                prevButton.classList.add('hidden');
            }
            if (currentIndex === slides.length - 1) {
                nextButton.classList.add('hidden');
            }
        };

        // Event Listeners
        nextButton.addEventListener('click', e => {
            if (currentIndex < slides.length - 1) {
                moveToSlide(currentIndex + 1);
            }
        });

        prevButton.addEventListener('click', e => {
            if (currentIndex > 0) {
                moveToSlide(currentIndex - 1);
            }
        });

        // Inicializar
        moveToSlide(0);
    }


    // --- CLICK OUTSIDE ---
    document.addEventListener('click', (e) => {
        const isInsideNav = e.target.closest('nav') || e.target.closest('#submenu-container');
        const isInsideContent = e.target.closest('#fondo-detalle') || e.target.closest('#somos-pioneer-detalle') || e.target.closest('#gobernabilidad-detalle');

        if (!isInsideNav && !isInsideContent) {
            hideAll();
        }
    });

    console.log("Sistema completo de navegación inicializado.");
});