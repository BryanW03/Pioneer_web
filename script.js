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
                entry.target.classList.remove('visible');
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll, .slide-left, .slide-right');
    animatedElements.forEach(el => observer.observe(el));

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
            title: 'Fondo de Inversión Cerrado Pioneer United Renta Fija',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
            stats: { cuota: '$ 1,438.391831', valorCuota: '$ 1,438.056733', patrimonio: '9,735,709.550000', totalCuotas: '6,768.234', numeroAportantes: '1,245' },
            rendimientos: [
                { periodo: 'Desde su inicio', valor: '8.89%' },
                { periodo: 'Últimos 30 días', valor: '9.12%' },
                { periodo: 'Últimos 90 días', valor: '10.81%' },
                { periodo: 'Últimos 180 días', valor: '12.16%' },
                { periodo: 'Últimos 365 días', valor: '12.02%' }
            ],
            volatilidad: [
                { periodo: 'Últimos 30 días', valor: '2.395438%' },
                { periodo: 'Últimos 90 días', valor: '2.242098%' },
                { periodo: 'Últimos 180 días', valor: '2.324812%' },
                { periodo: 'Últimos 365 días', valor: '0.581946%' }
            ],
            comite: [
                { nombre: 'Diego Santana', cargo: 'Presidente' },
                { nombre: 'Diego Santana', cargo: 'Vicepresidente' },
                { nombre: 'Diego Santana', cargo: 'Miembro' },
                { nombre: 'Diego Santana', cargo: 'Independiente' },
                { nombre: 'Diego Santana', cargo: 'Miembro' },
                { nombre: 'Diego Santana', cargo: 'Suplente' }
            ]
        },
        'fondo-inmobiliaria': {
            title: 'Fondo de Inversión Cerrado Inmobiliaria Pioneer',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus magna, vel scelerisque nisl consectetur et.',
            stats: { cuota: '$ 2,156.482910', valorCuota: '$ 2,156.123847', patrimonio: '12,847,392.780000', totalCuotas: '5,956.123', numeroAportantes: '2,187' },
            rendimientos: [
                { periodo: 'Desde su inicio', valor: '7.45%' },
                { periodo: 'Últimos 30 días', valor: '8.45%' },
                { periodo: 'Últimos 90 días', valor: '11.23%' },
                { periodo: 'Últimos 180 días', valor: '13.87%' },
                { periodo: 'Últimos 365 días', valor: '14.52%' }
            ],
            volatilidad: [
                { periodo: 'Últimos 30 días', valor: '3.125678%' },
                { periodo: 'Últimos 90 días', valor: '2.987456%' },
                { periodo: 'Últimos 180 días', valor: '3.456123%' },
                { periodo: 'Últimos 365 días', valor: '1.234567%' }
            ],
            comite: [
                { nombre: 'Diego Santana', cargo: 'Presidente' },
                { nombre: 'Diego Santana', cargo: 'Vicepresidente' },
                { nombre: 'Diego Santana', cargo: 'Miembro' },
                { nombre: 'Diego Santana', cargo: 'Independiente' },
                { nombre: 'Diego Santana', cargo: 'Miembro' },
                { nombre: 'Diego Santana', cargo: 'Suplente' }
            ]
        },
        'fondo-desarrollo-sociedades': {
            title: 'Fondo Cerrado de Desarrollo de Sociedades Pioneer',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
            stats: { cuota: '$ 1,892.745621', valorCuota: '$ 1,892.456789', patrimonio: '8,456,123.340000', totalCuotas: '4,471.890', numeroAportantes: '876' },
            rendimientos: [
                { periodo: 'Desde su inicio', valor: '9.78%' },
                { periodo: 'Últimos 30 días', valor: '10.78%' },
                { periodo: 'Últimos 90 días', valor: '12.45%' },
                { periodo: 'Últimos 180 días', valor: '14.92%' },
                { periodo: 'Últimos 365 días', valor: '16.23%' }
            ],
            volatilidad: [
                { periodo: 'Últimos 30 días', valor: '4.567890%' },
                { periodo: 'Últimos 90 días', valor: '3.987654%' },
                { periodo: 'Últimos 180 días', valor: '4.123456%' },
                { periodo: 'Últimos 365 días', valor: '1.876543%' }
            ],
            comite: [
                { nombre: 'Diego Santana', cargo: 'Presidente' },
                { nombre: 'Diego Santana', cargo: 'Vicepresidente' },
                { nombre: 'Diego Santana', cargo: 'Miembro' },
                { nombre: 'Diego Santana', cargo: 'Independiente' },
                { nombre: 'Diego Santana', cargo: 'Miembro' },
                { nombre: 'Diego Santana', cargo: 'Suplente' }
            ]
        },
        'fondo-inmobiliario-ii': {
            title: 'Fondo de Inversión Cerrado Pioneer Inmobiliario II',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam porta sem malesuada magna mollis euismod.',
            stats: { cuota: '$ 2,567.891234', valorCuota: '$ 2,567.523456', patrimonio: '15,234,567.890000', totalCuotas: '5,931.567', numeroAportantes: '3,456' },
            rendimientos: [
                { periodo: 'Desde su inicio', valor: '8.34%' },
                { periodo: 'Últimos 30 días', valor: '9.34%' },
                { periodo: 'Últimos 90 días', valor: '11.67%' },
                { periodo: 'Últimos 180 días', valor: '13.45%' },
                { periodo: 'Últimos 365 días', valor: '15.78%' }
            ],
            rendimientosDolares: [
                { periodo: 'Desde su inicio', valor: '7.89%' },
                { periodo: 'Últimos 30 días', valor: '8.23%' },
                { periodo: 'Últimos 90 días', valor: '9.67%' },
                { periodo: 'Últimos 180 días', valor: '10.14%' },
                { periodo: 'Últimos 365 días', valor: '11.78%' }
            ],
            volatilidad: [
                { periodo: 'Últimos 30 días', valor: '2.765432%' },
                { periodo: 'Últimos 90 días', valor: '2.543210%' },
                { periodo: 'Últimos 180 días', valor: '2.987654%' },
                { periodo: 'Últimos 365 días', valor: '0.987654%' }
            ],
            comite: [
                { nombre: 'Diego Santana', cargo: 'Presidente' },
                { nombre: 'Diego Santana', cargo: 'Vicepresidente' },
                { nombre: 'Diego Santana', cargo: 'Miembro' },
                { nombre: 'Diego Santana', cargo: 'Independiente' },
                { nombre: 'Diego Santana', cargo: 'Miembro' },
                { nombre: 'Diego Santana', cargo: 'Suplente' }
            ]
        },
        'fondo-impacto-social': {
            title: 'Fondo de Inversión Cerrado de Desarrollo con Impacto Social Pioneer',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id ligula porta felis euismod semper.',
            stats: { cuota: '$ 1,678.234567', valorCuota: '$ 1,678.012345', patrimonio: '7,892,345.670000', totalCuotas: '4,703.456', numeroAportantes: '654' },
            rendimientos: [
                { periodo: 'Desde su inicio', valor: '7.92%' },
                { periodo: 'Últimos 30 días', valor: '8.92%' },
                { periodo: 'Últimos 90 días', valor: '10.34%' },
                { periodo: 'Últimos 180 días', valor: '12.78%' },
                { periodo: 'Últimos 365 días', valor: '13.91%' }
            ],
            volatilidad: [
                { periodo: 'Últimos 30 días', valor: '3.456789%' },
                { periodo: 'Últimos 90 días', valor: '3.123456%' },
                { periodo: 'Últimos 180 días', valor: '3.654321%' },
                { periodo: 'Últimos 365 días', valor: '1.456789%' }
            ],
            comite: [
                { nombre: 'Diego Santana', cargo: 'Presidente' },
                { nombre: 'Diego Santana', cargo: 'Vicepresidente' },
                { nombre: 'Diego Santana', cargo: 'Miembro' },
                { nombre: 'Diego Santana', cargo: 'Independiente' },
                { nombre: 'Diego Santana', cargo: 'Miembro' },
                { nombre: 'Diego Santana', cargo: 'Suplente' }
            ]
        },
        'fondo-desarrollo-sociedades-ii': {
            title: 'Fondo de Inversión Cerrado de Desarrollo de Sociedades Pioneer II',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ullamcorper nulla non metus auctor fringilla.',
            stats: { cuota: '$ 1,923.456789', valorCuota: '$ 1,923.234567', patrimonio: '9,123,456.780000', totalCuotas: '4,743.567', numeroAportantes: '1,987' },
            rendimientos: [
                { periodo: 'Desde su inicio', valor: '10.23%' },
                { periodo: 'Últimos 30 días', valor: '11.23%' },
                { periodo: 'Últimos 90 días', valor: '13.56%' },
                { periodo: 'Últimos 180 días', valor: '15.89%' },
                { periodo: 'Últimos 365 días', valor: '17.34%' }
            ],
            volatilidad: [
                { periodo: 'Últimos 30 días', valor: '4.987654%' },
                { periodo: 'Últimos 90 días', valor: '4.567890%' },
                { periodo: 'Últimos 180 días', valor: '4.876543%' },
                { periodo: 'Últimos 365 días', valor: '2.123456%' }
            ],
            comite: [
                { nombre: 'Diego Santana', cargo: 'Presidente' },
                { nombre: 'Diego Santana', cargo: 'Vicepresidente' },
                { nombre: 'Diego Santana', cargo: 'Miembro' },
                { nombre: 'Diego Santana', cargo: 'Independiente' },
                { nombre: 'Diego Santana', cargo: 'Miembro' },
                { nombre: 'Diego Santana', cargo: 'Suplente' }
            ]
        },
        'fondo-impacto-social-ii': {
            title: 'Fondo de Inversión Cerrado de Desarrollo con Impacto Social Pioneer II',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam id dolor id nibh ultricies vehicula ut id elit.',
            stats: { cuota: '$ 1,756.789012', valorCuota: '$ 1,756.567890', patrimonio: '8,234,567.890000', totalCuotas: '4,688.234', numeroAportantes: '789' },
            rendimientos: [
                { periodo: 'Desde su inicio', valor: '8.67%' },
                { periodo: 'Últimos 30 días', valor: '9.67%' },
                { periodo: 'Últimos 90 días', valor: '11.89%' },
                { periodo: 'Últimos 180 días', valor: '13.45%' },
                { periodo: 'Últimos 365 días', valor: '14.78%' }
            ],
            volatilidad: [
                { periodo: 'Últimos 30 días', valor: '3.789012%' },
                { periodo: 'Últimos 90 días', valor: '3.456789%' },
                { periodo: 'Últimos 180 días', valor: '3.876543%' },
                { periodo: 'Últimos 365 días', valor: '1.567890%' }
            ],
            comite: [
                { nombre: 'Diego Santana', cargo: 'Presidente' },
                { nombre: 'Diego Santana', cargo: 'Vicepresidente' },
                { nombre: 'Diego Santana', cargo: 'Miembro' },
                { nombre: 'Diego Santana', cargo: 'Independiente' },
                { nombre: 'Diego Santana', cargo: 'Miembro' },
                { nombre: 'Diego Santana', cargo: 'Suplente' }
            ]
        }
    };

    // --- ELEMENTOS DEL DOM ---
    const navLinks = document.querySelectorAll('nav a[data-submenu]');
    const submenuContainer = document.getElementById('submenu-container');
    const submenuContentEl = submenuContainer.querySelector('.submenu-content');
    const fondoDetalleSection = document.getElementById('fondo-detalle');
    const fondoDetalleContainer = document.querySelector('.fondo-detalle-container');
    const fondosHomeSection = document.getElementById('fondos-home');
    const somosPioneerSection = document.getElementById('somos-pioneer-detalle');
    const somosPioneerContainer = document.querySelector('.somos-pioneer-container');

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
        
        if (key === 'fondos-inversion') {
            let listItems = data.links.map(link => 
                `<li><a href="#" data-fondo="${link.fondoKey}">${link.text}</a></li>`
            ).join('');
            submenuContentEl.innerHTML = `<ul class="submenu-links">${listItems}</ul>`;
            
            const fondoLinks = submenuContentEl.querySelectorAll('a[data-fondo]');
            fondoLinks.forEach(fondoLink => {
                fondoLink.addEventListener('click', (e) => {
                    e.preventDefault();
                    const fondoKey = fondoLink.getAttribute('data-fondo');
                    showFondoDetalle(fondoKey);
                });
            });
        } else if (key === 'somos-pioneer') {
            let listItems = data.links.map(link => 
                `<li><a href="#" data-pioneer="${link.key}">${link.text}</a></li>`
            ).join('');
            submenuContentEl.innerHTML = `<ul class="submenu-links">${listItems}</ul>`;
            
            const pioneerLinks = submenuContentEl.querySelectorAll('a[data-pioneer]');
            pioneerLinks.forEach(pioneerLink => {
                pioneerLink.addEventListener('click', (e) => {
                    e.preventDefault();
                    const pioneerKey = pioneerLink.getAttribute('data-pioneer');
                    showSomosPioneerContent(pioneerKey);
                });
            });
        }

        submenuContainer.classList.remove('hidden');
        navLinks.forEach(l => l.classList.remove('active'));
        activeLink.classList.add('active');
        activeSubmenu = key;
        
        // Scroll al submenu
        setTimeout(() => {
            submenuContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
        document.getElementById('que-hacemos-section').style.display = 'block';
        fondosHomeSection.style.display = 'block';
    }

    // --- SOMOS PIONEER CONTENT ---
    function showSomosPioneerContent(key) {
        document.getElementById('que-hacemos-section').style.display = 'none';
        fondosHomeSection.style.display = 'none';
        fondoDetalleSection.classList.add('hidden');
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
                            </div>
                        </div>
                    </div>
                </div>
            `;
            
            const bioButtons = somosPioneerContainer.querySelectorAll('.bio-button');
            bioButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    const bioType = btn.getAttribute('data-bio');
                    showBiografia(bioType);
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
                            </div>
                        </div>
                        <div class="consejo-card">
                            <div class="consejo-image-placeholder"></div>
                            <div class="consejo-info">
                                <div class="consejo-name">Luis León Herbert</div>
                                <div class="consejo-cargo">Vicepresidente</div>
                            </div>
                        </div>
                        <div class="consejo-card">
                            <div class="consejo-image-placeholder"></div>
                            <div class="consejo-info">
                                <div class="consejo-name">Héctor Garrido Mejía</div>
                                <div class="consejo-cargo">Secretario</div>
                            </div>
                        </div>
                        <div class="consejo-card">
                            <div class="consejo-image-placeholder"></div>
                            <div class="consejo-info">
                                <div class="consejo-name">Carlos Sosa Castro</div>
                                <div class="consejo-cargo">Tesorero</div>
                            </div>
                        </div>
                        <div class="consejo-card">
                            <div class="consejo-image-placeholder"></div>
                            <div class="consejo-info">
                                <div class="consejo-name">Yamil Isaías García</div>
                                <div class="consejo-cargo">Vocal</div>
                            </div>
                        </div>
                        <div class="consejo-card">
                            <div class="consejo-image-placeholder"></div>
                            <div class="consejo-info">
                                <div class="consejo-name">Maribel Pérez Núñez</div>
                                <div class="consejo-cargo">Vocal</div>
                            </div>
                        </div>
                        <div class="consejo-card">
                            <div class="consejo-image-placeholder"></div>
                            <div class="consejo-info">
                                <div class="consejo-name">Juan González Pimentel</div>
                                <div class="consejo-cargo">Vocal</div>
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

        document.getElementById('que-hacemos-section').style.display = 'none';
        fondosHomeSection.style.display = 'none';
        somosPioneerSection.classList.add('hidden');

        const statsHTML = `
            <div class="stat-item">
                <div class="stat-label">Valor Cuota</div>
                <div class="stat-value">${fondo.stats.cuota}</div>
            </div>
            <div class="stat-item">
                <div class="stat-label">Valor Cuota Anterior</div>
                <div class="stat-value">${fondo.stats.valorCuota}</div>
            </div>
            <div class="stat-item">
                <div class="stat-label">Patrimonio</div>
                <div class="stat-value">${fondo.stats.patrimonio}</div>
            </div>
            <div class="stat-item">
                <div class="stat-label">Total Cuotas</div>
                <div class="stat-value">${fondo.stats.totalCuotas}</div>
            </div>
            <div class="stat-item">
                <div class="stat-label">N° Aportantes</div>
                <div class="stat-value">${fondo.stats.numeroAportantes}</div>
            </div>
        `;

        const rendimientosHTML = fondo.rendimientos.map(r => `
            <div class="rendimiento-item">
                <div class="rendimiento-periodo">${r.periodo}</div>
                <div class="rendimiento-valor">${r.valor}</div>
            </div>
        `).join('');

        let rendimientosDolaresHTML = '';
        if (fondo.rendimientosDolares) {
            const dolaresItems = fondo.rendimientosDolares.map(r => `
                <div class="rendimiento-item">
                    <div class="rendimiento-periodo">${r.periodo}</div>
                    <div class="rendimiento-valor">${r.valor}</div>
                </div>
            `).join('');
            
            rendimientosDolaresHTML = `
                <div class="rendimiento-dolares">
                    <h3 class="rendimiento-dolares-title">Valor Cuota en Dólares (%)</h3>
                    <div class="rendimiento-grid">
                        ${dolaresItems}
                    </div>
                </div>
            `;
        }

        const volatilidadHTML = fondo.volatilidad.map(v => `
            <div class="volatilidad-item">
                <div class="volatilidad-periodo">${v.periodo}</div>
                <div class="volatilidad-valor">${v.valor}</div>
            </div>
        `).join('');

        const comiteHTML = fondo.comite.map(m => `
            <div class="comite-member">
                <div class="member-name">${m.nombre}</div>
                <div class="member-role">${m.cargo}</div>
            </div>
        `).join('');

        fondoDetalleContainer.innerHTML = `
            <div class="fondo-header">
                <h1 class="fondo-title-main">${fondo.title}</h1>
                <p class="fondo-description">${fondo.description}</p>
            </div>

            <div class="fondo-stats">
                <h2 class="stats-title">Valoración de la Cuota</h2>
                <div class="stats-grid">
                    ${statsHTML}
                </div>
            </div>

            <div class="fondo-rendimiento">
                <h2 class="rendimiento-title">Rendimientos RD$ (se consideran dividendos repartidos hasta la fecha)</h2>
                <div class="rendimiento-grid">
                    ${rendimientosHTML}
                </div>
                
                ${rendimientosDolaresHTML}
                
                <div class="volatilidad-section">
                    <h3 class="volatilidad-title">Volatilidad</h3>
                    <div class="volatilidad-grid">
                        ${volatilidadHTML}
                    </div>
                </div>
            </div>

            <div class="fondo-comite">
                <h2 class="comite-title">Comité de Inversión</h2>
                <p class="comite-description">
                    El Comité de Inversión está formado por profesionales con experiencia reconocida en distintos campos de inversión. 
                    Cada miembro aporta su conocimiento para la toma de decisiones estratégicas del fondo.
                </p>
                <div class="comite-grid">
                    ${comiteHTML}
                </div>
            </div>

            <div class="fondo-documentos">
                <h2 class="documentos-title">Documentos</h2>
                <div class="documentos-tabs">
                    <button class="doc-tab" data-tab="histórico">Valor Histórico de las Cuotas</button>
                    <button class="doc-tab" data-tab="ficham">Ficha Mensual</button>
                    <button class="doc-tab" data-tab="fichad">Fichas Diaria</button>
                    <button class="doc-tab" data-tab="publicaciones">Publicaciones Trimestrales</button>
                    <button class="doc-tab" data-tab="riesgo">Calificacion de Riesgo</button>
                    <button class="doc-tab" data-tab="memorias">Memorias Anuales</button>
                    <button class="doc-tab" data-tab="hechos">Hechos Relevantes</button>
                    <button class="doc-tab" data-tab="aviso">Aviso de la Oferta Publica</button>
                    <button class="doc-tab" data-tab="folleto">Folleto Informativo y Reglamento</button>
                    <button class="doc-tab" data-tab="aportantes">Representante de Aportantes</button>
                </div>
                <div class="documentos-list">
                    <div class="documentos-empty">No hay documentos disponibles en este momento.</div>
                </div>
            </div>
        `;

        const docTabs = fondoDetalleContainer.querySelectorAll('.doc-tab');
        const documentosList = fondoDetalleContainer.querySelector('.documentos-list');
        
        docTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                docTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                documentosList.innerHTML = '<div class="documentos-empty">No hay documentos disponibles en este momento.</div>';
            });
        });

        fondoDetalleSection.classList.remove('hidden');
        
        setTimeout(() => {
            fondoDetalleSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }

    // --- CLICK OUTSIDE ---
    document.addEventListener('click', (e) => {
        if (!e.target.closest('nav') && !e.target.closest('#submenu-container') && !e.target.closest('#fondo-detalle') && !e.target.closest('#somos-pioneer-detalle')) {
            hideAll();
        }
    });

    console.log("Sistema completo de navegación inicializado.");
});