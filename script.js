/**
 * ==========================================================================
 * PORTAFOLIO WEB PERSONAL - TATIANA GUSHCHINA GORBUNOVA
 * Desarrolladora Web Junior
 * 
 * Este archivo contiene la lógica interactiva en JavaScript puro (Vanilla JS):
 * 1. Cambio de idioma interactivo (Español / English)
 * 2. Filtrado de proyectos por categoría técnica
 * 3. Copiado rápido de correo electrónico con confirmación visual
 * 4. Validación y envío del formulario de contacto
 * 5. Menú de navegación responsive para dispositivos móviles
 * 6. Desplazamiento suave y resaltado de sección activa
 * 7. Desplegable de la guía de publicación en GitHub Pages
 * ==========================================================================
 */

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initLanguageSwitcher();
  initProjectFilters();
  initContactForm();
  initCopyEmail();
  initCopyPortfolioUrl();
  initBackToTop();
  initGitHubPagesGuide();
  initCvHandlers();
});

/**
 * --------------------------------------------------------------------------
 * 1. NAVEGACIÓN Y MENÚ MÓVIL
 * --------------------------------------------------------------------------
 */
function initNavigation() {
  const menuToggleBtn = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Alternar menú en dispositivos móviles
  if (menuToggleBtn && navMenu) {
    menuToggleBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      menuToggleBtn.setAttribute('aria-expanded', isOpen);
    });

    // Cerrar menú al hacer clic en cualquier enlace
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuToggleBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Resaltar sección activa al hacer scroll (ScrollSpy)
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });
}

/**
 * --------------------------------------------------------------------------
 * 2. CAMBIO DE IDIOMA (ESPAÑOL <-> INGLÉS)
 * --------------------------------------------------------------------------
 */
