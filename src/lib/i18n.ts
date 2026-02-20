import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'es',
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: {
        translation: {
          nav: {
            about: 'About',
            projects: 'Projects',
            skills: 'Skills',
            education: 'Education',
            experience: 'Experience',
            contact: 'Contact',
            cv: 'CV'
          },
          hero: {
            kicker: 'Building end-to-end web products',
            title: 'Full Stack Developer',
            sub: 'Specialized in React · Node · APIs · SQL · Python. Focused on performance, DX and quality delivery (tests + CI/CD).',
            ctaProjects: 'View projects',
            ctaContact: 'Contact',
            status: 'Available · Freelance/Full-time',
            quickInfo: 'Quick Info',
            location: 'Location: Tarragona (remote/onsite)'
          },
          about: {
            title: 'About',
            p1: 'Full Stack Developer with experience in web development in professional environments. I work with React on the frontend and Django and fastAPI on the backend, integrating APIs, handling data, and delivering end-to-end functionalities. Focused on maintainable code, team collaboration, and continuous improvement (performance, quality, processes).',
            list: [
              'Clean and scalable architectures (DDD/hexagonal when applicable).',
              'Robust APIs with auth, roles, validation, and observability.',
              'Fast UX: caching, SSR/SSG, bundle optimization.',
              'Testing and automation: unit/integration + pipelines.'
            ]
          },
          projects: {
            title: 'Projects',
            items: {
              one: {
                title: 'Show Me Your Collection',
                desc: 'ShowMeYourCollection is a full-stack platform for managing MTG collections with a social and moderation focus. Its value proposition is to centralize inventory, user relationships, and real-time administration in a single app.'
              },
            }
          },
          skills: {
            title: 'Skills',
            subtitle: 'Group by areas. Avoid infinite lists: what you actually master.'
          },
          education: {
            title: 'Education',
            items: [
              {
                degree: 'Bachelor in Computer Engineering',
                school: 'Universitat Oberta de Catalunya',
                period: '2024 — 2028',
                bullets: []
              },
              {
                degree: 'Higher Vocational Training in Web Application Development',
                school: 'Institut Cami de Mar',
                period: '2020 — 2023',
                bullets: []
              },
              {
                degree: 'Higher Vocational Training in Networked IT Systems Administration',
                school: 'Institut Cami de Mar',
                period: '2020 — 2022',
                bullets: []
              },
              {
                degree: 'Higher Vocational Training in Industrial Automation and Robotics',
                school: 'Institut Andreu Nin',
                period: '2018 — 2020',
                bullets: []
              }
            ]
          },
          experience: {
            title: 'Experience',
            subtitle: 'Minimal timeline format. 2–3 bullets per role, impact-oriented.',
            items: [
              {
                role: 'Full Stack Developer',
                company: 'Eunoia',
                period: '2024 — 2025',
                bullets: [
                  'Consolidated my frontend profile with a focus on React and TypeScript.',
                  'Applied version control best practices with Git and GitLab workflows (MRs, code review, and CI/CD) to ensure quality and consistent deployments.',
                  'Managed tasks with ClickUp and, when there was no dedicated backend, implemented and maintained Strapi as a headless CMS to speed up delivery.'
                ]
              },
              {
                role: 'Full Stack Developer',
                company: 'Brain2Store',
                period: '2022 — 2024',
                bullets: [
                  'Collaborated again with Saint-Gobain maintaining and evolving existing applications, ensuring operational continuity and functional improvements.',
                  'Led a team to build factory-environment tools focused on production and workforce management optimization.',
                  'Participated in a corporate engineering initiative by building a management app with Python, web technologies, and SQL/NoSQL databases.'
                ]
              },
              {
                role: 'Full Stack Developer',
                company: 'Saint-Gobain Sekurit',
                period: '2021 — 2022',
                bullets: [
                  'After completing my higher vocational studies, developed industrial software to optimize production processes across different plant areas.',
                  'Designed and implemented quality control tools, OCR verification, and product traceability, achieving measurable operational improvements.',
                  'Strengthened skills in Python, project management, and cross-functional collaboration while contributing to an internally recognized innovation project.'
                ]
              }
            ]
          },
          contact: {
            title: 'Contact',
            subtitle: 'Direct and frictionless: links and an optional form.',
            talk: {
              title: "Let's talk",
              p: "If you want to collaborate or have an opportunity, write to me. I respond quickly."
            },
            form: {
              title: 'Message',
              name: 'Name',
              namePlaceholder: 'Your name',
              email: 'Email',
              emailPlaceholder: 'youremail@domain.com',
              message: 'Message',
              messagePlaceholder: 'Tell me how I can help you',
              send: 'Send'
            }
          },
          footer: {
            built: 'Built with React + TypeScript + Tailwind'
          }
        }
      },
      es: {
        translation: {
          nav: {
            about: 'Sobre mí',
            projects: 'Proyectos',
            skills: 'Skills',
            education: 'Estudios',
            experience: 'Experiencia',
            contact: 'Contacto',
            cv: 'CV'
          },
          hero: {
            kicker: 'Construyo productos web de extremo a extremo',
            title: 'Full Stack Developer',
            sub: 'Especializado en React · Node · APIs · SQL · Python. Enfocado en rendimiento, DX y entregas con calidad (tests + CI/CD).',
            ctaProjects: 'Ver proyectos',
            ctaContact: 'Contactar',
            status: 'Disponible · Freelance/Full-time',
            quickInfo: 'Info rápida',
            location: 'Ubicación: Tarragona (remoto/onsite)'
          },
          about: {
            title: 'Sobre mí',
            p1: 'Desarrollador Full Stack con experiencia en desarrollo web en entornos profesionales. Trabajo con React en frontend y Django y fastAPI en backend, integrando APIs, manejando datos y entregando funcionalidades end-to-end. Enfoque en código mantenible, colaboración con equipo y mejora continua (performance, calidad, procesos).',
            list: [
              'Arquitecturas limpias y escalables (DDD/hexagonal cuando aplica).',
              'APIs robustas con auth, roles, validación y observabilidad.',
              'UX rápida: caching, SSR/SSG, optimización de bundles.',
              'Testing y automatización: unit/integration + pipelines.'
            ]
          },
          projects: {
            title: 'Proyectos',
            items: {
              one: {
                title: 'Show Me Your Collection',
                desc: 'ShowMeYourCollection es una plataforma full-stack para gestionar colecciones MTG con enfoque social y moderación. Su propuesta de valor es centralizar inventario, relaciones entre usuarios y administración en tiempo real en una sola app.'
              },
            }
          },
          skills: {
            title: 'Skills',
            subtitle: 'Agrupa por áreas. Evita listas infinitas: lo que realmente dominas.'
          },
          education: {
            title: 'Estudios',
            items: [
              {
                degree: 'Grado en Ingeniería Informática',
                school: 'Universitat Oberta de Catalunya',
                period: '2024 — 2028',
                bullets: []
              },
              {
                degree: 'Ciclo Formativo de Grado Superior en Desarrollo de Aplicaciones Web',
                school: 'Institut Cami de Mar',
                period: '2020 — 2023',
                bullets: []
              },
              {
                degree: 'Ciclo Formativo de Grado Superior en Administración de Sistemas Informáticos y Redes',
                school: 'Institut Cami de Mar',
                period: '2020 — 2022',
                bullets: []
              },
              {
                degree: 'Ciclo Formativo de Grado Superior en Automatización y Robótica Industrial',
                school: 'Institut Andreu Nin',
                period: '2018 — 2020',
                bullets: []
              }
            ]
          },
          experience: {
            title: 'Experiencia',
            subtitle: 'Formato timeline minimal. 2–3 bullets por rol, orientados a impacto.',
            items: [
              {
                role: 'Desarrollador Full Stack',
                company: 'Eunoia',
                period: '2024 — 2025',
                bullets: [
                  'Durante mi etapa en la empresa consolidé mi perfil como desarrollador frontend, especializado en React y TypeScript.',
                  'Apliqué buenas prácticas de control de versiones con Git y flujos en GitLab (MRs, code review y CI/CD) para asegurar calidad y despliegues consistentes.',
                  'Gestioné tareas con ClickUp y, cuando no había backend dedicado, implementé y mantuve Strapi como CMS headless para acelerar entregas.'
                ]
              },
              {
                role: 'Desarrollador Full Stack',
                company: 'Brain2Store',
                period: '2022 — 2024',
                bullets: [
                  'Colaboré nuevamente con Saint-Gobain manteniendo y evolucionando aplicaciones ya implementadas, asegurando su continuidad operativa y mejoras funcionales.',
                  'Lideré un equipo para desarrollar herramientas en entorno fábrica enfocadas en optimizar la producción y la gestión de personal.',
                  'Participé en un proyecto corporativo de ingeniería creando una app de gestión con Python, stack web y bases de datos SQL/NoSQL.'
                ]
              },
              {
                role: 'Desarrollador Full Stack',
                company: 'Saint-Gobain Sekurit',
                period: '2021 — 2022',
                bullets: [
                  'Tras finalizar mis estudios en un CFGS, desarrollé software industrial para optimizar procesos de producción en distintas áreas de planta.',
                  'Diseñé e implementé herramientas de control de calidad, verificación con OCR y trazabilidad de producto, logrando mejoras operativas medibles.',
                  'Fortalecí mis habilidades en Python, gestión de proyectos y colaboración transversal, participando en un proyecto reconocido por innovación interna.'
                ]
              }
            ]
          },
          contact: {
            title: 'Contacto',
            subtitle: 'Directo y sin fricción: enlaces y un formulario opcional.',
            talk: {
              title: "Hablemos",
              p: "Si quieres colaborar o tienes una oportunidad, escríbeme. Respondo rápido."
            },
            form: {
              title: 'Mensaje',
              name: 'Nombre',
              namePlaceholder: 'Tu nombre',
              email: 'Email',
              emailPlaceholder: 'tuemail@dominio.com',
              message: 'Mensaje',
              messagePlaceholder: 'Cuéntame en qué puedo ayudarte',
              send: 'Enviar'
            }
          },
          footer: {
            built: 'Construido con React + TypeScript + Tailwind'
          }
        }
      }
    }
  });

export default i18n;
