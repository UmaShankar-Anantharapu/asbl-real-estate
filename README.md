# ASBL Projects Explorer

A demonstration project explorer application for ASBL, built as part of the hiring process. This application showcases landmark apartment projects developed by ASBL across Hyderabad.

## Problem Statement

Create a web application that lists ASBL's apartment projects and shows basic information about each project. The application should demonstrate product thinking, UX design, and clean engineering practices.

## Solution Overview

This application provides a comprehensive explorer for ASBL's apartment projects with the following features:

1. **Landing/Home Page** - Focused entry experience with quick links to key locations
2. **Projects Explorer** - Filterable and searchable list of all projects with sorting options
3. **Project Details** - In-depth information about each project including specifications, highlights, and connectivity
4. **About ASBL & App** - Information about the company and this application
5. **Contact/Feedback** - Form for user inquiries and recruiter feedback
6. **Design System** - Showcase of reusable components and design patterns

## Tech Stack

- **Frontend Framework**: Angular 19 with standalone components
- **Language**: TypeScript
- **Styling**: SCSS with responsive design principles
- **Architecture**: Component-based with clear separation of concerns
- **Routing**: Angular Router with lazy-loaded routes

## Architecture

The application follows a modular architecture with:

- **Pages**: Route-specific components for each section
- **Components**: Reusable UI elements (ProjectCard, FilterBar, Header, Footer)
- **Services**: Data management layer (ProjectService)
- **Models**: Type definitions (Project model)

## Key Features

### Responsive Design
- Mobile-first approach with adaptive layouts
- Grid-to-list transformation on smaller viewports
- Typography scaling for different screen sizes

### User Experience
- Intuitive filtering and sorting capabilities
- Quick search functionality
- Clear navigation with breadcrumbs
- Consistent design language throughout

### Product Thinking
- Error and empty states for robust user experience
- Related projects suggestions
- "Why this app" explanation for context

## How to Run Locally

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   ng serve
   ```
4. Open your browser to `http://localhost:4200`

## Building for Production

To create a production build:
```bash
ng build
```

The build artifacts will be stored in the `dist/` directory.

## Data Sources

Project information is sourced from publicly available information about ASBL's developments in:
- Gachibowli
- Kukatpally
- Financial District
- Kokapet
- Pocharam

All data is synthesized for demonstration purposes and not copied directly from any source.

## Future Improvements

Potential enhancements for a production version:
- User authentication for saving favorites
- Real construction progress feeds
- Interactive map integration
- Advanced project comparison tools
- Notification system for updates
- CRM integration for lead management

## Contact

For recruiters reviewing this application:
- GitHub: [https://github.com/yourusername/asbl-projects](https://github.com/yourusername/asbl-projects)
- Resume and portfolio available upon request