// Diccionario de traducciones para alternar de forma inmediata sin recargar
const translations = {
  es: {
    nav_home: "Inicio",
    nav_about: "Sobre mí",
    nav_skills: "Habilidades",
    nav_projects: "Proyectos",
    nav_experience: "Experiencia & Formación",
    nav_contact: "Contacto",

    hero_badge: "Disponible para incorporación inmediata",
    hero_title: "Tatiana Gushchina Gorbunova",
    hero_role: "Desarrolladora Web Junior",
    hero_desc: "Apasionada del Desarrollo de Aplicaciones Web con experiencia previa en administración, exportaciones y logística. Combino la organización, la gestión y el trato con clientes con sólidos conocimientos técnicos de frontend y backend. Busco incorporarme a una empresa tecnológica para seguir creciendo como desarrolladora web.",
    btn_view_projects: "Ver proyectos",
    btn_download_cv: "Descargar CV (PDF)",
    btn_preview_cv: "Ver CV",
    btn_preview_cv_card: "Ver currículum en pantalla",
    hero_location: "Madrid, España",
    hero_badge_photo: "Estudiante DAW",
    hero_badge_photo_sub: "Digitech Madrid (2025–2027)",

    about_title: "Sobre mí",
    about_subtitle: "De la administración internacional al desarrollo de software",
    about_p1: "Mi trayectoria profesional comenzó en el ámbito de la administración, las exportaciones y la gestión logística en empresas de alcance internacional. Durante años coordiné documentación aduanera internacional, optimicé registros de inventarios y resolví incidencias complejas trabajando en equipos multidisciplinares bajo plazos exigentes.",
    about_quote: "«El cambio de sector no es empezar desde cero: es sumar una sólida madurez laboral, atención al detalle y visión de negocio a la pasión por el código.»",
    about_p2: "Mi vocación tecnológica me impulsó a dar el salto al desarrollo de software, cursando actualmente el <strong>CFGS en Desarrollo de Aplicaciones Web (DAW) en Digitech Madrid</strong>. Aporto rigor analítico, adaptabilidad ante nuevos retos y una constante curiosidad por construir soluciones informáticas eficientes y escalables.",

    data_title: "Datos Personales",
    data_phone: "Teléfono",
    data_email: "Correo",
    data_city: "Ubicación",
    data_city_val: "Madrid, España",
    data_github: "GitHub",
    data_linkedin: "LinkedIn",
    data_driving: "Otros datos",
    data_driving_val: "Carnet B • Vehículo propio • Disponibilidad para viajar",
    languages_title: "Idiomas",
    lang_ru: "Ruso",
    lang_ru_lvl: "Nativo",
    lang_en: "Inglés",
    lang_en_lvl: "B2 (Cambridge First)",
    lang_de: "Alemán",
    lang_de_lvl: "B2 (Goethe-Zertifikat)",

    skills_title: "Habilidades Técnicas",
    skills_subtitle: "Conocimientos adquiridos en DAW y proyectos prácticos",
    skills_front_title: "Frontend",
    skills_front_desc1: "HTML5 semántico, maquetación CSS3 moderna, Flexbox y CSS Grid.",
    skills_front_desc2: "JavaScript interactivo, manipulación del DOM y diseño responsive.",
    skills_front_desc3: "Fundamentos de diseño UX/UI orientados al usuario.",
    skills_back_title: "Backend & POO",
    skills_back_desc1: "Programación Orientada a Objetos en Java y PHP.",
    skills_back_desc2: "Creación de aplicaciones de escritorio con Java y JavaFX.",
    skills_back_desc3: "Modelado UML, XML, desarrollo e integración de APIs.",
    skills_db_title: "Bases de Datos & Sistemas",
    skills_db_desc1: "Bases de datos relacionales: SQL, MySQL, Oracle, MariaDB.",
    skills_db_desc2: "Configuración de servidores Apache y entornos LAMP.",
    skills_db_desc3: "Conocimientos básicos de Linux y comandos Bash.",
    skills_tools_title: "Herramientas & Entornos",
    skills_tools_desc1: "Control de versiones con Git y flujos en GitHub.",
    skills_tools_desc2: "IDEs: Visual Studio Code, NetBeans, Maven y Docker.",
    skills_tools_desc3: "Fundamentos de ciberseguridad en aplicaciones web y Python.",

    soft_skills_title: "Habilidades Blandas (Soft Skills)",
    soft_1: "Atención meticulosa al detalle",
    soft_2: "Comunicación fluida con clientes y proveedores",
    soft_3: "Trabajo en equipo y cooperación",
    soft_4: "Alta adaptabilidad y resolución de problemas",
    soft_5: "Experiencia en entorno multicultural e internacional",
    soft_6: "Gestión eficiente del tiempo y prioridades",

    projects_title: "Mis Proyectos",
    projects_subtitle: "Proyectos desarrollados y disponibles en mi repositorio de GitHub",
    filter_all: "Todos",
    filter_web: "Desarrollo Web (Frontend)",
    filter_java: "Java / Escritorio",
    btn_view_github: "Ver en GitHub",
    project_reserved_space: "Espacio reservado para captura",
    project_reserved_hint: "Añade tu imagen en: assets/images/",

    proj1_title: "Project Studio Pilates",
    proj1_desc: "Sitio web interactivo y adaptativo para un estudio de pilates profesional. Incluye presentación de clases, catálogo de servicios, diseño responsive optimizado para móviles y formulario interactivo.",

    proj2_title: "JavaQuizFX",
    proj2_desc: "Aplicación de escritorio interactiva tipo quiz de preguntas y respuestas. Diseñada con Java, JavaFX, arquitectura POO modular y gestión de dependencias y compilación mediante Maven en NetBeans.",

    timeline_title: "Experiencia y Formación",
    timeline_subtitle: "Mi trayectoria profesional y académica en constante evolución",
    timeline_edu_col: "Formación Académica",
    timeline_exp_col: "Experiencia Laboral",

    edu1_title: "CFGS Desarrollo de Aplicaciones Web (DAW)",
    edu1_place: "Digitech Madrid • 2025 – 2027 (En curso)",
    edu1_desc: "Formación oficial superior en desarrollo front-end, back-end, bases de datos relacionales, despliegue de aplicaciones y seguridad web.",

    edu2_title: "Grado en Comercio y Administración",
    edu2_place: "Universidad Estatal N.I. Lobachevsky, Nizhny Novgorod (Rusia) • 2010 – 2013",
    edu2_desc: "Formación universitaria en gestión comercial, administración de empresas, comercio internacional y procesos económicos.",

    edu3_title: "Diploma de Economía y Contabilidad",
    edu3_place: "Instituto de Economía y Derecho, Nizhny Novgorod (Rusia) • 2000 – 2003",
    edu3_desc: "Especialización en contabilidad financiera, registro económico y auditoría administrativa.",

    exp1_title: "Auxiliar administrativa - Servicios administrativos",
    exp1_place: "Aljarapir, S. A. • Enero 2023 – 2024",
    exp1_task1: "Gestión y archivo de documentación administrativa y legal.",
    exp1_task2: "Registro informático de facturas, albaranes y pedidos de compra.",
    exp1_task3: "Apoyo operativo a los departamentos de contabilidad y compras.",

    exp2_title: "Auxiliar administrativa - Dpto. de Exportaciones",
    exp2_place: "Rivasam (Grupo Jorge) • Diciembre 2021 – Enero 2023",
    exp2_task1: "Preparación de documentación para exportación: facturas comerciales, packing lists y certificados oficiales.",
    exp2_task2: "Seguimiento exhaustivo de pedidos internacionales hasta su entrega final.",
    exp2_task3: "Comunicación directa y resolución de incidencias con clientes extranjeros.",
    exp2_task4: "Control de plazos críticos y gestión de trámites aduaneros.",

    exp3_title: "Auxiliar administrativa - Gestión de flota",
    exp3_place: "Marcotran • Febrero 2018 – Enero 2019",
    exp3_task1: "Control de documentación de vehículos y conductores: revisiones ITV y pólizas de seguros.",
    exp3_task2: "Gestión administrativa de mantenimientos preventivos y reparaciones mecánicas.",

    contact_title: "Contacto",
    contact_subtitle: "¿Tienes una propuesta o quieres conocer más sobre mi perfil? ¡Hablemos!",
    contact_card_email: "Correo Electrónico",
    contact_card_phone: "Teléfono",
    contact_card_github: "Perfil de GitHub",
    contact_card_linkedin: "Perfil de LinkedIn",
    btn_copy_email: "Copiar correo",
    email_copied: "¡Copiado!",

    cv_card_title: "¿Deseas mi currículum en PDF?",
    cv_card_desc: "Puedes descargar mi CV completo con todos los detalles de mi formación, experiencia y datos de contacto.",
    btn_download_cv_card: "Descargar CV en PDF",

    form_title: "Envíame un mensaje",
    form_name_label: "Nombre completo",
    form_name_ph: "Tu nombre o empresa",
    form_email_label: "Correo electrónico",
    form_email_ph: "tucorreo@ejemplo.com",
    form_msg_label: "Mensaje",
    form_msg_ph: "Escribe aquí tu consulta o propuesta...",
    btn_send_msg: "Enviar mensaje",
    form_success_msg: "¡Gracias por tu mensaje! Tu cliente de correo se abrirá para enviarlo directamente a the.gushchina@gmail.com",

    gh_guide_title: "¿Cómo publicar este portafolio gratis en GitHub Pages?",
    gh_step1: "Sube este proyecto a un nuevo repositorio público en tu cuenta de GitHub (por ejemplo <code>tatiana-portfolio</code> o <code>Gtany.github.io</code>).",
    gh_step2: "Entra en el repositorio en GitHub y ve a la pestaña <strong>Settings</strong> (Configuración) > sección <strong>Pages</strong>.",
    gh_step3: "En <strong>Build and deployment</strong> > <strong>Branch</strong>, selecciona la rama <code>main</code> y la carpeta <code>/ (root)</code>, luego haz clic en <strong>Save</strong>.",
    gh_step4: "¡Listo! En unos minutos tu portafolio estará publicado gratuitamente en la URL <code>https://gtany.github.io/</code>.",

    footer_rights: "Todos los derechos reservados. Desarrollado con HTML5, CSS3 y JavaScript puro."
  },

  en: {
    nav_home: "Home",
    nav_about: "About Me",
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_experience: "Experience & Education",
    nav_contact: "Contact",

    hero_badge: "Available for immediate hire",
    hero_title: "Tatiana Gushchina Gorbunova",
    hero_role: "Junior Web Developer",
    hero_desc: "Passionate about Web Application Development with prior background in administration, exports, and logistics. I combine organizational skills, business rigor, and client care with strong front-end and back-end technical foundations. Looking to join a tech company to keep growing as a web developer.",
    btn_view_projects: "View projects",
    btn_download_cv: "Download CV (PDF)",
    btn_preview_cv: "View CV",
    btn_preview_cv_card: "View resume on screen",
    hero_location: "Madrid, Spain",
    hero_badge_photo: "DAW Student",
    hero_badge_photo_sub: "Digitech Madrid (2025–2027)",

    about_title: "About Me",
    about_subtitle: "From international administration to software development",
    about_p1: "My professional career started in administration, international exports, and logistics management across multinational companies. For years I coordinated customs documentation, optimized inventory records, and solved complex issues working in multicultural teams under demanding deadlines.",
    about_quote: "«Switching sectors isn't starting from scratch: it adds proven professional maturity, attention to detail, and business acumen to my passion for code.»",
    about_p2: "My passion for technology motivated me to transition into software development, currently pursuing the <strong>Higher National Diploma in Web Applications Development (DAW) at Digitech Madrid</strong>. I bring analytical rigor, adaptability, and an eagerness to build clean, efficient, and scalable software solutions.",

    data_title: "Personal Details",
    data_phone: "Phone",
    data_email: "Email",
    data_city: "Location",
    data_city_val: "Madrid, Spain",
    data_github: "GitHub",
    data_linkedin: "LinkedIn",
    data_driving: "Other Info",
    data_driving_val: "Driver's license B • Own vehicle • Available for travel",
    languages_title: "Languages",
    lang_ru: "Russian",
    lang_ru_lvl: "Native",
    lang_en: "English",
    lang_en_lvl: "B2 (Cambridge First)",
    lang_de: "German",
    lang_de_lvl: "B2 (Goethe-Zertifikat)",

    skills_title: "Technical Skills",
    skills_subtitle: "Competencies acquired through DAW and practical projects",
    skills_front_title: "Frontend",
    skills_front_desc1: "Semantic HTML5, modern CSS3 layout, Flexbox, and CSS Grid.",
    skills_front_desc2: "Interactive JavaScript, DOM manipulation, and responsive design.",
    skills_front_desc3: "User-centered UX/UI design fundamentals.",
    skills_back_title: "Backend & OOP",
    skills_back_desc1: "Object-Oriented Programming in Java and PHP.",
    skills_back_desc2: "Desktop application development using Java and JavaFX.",
    skills_back_desc3: "UML modeling, XML, API development and integration.",
    skills_db_title: "Databases & Systems",
    skills_db_desc1: "Relational databases: SQL, MySQL, Oracle, MariaDB.",
    skills_db_desc2: "Apache web server configuration and LAMP stacks.",
    skills_db_desc3: "Core Linux knowledge and Bash command-line tools.",
    skills_tools_title: "Tools & Environments",
    skills_tools_desc1: "Version control with Git and GitHub workflows.",
    skills_tools_desc2: "IDEs: Visual Studio Code, NetBeans, Maven, and Docker.",
    skills_tools_desc3: "Web application cybersecurity fundamentals and Python.",

    soft_skills_title: "Soft Skills",
    soft_1: "Meticulous attention to detail",
    soft_2: "Clear communication with clients and suppliers",
    soft_3: "Teamwork and collaborative mindset",
    soft_4: "High adaptability and proactive problem-solving",
    soft_5: "International & multicultural environment experience",
    soft_6: "Efficient time management and prioritization",

    projects_title: "My Projects",
    projects_subtitle: "Projects developed and available on my GitHub repository",
    filter_all: "All",
    filter_web: "Web Development (Frontend)",
    filter_java: "Java / Desktop",
    btn_view_github: "View on GitHub",
    project_reserved_space: "Reserved image / screenshot space",
    project_reserved_hint: "Drop your screenshot in: assets/images/",

    proj1_title: "Project Studio Pilates",
    proj1_desc: "Interactive and responsive website for a professional Pilates studio. Features class presentations, service catalogs, mobile-optimized responsive design, and an interactive contact form.",

    proj2_title: "JavaQuizFX",
    proj2_desc: "Interactive desktop quiz application with multiple-choice questions. Built in Java with JavaFX, modular OOP architecture, and dependency management with Maven in NetBeans.",

    timeline_title: "Experience & Education",
    timeline_subtitle: "My continuous academic and professional journey",
    timeline_edu_col: "Education",
    timeline_exp_col: "Work Experience",

    edu1_title: "Higher Technician in Web Application Development (DAW)",
    edu1_place: "Digitech Madrid • 2025 – 2027 (In progress)",
    edu1_desc: "Higher education diploma focusing on front-end, back-end, relational databases, web application deployment, and security.",

    edu2_title: "Bachelor's Degree in Commerce & Administration",
    edu2_place: "N.I. Lobachevsky State University, Nizhny Novgorod (Russia) • 2010 – 2013",
    edu2_desc: "University degree in business administration, international trade, commercial management, and economics.",

    edu3_title: "Diploma in Economics & Accounting",
    edu3_place: "Institute of Economics & Law, Nizhny Novgorod (Russia) • 2000 – 2003",
    edu3_desc: "Specialized vocational degree in financial accounting, corporate records, and administrative auditing.",

    exp1_title: "Administrative Assistant - Administrative Services",
    exp1_place: "Aljarapir, S. A. • January 2023 – 2024",
    exp1_task1: "Management and filing of administrative, financial, and legal documentation.",
    exp1_task2: "Data entry of invoices, delivery notes, and purchase orders into the IT system.",
    exp1_task3: "Cross-functional support for accounting and procurement departments.",

    exp2_title: "Administrative Assistant - Export Department",
    exp2_place: "Rivasam (Grupo Jorge) • December 2021 – January 2023",
    exp2_task1: "Preparation of export paperwork: commercial invoices, packing lists, and official certificates.",
    exp2_task2: "End-to-end tracking of international shipments until final delivery.",
    exp2_task3: "Direct customer communication and troubleshooting with international clients.",
    exp2_task4: "Strict adherence to customs documentation and delivery timelines.",

    exp3_title: "Administrative Assistant - Fleet Management",
    exp3_place: "Marcotran • February 2018 – January 2019",
    exp3_task1: "Vehicle and driver compliance: roadworthiness inspections (ITV) and insurance renewals.",
    exp3_task2: "Administrative scheduling of vehicle repairs and preventive maintenance.",

    contact_title: "Contact",
    contact_subtitle: "Have an opportunity or want to learn more about my profile? Let's connect!",
    contact_card_email: "Email Address",
    contact_card_phone: "Phone",
    contact_card_github: "GitHub Profile",
    contact_card_linkedin: "LinkedIn Profile",
    btn_copy_email: "Copy email",
    email_copied: "Copied!",

    cv_card_title: "Looking for my PDF resume?",
    cv_card_desc: "You can download my full CV containing complete details on my education, work experience, and contact info.",
    btn_download_cv_card: "Download PDF Resume",

    form_title: "Send Me a Message",
    form_name_label: "Full Name",
    form_name_ph: "Your name or company",
    form_email_label: "Email Address",
    form_email_ph: "youremail@example.com",
    form_msg_label: "Message",
    form_msg_ph: "Write your inquiry or proposal here...",
    btn_send_msg: "Send Message",
    form_success_msg: "Thank you! Your email client will now open to send this message directly to the.gushchina@gmail.com",

    gh_guide_title: "How to publish this portfolio for free on GitHub Pages?",
    gh_step1: "Upload this project to a new public repository on your GitHub account (e.g. <code>tatiana-portfolio</code> or <code>Gtany.github.io</code>).",
    gh_step2: "Open the repository on GitHub and navigate to <strong>Settings</strong> > <strong>Pages</strong>.",
    gh_step3: "Under <strong>Build and deployment</strong> > <strong>Branch</strong>, select the <code>main</code> branch and <code>/ (root)</code> folder, then click <strong>Save</strong>.",
    gh_step4: "Done! In just a few minutes, your portfolio will be live for free at <code>https://gtany.github.io/</code>.",

    footer_rights: "All rights reserved. Built with pure HTML5, CSS3, and modern Vanilla JavaScript."
  }
};

