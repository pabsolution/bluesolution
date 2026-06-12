# Bluefire Solution - Professional Home Services Website

A modern, full-stack website for Bluefire Solution, a professional home services company offering boiler installation, central heating, plumbing, gas, and electrical services.

## Features

### Frontend
- **Responsive Design**: Mobile-first approach with full responsiveness across all devices
- **Professional Navigation**: Sticky header with logo, service dropdown, emergency hotline, and CTA button
- **Hero Section**: Eye-catching hero with headline, subheadline, and call-to-action buttons
- **Services Showcase**: Five service cards with icons, descriptions, and "Read More" links
- **About Us Page**: Company story, trust badges, certifications, and team highlights
- **Contact Page**: Fully functional contact form with validation and success feedback
- **Testimonials**: Client reviews with star ratings and featured testimonials
- **Legal Pages**: Privacy Policy and Terms & Conditions
- **Professional Footer**: Navigation links, social media icons, and company information

### Backend
- **tRPC API**: Type-safe API procedures for all backend operations
- **Database**: MySQL database with tables for services, testimonials, and contact submissions
- **Contact Form**: Secure form submission with validation
- **Authentication**: OAuth integration ready for user management
- **Email Ready**: Infrastructure for sending notifications and emails

### Design
- **Elegant Color Palette**: Professional blue tones with excellent contrast
- **Refined Typography**: Playfair Display for headings, Inter for body text
- **Premium Polish**: Gradients, shadows, and smooth transitions
- **Accessibility**: WCAG compliant with proper color contrast and keyboard navigation

## Tech Stack

- **Frontend**: React 19, Tailwind CSS 4, TypeScript
- **Backend**: Express 4, tRPC 11, Node.js
- **Database**: MySQL, Drizzle ORM
- **Build Tools**: Vite, esbuild
- **Testing**: Vitest
- **Authentication**: Manus OAuth

## Project Structure

```
bluefire-solution/
├── client/                    # React frontend
│   ├── src/
│   │   ├── pages/            # Page components (Home, About, Contact, etc.)
│   │   ├── components/       # Reusable UI components
│   │   ├── lib/              # Utilities and helpers
│   │   ├── App.tsx           # Main app component with routing
│   │   └── index.css         # Global styles
│   └── index.html            # HTML template
├── server/                    # Express backend
│   ├── routers.ts            # tRPC procedure definitions
│   ├── db.ts                 # Database query helpers
│   ├── storage.ts            # S3 storage helpers
│   ├── _core/                # Core server infrastructure
│   └── *.test.ts             # Test files
├── drizzle/                   # Database schema and migrations
│   ├── schema.ts             # Table definitions
│   └── *.sql                 # Migration files
├── shared/                    # Shared types and constants
├── package.json              # Dependencies
├── vite.config.ts            # Vite configuration
├── tsconfig.json             # TypeScript configuration
├── vitest.config.ts          # Vitest configuration
├── seed-db.mjs               # Database seeding script
└── DEPLOYMENT.md             # Deployment guide
```

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm (or npm/yarn)
- MySQL database

### Installation

1. **Extract the ZIP file**
   ```bash
   unzip bluefire-solution.zip
   cd bluefire-solution
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory with required variables (see DEPLOYMENT.md)

4. **Set up the database**
   ```bash
   pnpm drizzle-kit generate
   pnpm drizzle-kit migrate
   ```

5. **Seed initial data**
   ```bash
   node seed-db.mjs
   ```

6. **Start the development server**
   ```bash
   pnpm dev
   ```

The website will be available at `http://localhost:3000`

## Development

### Available Commands

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run tests
pnpm test

# Type check
pnpm check

# Format code
pnpm format

# Generate database migrations
pnpm drizzle-kit generate

# Run database migrations
pnpm drizzle-kit migrate
```

### Adding New Pages

1. Create a new component in `client/src/pages/`
2. Add the route in `client/src/App.tsx`
3. Update navigation if needed in `client/src/components/Navigation.tsx`

### Adding New API Procedures

1. Define the procedure in `server/routers.ts`
2. Add database helper if needed in `server/db.ts`
3. Call the procedure from the frontend using `trpc.*.useQuery()` or `trpc.*.useMutation()`

### Database Schema Changes

1. Update `drizzle/schema.ts`
2. Run `pnpm drizzle-kit generate` to create migration
3. Review the generated SQL file
4. Run `pnpm drizzle-kit migrate` to apply changes

## Testing

The project includes comprehensive tests for all backend features:

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test --watch
```

Tests are located in `server/*.test.ts` files and cover:
- Contact form submission
- Service listing
- Testimonial retrieval
- Input validation
- Error handling

## Customization

### Branding
- Update logo in `client/src/components/Navigation.tsx` and `client/src/components/Footer.tsx`
- Modify colors in `client/src/index.css`
- Update company name and contact info throughout the site

### Content
- Update service descriptions in the database or `seed-db.mjs`
- Modify testimonials in the database
- Update company information on the About page

### Styling
- Tailwind CSS classes are used throughout
- Global styles in `client/src/index.css`
- Component-specific styles use Tailwind utilities

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions for:
- Render
- Vercel
- Railway

## Performance

- Optimized images and assets
- Code splitting with Vite
- Database query optimization
- Responsive design for all devices
- Fast page load times

## Security

- Input validation on all forms
- SQL injection prevention with Drizzle ORM
- CSRF protection ready
- Secure headers configured
- Environment variables for sensitive data

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Maintenance

### Regular Tasks
- Monitor error logs
- Update dependencies monthly
- Backup database regularly
- Review and optimize performance
- Update content and testimonials

### Monitoring
- Set up error tracking (Sentry, LogRocket)
- Monitor page load times
- Track user interactions
- Monitor database performance

## Support and Documentation

- **Deployment**: See [DEPLOYMENT.md](./DEPLOYMENT.md)
- **API Documentation**: See inline comments in `server/routers.ts`
- **Database Schema**: See `drizzle/schema.ts`
- **Component Documentation**: See JSDoc comments in component files

## License

This project is proprietary and confidential.

## Contact

For questions or support regarding this website, contact Bluefire Solution:
- Phone: 020 8434 3644
- Email: info@bluefiresolution.com
- Location: West London, UK
