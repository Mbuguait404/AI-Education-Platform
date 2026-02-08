import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Pages
import HomePage from './pages/HomePage';
import CoursesPage from './pages/CoursesPage';
import CourseDetailPage from './pages/CourseDetailPage';
import CertificationPage from './pages/CertificationPage';
import CareersPage from './pages/CareersPage';
import TestimonialsPage from './pages/TestimonialsPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import OnboardingPage from './pages/OnboardingPage';

// Dashboard Pages
import DashboardHome from './pages/dashboard/DashboardHome';
import DashboardCourses from './pages/dashboard/DashboardCourses';
import LessonPlayer from './pages/dashboard/LessonPlayer';
import DashboardProjects from './pages/dashboard/DashboardProjects';
import DashboardCertificates from './pages/dashboard/DashboardCertificates';
// import DashboardSettings from './pages/dashboard/DashboardSettings';

// Components
import Navigation from './components/Navigation';
import DashboardLayout from './components/DashboardLayout';
import Footer from './components/Footer';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    // Refresh ScrollTrigger on route change
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="relative min-h-screen bg-offwhite">
        {/* Grain overlay */}
        <div className="grain-overlay" />

        <Routes>
          {/* Public Routes with Navigation */}
          <Route path="/" element={<><Navigation /><HomePage /><Footer /></>} />
          <Route path="/courses" element={<><Navigation /><CoursesPage /><Footer /></>} />
          <Route path="/courses/:courseId" element={<><Navigation /><CourseDetailPage /><Footer /></>} />
          <Route path="/certification" element={<><Navigation /><CertificationPage /><Footer /></>} />
          <Route path="/careers" element={<><Navigation /><CareersPage /><Footer /></>} />
          <Route path="/testimonials" element={<><Navigation /><TestimonialsPage /><Footer /></>} />

          {/* Auth Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />

          {/* Dashboard Routes */}
          <Route path="/dashboard" element={<DashboardLayout><DashboardHome /></DashboardLayout>} />
          <Route path="/dashboard/courses" element={<DashboardLayout><DashboardCourses /></DashboardLayout>} />
          <Route path="/dashboard/lesson/:lessonId" element={<DashboardLayout><LessonPlayer /></DashboardLayout>} />
          <Route path="/dashboard/projects" element={<DashboardLayout><DashboardProjects /></DashboardLayout>} />
          <Route path="/dashboard/certificates" element={<DashboardLayout><DashboardCertificates /></DashboardLayout>} />

        </Routes>
      </div>
    </Router>
  );
}

export default App;