let currentLang = 'es';

function initLanguageSwitcher() {
  const langToggleBtn = document.getElementById('lang-toggle');
  if (!langToggleBtn) return;

  langToggleBtn.addEventListener('click', () => {
    currentLang = currentLang === 'es' ? 'en' : 'es';
    updateLanguage(currentLang);
  });
}

function updateLanguage(lang) {
  const langToggleBtn = document.getElementById('lang-toggle');
  if (langToggleBtn) {
    langToggleBtn.querySelector('.lang-text').textContent = lang === 'es' ? 'EN' : 'ES';
    langToggleBtn.setAttribute('title', lang === 'es' ? 'Switch to English' : 'Cambiar a Español');
  }

  // Actualizar atributos data-i18n
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });

  // Actualizar placeholders en el formulario
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const msgInput = document.getElementById('contact-message');

  if (nameInput) nameInput.placeholder = translations[lang].form_name_ph;
  if (emailInput) emailInput.placeholder = translations[lang].form_email_ph;
  if (msgInput) msgInput.placeholder = translations[lang].form_msg_ph;

  document.documentElement.lang = lang;
}

/**
 * --------------------------------------------------------------------------
 * 3. FILTRADO DE PROYECTOS POR CATEGORÍA
 * --------------------------------------------------------------------------
 */
function initProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remover clase active de todos los botones y asignar al actual
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

/**
 * --------------------------------------------------------------------------
 * 4. COPIAR EMAIL AL PORTAPAPELES
 * --------------------------------------------------------------------------
 */
function initCopyEmail() {
  const copyBtn = document.getElementById('copy-email-btn');
  const emailText = "the.gushchina@gmail.com";

  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(emailText);
      const originalText = copyBtn.innerHTML;
      copyBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span>${translations[currentLang].email_copied}</span>
      `;
      copyBtn.classList.add('btn-navy');

      setTimeout(() => {
        copyBtn.innerHTML = originalText;
        copyBtn.classList.remove('btn-navy');
      }, 2500);
    } catch (err) {
      console.warn("No se pudo copiar automáticamente:", err);
      window.location.href = `mailto:${emailText}`;
    }
  });
}

function initCopyPortfolioUrl() {
  const copyBtn = document.getElementById('copy-portfolio-url-btn');
  const portfolioUrl = "https://gtany.github.io";

  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(portfolioUrl);
      const originalText = copyBtn.innerHTML;
      copyBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span>¡URL Copiada!</span>
      `;
      copyBtn.style.backgroundColor = "#10B981";

      setTimeout(() => {
        copyBtn.innerHTML = originalText;
        copyBtn.style.backgroundColor = "";
      }, 2500);
    } catch (err) {
      prompt("Copia tu dirección de portafolio:", portfolioUrl);
    }
  });
}

