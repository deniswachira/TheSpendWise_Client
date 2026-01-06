import { RouterProvider, createBrowserRouter, Outlet } from 'react-router'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Transactions from './pages/Transactions'
import Budget from './pages/Budget'
import Reports from './pages/Reports'
import Settings from './pages/Settings'

// Auth Pages
import LoginPage from './pages/auth/LoginPage'
import SignupPage from './pages/auth/SignupPage'
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage'
import LandingPage from './pages/LandingPage'

// Context
import { BudgetProvider } from './context/BudgetContext'

// Layout component that includes navbar and footer for dashboard
const DashboardLayout = () => {
  return (
    <BudgetProvider>
      <div className="min-h-screen flex flex-col bg-slate-900">
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </BudgetProvider>
  )
}

function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <LandingPage />
    },
    {
      path: '/auth',
      children: [
        {
          path: 'login',
          element: <LoginPage />
        },
        {
          path: 'signup',
          element: <SignupPage />
        },
        {
          path: 'forgot-password',
          element: <ForgotPasswordPage />
        }
      ]
    },
    {
      path: '/dashboard',
      element: <DashboardLayout />,
      children: [
        {
          path: 'home',
          element: <Home />
        },
        {
          path: 'transactions',
          element: <Transactions />
        },
        {
          path: 'budget',
          element: <Budget />
        },
        {
          path: 'reports',
          element: <Reports />
        },
        {
          path: 'settings',
          element: <Settings />
        }
      ]
    }
  ])

  return <RouterProvider router={router} />
}

export default App
