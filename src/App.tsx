import React, { useCallback, useEffect, useState } from 'react';
import { ApplyJobModal } from './components/ApplyJobModal';
import { AuthModal, AuthModalTab } from './components/AuthModals';
import { PortalFooter } from './components/PortalFooter';
import { PortalNavbar } from './components/PortalNavbar';
import { ActivePage, JobListing, PortalProvider } from './context/PortalContext';
import { PortalAboutPage } from './pages/PortalAboutPage';
import { PortalAdminPage } from './pages/PortalAdminPage';
import { PortalContactPage } from './pages/PortalContactPage';
import { PortalDepartmentsPage } from './pages/PortalDepartmentsPage';
import { PortalHomePage } from './pages/PortalHomePage';
import { PortalJobsPage } from './pages/PortalJobsPage';

interface AuthModalState {
  isOpen: boolean;
  initialTab: AuthModalTab;
  adminOnly: boolean;
}

function PortalShell() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);
  const [selectedDepartment, setSelectedDepartment] = useState<string>('ALL');
  const [jobSearchQuery, setJobSearchQuery] = useState<string>('');
  const [applyingJob, setApplyingJob] = useState<JobListing | null>(null);
  const [authModal, setAuthModal] = useState<AuthModalState>({
    isOpen: false,
    initialTab: 'login',
    adminOnly: false,
  });

  const navigateTo = useCallback(
    (page: ActivePage) => {
      if (page === 'admin' && !isAdminAuthenticated) {
        setAuthModal({ isOpen: true, initialTab: 'admin', adminOnly: true });
        return;
      }
      setActivePage(page);
      window.scrollTo(0, 0);
    },
    [isAdminAuthenticated]
  );

  // Guard against rendering admin if session becomes locked
  useEffect(() => {
    if (activePage === 'admin' && !isAdminAuthenticated) {
      setActivePage('home');
      window.scrollTo(0, 0);
    }
  }, [activePage, isAdminAuthenticated]);

  const handleSearchJobsFromHome = useCallback((query: string) => {
    setSelectedDepartment('ALL');
    setJobSearchQuery(query);
    setActivePage('jobs');
    window.scrollTo(0, 0);
  }, []);

  const handleSelectDepartment = useCallback((departmentName: string) => {
    setSelectedDepartment(departmentName);
    setJobSearchQuery('');
    setActivePage('jobs');
    window.scrollTo(0, 0);
  }, []);

  const handleOpenAuthModal = useCallback((tab: AuthModalTab) => {
    setAuthModal({ isOpen: true, initialTab: tab, adminOnly: false });
  }, []);

  const handleOpenFooterAdminLogin = useCallback(() => {
    setAuthModal({ isOpen: true, initialTab: 'admin', adminOnly: true });
  }, []);

  const handleCloseAuthModal = useCallback(() => {
    setAuthModal((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const handleAdminLoginSuccess = useCallback(() => {
    setIsAdminAuthenticated(true);
    setAuthModal((prev) => ({ ...prev, isOpen: false }));
    setActivePage('admin');
    window.scrollTo(0, 0);
  }, []);

  const handleAdminLogout = useCallback(() => {
    setIsAdminAuthenticated(false);
    setActivePage('home');
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-cream text-walnut selection:bg-amber-soft selection:text-walnut">
      <PortalNavbar
        activePage={activePage}
        isAdminAuthenticated={isAdminAuthenticated}
        onNavigate={navigateTo}
        onOpenAuthModal={handleOpenAuthModal}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <PortalHomePage
            onNavigate={navigateTo}
            onSearchJobs={handleSearchJobsFromHome}
            onSelectDepartment={handleSelectDepartment}
            onApplyJob={setApplyingJob}
          />
        )}

        {activePage === 'about' && <PortalAboutPage onNavigate={navigateTo} />}

        {activePage === 'departments' && (
          <PortalDepartmentsPage onSelectDepartment={handleSelectDepartment} />
        )}

        {activePage === 'jobs' && (
          <PortalJobsPage
            selectedDepartment={selectedDepartment}
            searchQuery={jobSearchQuery}
            onDepartmentChange={setSelectedDepartment}
            onSearchChange={setJobSearchQuery}
            onApplyJob={setApplyingJob}
          />
        )}

        {activePage === 'contact' && <PortalContactPage />}

        {activePage === 'admin' && isAdminAuthenticated && (
          <PortalAdminPage
            onBackToSite={() => navigateTo('home')}
            onLogout={handleAdminLogout}
          />
        )}
      </main>

      <PortalFooter
        onNavigate={navigateTo}
        onOpenAdminLogin={handleOpenFooterAdminLogin}
        isAdminAuthenticated={isAdminAuthenticated}
      />

      <AuthModal
        isOpen={authModal.isOpen}
        initialTab={authModal.initialTab}
        adminOnly={authModal.adminOnly}
        onClose={handleCloseAuthModal}
        onAdminLoginSuccess={handleAdminLoginSuccess}
      />

      <ApplyJobModal job={applyingJob} onClose={() => setApplyingJob(null)} />
    </div>
  );
}

export function App() {
  return (
    <PortalProvider>
      <PortalShell />
    </PortalProvider>
  );
}

export default App;
