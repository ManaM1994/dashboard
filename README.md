# User Management Dashboard

A modern, responsive user management dashboard built with React, TypeScript, and Material-UI. This project demonstrates comprehensive user data visualization, transaction tracking, and platform analytics - showcasing enterprise-level frontend development skills.

> **Note**: This is a portfolio piece extracted from a larger enterprise project, demonstrating key dashboard functionality and modern React development practices.

## 🌟 Features

### User Management

- **Platform Users Overview**: Comprehensive table with search, pagination, and sorting
- **User Details**: Detailed user profiles with account information
- **Real-time Data**: Mock real-time user statistics and balance tracking

### Analytics & Reporting

- **Transaction History**: Detailed deposit, withdrawal, and trading activity
- **Statistical Cards**: Key metrics with visual indicators
- **Activity Tracking**: Recent user activities with status monitoring
- **Balance Management**: Real-time balance updates and currency formatting

### User Experience

- **Modern UI**: Clean, professional interface with consistent theming
- **Navigation**: Intuitive routing with breadcrumbs and navigation flows
- **Data Visualization**: Statistics cards with color-coded status indicators

## 🛠 Tech Stack

### Frontend Framework

- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Full type safety and enhanced developer experience
- **Vite** - Fast build tool and development server

### UI & Styling

- **Material-UI v7** - Modern Material Design components
- **Tailwind CSS** - Utility-first CSS framework for custom styling
- **Responsive Design** - Mobile-first approach with grid layouts

### Routing & Navigation

- **React Router DOM** - Client-side routing and navigation
- **Dynamic Routes** - Parameterized routes for user details

### Development Tools

- **ESLint** - Code linting with TypeScript support
- **PostCSS** - CSS processing and optimization
- **Hot Module Replacement** - Fast development with instant updates

## 📁 Project Structure

```
src/
├── components/
│   ├── UserSummary/
│   │   ├── UserInfoCard.tsx      # User profile information
│   │   ├── StatisticsCards.tsx   # Analytics dashboard cards
│   │   └── RecentActivityTable.tsx # Transaction history
│   ├── PlatformUsers/
│   │   └── PlatformUsersTable.tsx # Main users table
│   └── platformUser/
│       └── platormUserTable.tsx   # Alternative user table
├── pages/
│   ├── PlatformUsers.tsx          # Users listing page
│   └── UserSummary.tsx            # User detail page
├── types/
│   └── user.ts                    # TypeScript interfaces
└── App.tsx                        # Main application component
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd dashboard
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

### Available Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
```

## 🎯 Key Components

### UserInfoCard

Displays comprehensive user information including:

- Personal details (name, email, phone)
- Account balance with currency formatting
- Account creation and update timestamps
- User avatar with initials

### StatisticsCards

Analytics dashboard featuring:

- Deposit/withdrawal summaries
- Trading volume and order statistics
- Account age and net deposits
- Color-coded status indicators

### PlatformUsersTable

Advanced data table with:

- Search functionality across multiple fields
- Pagination with customizable page sizes
- Sortable columns and filtering
- Click-to-view user details

### RecentActivityTable

Transaction history display:

- Recent deposits, withdrawals, and orders
- Status-based color coding
- Date formatting and currency display
- Transaction type differentiation

## 💡 Technical Highlights

### Type Safety

- Comprehensive TypeScript interfaces for all data structures
- Strict type checking enabled
- Interface definitions for User, Transaction, Order, and Statistics

### Modern React Patterns

- Functional components with hooks
- Custom state management
- Optimized re-rendering with proper dependencies
- Error boundaries and loading states

### Material-UI v7 Integration

- Updated Grid system with new size prop syntax
- Custom theme configuration
- Responsive breakpoints
- Component style overrides

### Data Management

- Mock data structure mimicking real API responses
- Proper data transformation and formatting
- Currency and date formatting utilities
- Status-based conditional rendering

## 🔧 Configuration

### Material-UI Theme

Custom theme configuration includes:

- Primary/secondary color palette
- Typography hierarchy
- Component style overrides
- Responsive breakpoints

### ESLint Configuration

- TypeScript-aware linting rules
- React hooks validation
- Import/export checking
- Code formatting standards

### Vite Configuration

- React plugin for fast refresh
- TypeScript support
- Development server optimization
- Build optimization for production

## 📊 Data Structure

The application works with structured user data including:

```typescript
interface User {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  phoneNumber: string;
  balance: number;
  createdAt: string;
  updatedAt: string;
}
```

## 🎨 Design Patterns

### Component Architecture

- Separation of concerns with dedicated components
- Reusable UI components with props interface
- Container/Presentational component pattern
- Custom hooks for data fetching simulation

### State Management

- Local state with useState hooks
- Effect hooks for data fetching
- Proper cleanup and memory management
- Loading and error state handling

## 🚀 Deployment Ready

This project is configured for easy deployment to:

- **Vercel** - Zero-config deployment
- **Netlify** - Static site hosting
- **GitHub Pages** - Direct from repository
- **Traditional hosting** - Standard build output

## 📈 Performance Features

- **Code Splitting** - Optimized bundle loading
- **Tree Shaking** - Unused code elimination
- **Lazy Loading** - On-demand component loading
- **Optimized Dependencies** - Minimal bundle size

## 🤝 Contributing

This is a portfolio project demonstrating professional development practices. The codebase follows:

- TypeScript strict mode
- ESLint recommended rules
- Consistent formatting with Prettier
- Component documentation standards

## 📝 License

This project is part of a professional portfolio and represents work experience in enterprise application development.

---

**Portfolio Project** | Built with ❤️ using React, TypeScript & Material-UI
