# Portafolio Académico Profesional

Portafolio web profesional diseñado para mostrar logros académicos, experiencia, certificados, proyectos y habilidades técnicas. Está construido con **React**, **TypeScript**, **Tailwind CSS** y **Vite**.

🌐 **Sitio en producción:** [jrgil20.github.io/ProfessionalPortfolio](https://jrgil20.github.io/ProfessionalPortfolio/)

## Configuración Inicial

### Requisitos Previos
- [Node.js](https://nodejs.org/) (v18 o superior)
- [pnpm](https://pnpm.io/)
- [Git](https://git-scm.com/)

### Instalación
1. Clona este repositorio:
```bash
git clone https://github.com/Jrgil20/ProfessionalPortfolio.git
cd ProfessionalPortfolio
```

2. Instala las dependencias:
```bash
pnpm install
```

3. Inicia el servidor de desarrollo:
```bash
pnpm run dev
```

4. Abre `http://localhost:5173` en tu navegador para ver la aplicación.

### Scripts disponibles

| Comando | Descripción |
| :--- | :--- |
| `pnpm run dev` | Inicia el servidor de desarrollo con Vite |
| `pnpm run build` | Genera el paquete de producción en `dist/` |
| `pnpm run preview` | Previsualiza la compilación de producción |
| `pnpm run lint` | Ejecuta ESLint sobre el proyecto |
| `pnpm run sync` | Ejecuta `node src/services/sync.js` |
| `pnpm run deploy` | Publica `dist/` en GitHub Pages (`gh-pages`) |

## Estructura de Datos

La información del portafolio se gestiona en archivos TypeScript tipados (definidos en `src/types/portfolio.ts`) dentro de `src/data/`:

- `src/data/portfolioData.ts` — Fuente principal del portafolio:
  - `profileData`: datos personales, titulares y enlaces.
  - `impactMetrics`: métricas destacadas.
  - `skillCategories`: habilidades técnicas agrupadas por categoría.
  - `projectsData`: catálogo de proyectos.
  - `experienceTimeline`: experiencia profesional y académica.
  - `educationList`: formación académica.
  - `certificationsList`: certificaciones obtenidas.
  - `languagesList`: idiomas.
- `src/data/profileData.ts` — Tipo `Profile` y datos base del perfil.

Para actualizar educación, certificados, proyectos o habilidades, edita las exportaciones correspondientes en `src/data/portfolioData.ts`.

## Contribución

Si deseas contribuir a este proyecto:

1. Haz un fork del repositorio
2. Crea una rama para tu función (`git checkout -b feature/amazing-feature`)
3. Realiza tus cambios
4. Haz commit de tus cambios (`git commit -m 'Add some amazing feature'`)
5. Haz push a la rama (`git push origin feature/amazing-feature`)
6. Abre un Pull Request

## Más Información

Consulta la documentación adicional en `docs/`:

- [Arquitectura](docs/ARCHITECTURE.md)
- [Despliegue](docs/DEPLOYMENT.md)
- [Personalización](docs/personalizacion.md)
- [Gestión Académica](docs/gestion-academica.md)
- [Certificados](docs/certificados.md)
- [Proyectos](docs/proyectos.md)
- [Enlaces](docs/enlaces.md)
- [Preguntas Frecuentes (FAQ)](docs/faq.md)

## Licencia

Este proyecto está bajo la [Licencia MIT](LICENSE).