/**
 * --------------------------------------------------------------------------
 * 5. VALIDACIÓN Y FORMULARIO DE CONTACTO
 * --------------------------------------------------------------------------
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !message) {
      alert(currentLang === 'es' ? "Por favor completa todos los campos del formulario." : "Please fill in all form fields.");
      return;
    }

    // Mostrar mensaje de confirmación
    if (feedback) {
      feedback.textContent = translations[currentLang].form_success_msg;
      feedback.className = "form-feedback success";
    }

    // Abrir cliente de correo directamente con mailto formateado
    const subject = encodeURIComponent(`Contacto desde Portafolio Web - ${name}`);
    const body = encodeURIComponent(`Hola Tatiana,\n\nMi nombre es: ${name}\nCorreo de contacto: ${email}\n\nMensaje:\n${message}\n\n---\nEnviado desde tu portafolio web personal.`);
    
    setTimeout(() => {
      window.location.href = `mailto:the.gushchina@gmail.com?subject=${subject}&body=${body}`;
    }, 400);

    form.reset();
  });
}

/**
 * --------------------------------------------------------------------------
 * 6. BOTÓN VOLVER ARRIBA
 * --------------------------------------------------------------------------
 */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/**
 * --------------------------------------------------------------------------
 * 7. GUÍA DESPLEGABLE DE GITHUB PAGES
 * --------------------------------------------------------------------------
 */
