# 🏗️ TheSpendWise Frontend Architecture

> **Modern React + TypeScript Architecture for Personal Finance Management**

## 📋 Table of Contents

- [🎯 Architecture Overview](#-architecture-overview)
- [🗂️ Project Structure](#️-project-structure)
- [🏛️ Component Architecture](#️-component-architecture)
- [🔄 State Management](#-state-management)
- [🎨 Design System](#-design-system)
- [📱 Responsive Design](#-responsive-design)
- [🔌 API Integration](#-api-integration)
- [🛣️ Routing Strategy](#️-routing-strategy)
- [📊 Data Flow](#-data-flow)
- [🔧 Development Patterns](#-development-patterns)

---

## 🎯 Architecture Overview

### Tech Stack
- **Framework:** React 19.2.0 with TypeScript
- **State Management:** Redux Toolkit + RTK Query
- **Routing:** React Router v7
- **Styling:** TailwindCSS 4.x + DaisyUI
- **Forms:** React Hook Form
- **Icons:** Lucide React
- **Notifications:** Sonner (toasts) + SweetAlert2 (modals)
- **Build Tool:** Vite

### Core Principles
1. **Component-Driven Development** - Reusable, composable UI components
2. **Type Safety First** - Comprehensive TypeScript coverage
3. **Mobile-First Design** - Progressive enhancement for larger screens
4. **Performance Optimized** - Code splitting, lazy loading, memoization
5. **Accessible by Default** - WCAG 2.1 AA compliance
6. **Scalable Architecture** - Easy to extend and maintain

---

## 🗂️ Project Structure

```
src/
├── 📁 components/           # Reusable UI components
│   ├── ui/                  # Base design system components
│   ├── forms/               # Form-specific components
│   ├── charts/              # Data visualization components
│   └── layout/              # Layout components (Navbar, Footer, etc.)
├── 📁 pages/                # Route-level page components
│   ├── auth/                # Login, Signup, ForgotPassword
│   ├── dashboard/           # Main dashboard and overview
│   ├── transactions/        # Expense/Income management
│   ├── budget/              # Budget planning and tracking
│   ├── savings/             # Savings goals management
│   ├── reports/             # Financial insights and analytics
│   └── settings/            # User preferences and profile
├── 📁 hooks/                # Custom React hooks
│   ├── useAuth.ts           # Authentication logic
│   ├── useTransactions.ts   # Transaction operations
│   ├── useBudget.ts         # Budget management
│   └── useLocalStorage.ts   # Local storage utilities
├── 📁 store/                # Redux store configuration
│   ├── slices/              # Redux slices
│   │   ├── authSlice.ts
│   │   ├── transactionSlice.ts
│   │   ├── budgetSlice.ts
│   │   └── uiSlice.ts
│   ├── api/                 # RTK Query API definitions
│   └── index.ts             # Store configuration
├── 📁 services/             # External API services
│   ├── api.ts               # Base API configuration
│   ├── auth.service.ts      # Authentication API calls
│   └── transaction.service.ts
├── 📁 utils/                # Utility functions
│   ├── formatters.ts        # Currency, date formatting
│   ├── validators.ts        # Form validation schemas
│   ├── constants.ts         # App constants
│   └── helpers.ts           # General helper functions
├── 📁 types/                # TypeScript type definitions
│   ├── auth.types.ts
│   ├── transaction.types.ts
│   └── common.types.ts
└── 📁 assets/               # Static assets
    ├── images/
    └── icons/
```

---

## 🏛️ Component Architecture

### Component Hierarchy
```
App
├── AuthProvider
├── ReduxProvider
├── RouterProvider
    └── Layout
        ├── Navbar
        ├── Sidebar (desktop)
        ├── MainContent
        │   └── [Page Components]
        ├── BottomNavigation (mobile)
        └── Footer
```

### Component Types

#### 1. **UI Components** (`components/ui/`)
- **Purpose:** Reusable, unstyled base components
- **Examples:** `Button`, `Input`, `Card`, `Modal`, `Dropdown`
- **Pattern:** Compound component pattern for complex components

```typescript
// Example: Card component
interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'outlined' | 'elevated';
  className?: string;
}

const Card = ({ children, variant = 'default', className, ...props }: CardProps) => {
  // Implementation
};

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;
```

#### 2. **Feature Components** (`pages/*/components/`)
- **Purpose:** Feature-specific, business logic components
- **Examples:** `TransactionForm`, `BudgetTracker`, `SavingsGoalCard`
- **Pattern:** Container/Presenter pattern

#### 3. **Layout Components** (`components/layout/`)
- **Purpose:** Application shell and navigation
- **Examples:** `AppLayout`, `Navbar`, `Sidebar`

---

## 🔄 State Management

### Redux Store Structure
```typescript
interface RootState {
  auth: {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    loading: boolean;
  };
  transactions: {
    items: Transaction[];
    filters: TransactionFilters;
    loading: boolean;
    pagination: PaginationState;
  };
  budget: {
    categories: BudgetCategory[];
    monthlyBudget: MonthlyBudget;
    alerts: BudgetAlert[];
  };
  savings: {
    goals: SavingsGoal[];
    achievements: Achievement[];
  };
  ui: {
    theme: 'light' | 'dark';
    sidebarOpen: boolean;
    notifications: Notification[];
  };
}
```

### State Management Patterns

#### 1. **RTK Query for Server State**
```typescript
// api/transactionApi.ts
export const transactionApi = createApi({
  reducerPath: 'transactionApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/transactions/',
    prepareHeaders: (headers, { getState }) => {
      headers.set('authorization', `Bearer ${getState().auth.token}`);
      return headers;
    },
  }),
  tagTypes: ['Transaction', 'Category'],
  endpoints: (builder) => ({
    getTransactions: builder.query<Transaction[], TransactionFilters>({
      query: (filters) => ({ url: '', params: filters }),
      providesTags: ['Transaction'],
    }),
    addTransaction: builder.mutation<Transaction, CreateTransactionRequest>({
      query: (transaction) => ({
        url: '',
        method: 'POST',
        body: transaction,
      }),
      invalidatesTags: ['Transaction'],
    }),
  }),
});
```

#### 2. **Redux Slices for Client State**
```typescript
// slices/uiSlice.ts
const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload;
    },
  },
});
```

---

## 🎨 Design System

### Color Palette (DaisyUI + Custom)
```typescript
// tailwind.config.js themes
const themes = {
  light: {
    primary: '#10b981', // Emerald-500
    secondary: '#6366f1', // Indigo-500
    accent: '#f59e0b', // Amber-500
    neutral: '#374151', // Gray-700
    'base-100': '#ffffff',
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
  },
  dark: {
    primary: '#059669', // Emerald-600
    secondary: '#4f46e5', // Indigo-600
    accent: '#d97706', // Amber-600
    neutral: '#d1d5db', // Gray-300
    'base-100': '#1f2937',
    // ... other colors
  }
};
```

### Typography Scale
- **Headings:** `text-4xl`, `text-3xl`, `text-2xl`, `text-xl`, `text-lg`
- **Body:** `text-base`, `text-sm`
- **Caption:** `text-xs`

### Spacing System
- **Consistent spacing:** 4px base unit (0.25rem)
- **Component spacing:** `space-y-4`, `gap-6`, `p-6`

---

## 📱 Responsive Design

### Breakpoints
```typescript
// Mobile-first approach
const breakpoints = {
  sm: '640px',  // Small tablets
  md: '768px',  // Tablets
  lg: '1024px', // Laptops
  xl: '1280px', // Desktops
};
```

### Layout Patterns
- **Mobile:** Single column, bottom navigation, slide-over modals
- **Tablet:** Two-column layout, persistent sidebar option
- **Desktop:** Multi-column dashboard, fixed sidebar, hover states

---

## 🔌 API Integration

### Base API Configuration
```typescript
// services/api.ts
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for auth token
apiClient.interceptors.request.use((config) => {
  const token = store.getState().auth.token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      store.dispatch(logout());
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

### Error Handling Strategy
1. **Network Errors:** Show retry mechanism
2. **Validation Errors:** Display field-specific messages
3. **Authentication Errors:** Redirect to login
4. **Server Errors:** Show generic error message

---

## 🛣️ Routing Strategy

### Route Structure
```typescript
const routes = [
  {
    path: '/',
    element: <ProtectedRoute><Layout /></ProtectedRoute>,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'transactions', element: <TransactionsPage /> },
      { path: 'transactions/add', element: <AddTransactionPage /> },
      { path: 'budget', element: <BudgetPage /> },
      { path: 'savings', element: <SavingsPage /> },
      { path: 'reports', element: <ReportsPage /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      { path: 'login', element: <LoginPage /> },
      { path: 'signup', element: <SignupPage /> },
      { path: 'forgot-password', element: <ForgotPasswordPage /> },
    ],
  },
];
```

### Route Guards
```typescript
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, loading } = useSelector(selectAuth);
  
  if (loading) return <LoadingSpinner />;
  if (!isAuthenticated) return <Navigate to="/auth/login" />;
  
  return <>{children}</>;
};
```

---

## 📊 Data Flow

### Transaction Flow Example
```
1. User fills TransactionForm
2. Form validates using react-hook-form + zod
3. Submit triggers RTK Query mutation
4. Optimistic update in UI
5. API call to backend
6. Success: Update confirmed
7. Error: Rollback + show error message
```

### Real-time Updates
- **WebSocket connection** for real-time budget alerts
- **Polling strategy** for dashboard data refresh
- **Optimistic updates** for better UX

---

## 🔧 Development Patterns

### Custom Hooks
```typescript
// hooks/useTransactions.ts
export const useTransactions = (filters?: TransactionFilters) => {
  const { data, loading, error, refetch } = useGetTransactionsQuery(filters);
  const [addTransaction] = useAddTransactionMutation();
  
  const addTransactionOptimistic = async (transaction: CreateTransactionRequest) => {
    try {
      await addTransaction(transaction).unwrap();
      toast.success('Transaction added successfully');
    } catch (error) {
      toast.error('Failed to add transaction');
    }
  };
  
  return {
    transactions: data || [],
    loading,
    error,
    addTransaction: addTransactionOptimistic,
    refetch,
  };
};
```

### Form Patterns
```typescript
// Using react-hook-form + zod
const transactionSchema = z.object({
  amount: z.number().positive('Amount must be positive'),
  description: z.string().min(1, 'Description is required'),
  category: z.string().min(1, 'Category is required'),
  date: z.date(),
  type: z.enum(['income', 'expense']),
});

type TransactionFormData = z.infer<typeof transactionSchema>;
```

### Error Boundaries
```typescript
const ErrorBoundary = ({ children }: { children: React.ReactNode }) => {
  const [hasError, setHasError] = useState(false);
  
  if (hasError) {
    return <ErrorFallback onReset={() => setHasError(false)} />;
  }
  
  return children;
};
```

---

## 🚀 Performance Optimizations

1. **Code Splitting:** Route-based and component-based lazy loading
2. **Memoization:** `React.memo`, `useMemo`, `useCallback` for expensive operations
3. **Bundle Optimization:** Tree shaking, chunk optimization
4. **Image Optimization:** WebP format, lazy loading
5. **Caching:** RTK Query caching, service worker for offline support

---

## 🧪 Testing Strategy

1. **Unit Tests:** Components, hooks, utilities (Vitest + React Testing Library)
2. **Integration Tests:** API endpoints, user flows
3. **E2E Tests:** Critical user journeys (Playwright)
4. **Accessibility Tests:** axe-core integration

---

## 🔐 Security Considerations

1. **Input Validation:** Client and server-side validation
2. **XSS Prevention:** Sanitized inputs, CSP headers
3. **Authentication:** JWT with refresh tokens
4. **Data Encryption:** Sensitive data encryption at rest
5. **HTTPS Only:** All communications encrypted

---

This architecture provides a solid foundation for building a scalable, maintainable personal finance application. The modular approach allows for easy feature additions while maintaining code quality and performance.