function initGitHubPagesGuide() {
  const guideHeader = document.getElementById('gh-guide-header');
  const guideSteps = document.getElementById('gh-guide-steps');
  const toggleIcon = document.getElementById('gh-toggle-icon');

  if (!guideHeader || !guideSteps) return;

  guideHeader.addEventListener('click', () => {
    const isHidden = guideSteps.style.display === 'none';
    guideSteps.style.display = isHidden ? 'flex' : 'none';
    if (toggleIcon) {
      toggleIcon.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)';
    }
  });
}

/**
 * --------------------------------------------------------------------------
 * 8. MANEJO DE DESCARGA Y VISOR DE CURRÍCULUM EN PDF
 * --------------------------------------------------------------------------
 */
function initCvHandlers() {
  const downloadBtns = document.querySelectorAll('.btn-download-cv');
  const previewBtns = document.querySelectorAll('.btn-preview-cv');
  const modal = document.getElementById('cv-modal');
  const modalClose = document.getElementById('cv-modal-close');
  const modalDownloadBtn = document.getElementById('modal-download-btn');
  const toast = document.getElementById('cv-toast');
  const toastText = document.getElementById('cv-toast-text');

  function showToast(message, duration = 3500) {
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.classList.add('active');
    setTimeout(() => {
      toast.classList.remove('active');
    }, duration);
  }

  function openModal() {
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal() {
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  async function handleDownload(e) {
    if (e) e.preventDefault();
    showToast(currentLang === 'es' ? "Iniciando descarga del currículum..." : "Starting resume download...");

    const pdfUrl = "/CV_Tatiana_Gushchina.pdf";
    try {
      const response = await fetch(pdfUrl);
      if (!response.ok) throw new Error("HTTP error " + response.status);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = "CV_Tatiana_Gushchina.pdf";
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      showToast(currentLang === 'es' ? "¡Descarga completada! También puedes verlo en pantalla." : "Download completed! You can also view it on screen.");
      setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
    } catch (err) {
      console.warn("Descarga por Blob no permitida por seguridad del navegador, abriendo visor:", err);
      // Fallback: Si el navegador bloquea la descarga en el entorno iframe, abrimos el visor integrado
      openModal();
      showToast(currentLang === 'es' ? "Mostrando visor de CV en pantalla..." : "Displaying resume viewer on screen...");
    }
  }

  downloadBtns.forEach(btn => btn.addEventListener('click', handleDownload));
  if (modalDownloadBtn) modalDownloadBtn.addEventListener('click', handleDownload);
  previewBtns.forEach(btn => btn.addEventListener('click', openModal));

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeModal();
    }
  });
}
