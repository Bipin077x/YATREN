import { PageTransition } from './components/ui/PageTransition'
import { DesktopNavbar } from './components/navbar'
import type { NavItemId } from './components/navbar'
import { HeroSection } from './components/hero'
import { TrendingDestinations } from './components/trending'
import { ExperienceJharkhand } from './components/experience'
import { GisMapPreview } from './components/gis'
import { MarketplaceHighlight } from './components/marketplace'
import { MyTripsHighlight } from './components/my-trips'
import { SiteFooter } from './components/footer'
import { TravelerHomePage } from './components/traveler-home'
import { Suspense, lazy, useState, useEffect } from 'react'
import { supabase } from './lib/supabase'
import type { Session } from '@supabase/supabase-js'

const AiPlannerPage = lazy(() => import('./components/planner').then(m => ({ default: m.AiPlannerPage })))
const EcoTourismPage = lazy(() => import('./components/eco-tourism').then(m => ({ default: m.EcoTourismPage })))
const EcoStayDetailsPage = lazy(() => import('./components/eco-tourism').then(m => ({ default: m.EcoStayDetailsPage })))
const EcoStaysPage = lazy(() => import('./components/eco-stays').then(m => ({ default: m.EcoStaysPage })))
const StayDetailsPage = lazy(() => import('./components/eco-stays').then(m => ({ default: m.StayDetailsPage })))
const CultureHeritagePage = lazy(() => import('./components/culture').then(m => ({ default: m.CultureHeritagePage })))
const HeritageDetailsPage = lazy(() => import('./components/culture').then(m => ({ default: m.HeritageDetailsPage })))
const LocalExperiencesPage = lazy(() => import('./components/local-experiences').then(m => ({ default: m.LocalExperiencesPage })))
const MarketplacePage = lazy(() => import('./components/marketplace').then(m => ({ default: m.MarketplacePage })))
const MyTripsPage = lazy(() => import('./components/my-trips').then(m => ({ default: m.MyTripsPage })))
const DestinationDetailsPage = lazy(() => import('./components/destination').then(m => ({ default: m.DestinationDetailsPage })))
const ExperienceDetailsPage = lazy(() => import('./components/local-experiences').then(m => ({ default: m.ExperienceDetailsPage })))
const ProductDetailsPage = lazy(() => import('./components/marketplace').then(m => ({ default: m.ProductDetailsPage })))
const CheckoutPage = lazy(() => import('./components/marketplace').then(m => ({ default: m.CheckoutPage })))
const ProfilePage = lazy(() => import('./components/profile').then(m => ({ default: m.ProfilePage })))
const SavedPage = lazy(() => import('./components/saved').then(m => ({ default: m.SavedPage })))
const NotificationsPage = lazy(() => import('./components/notifications').then(m => ({ default: m.NotificationsPage })))
const SOSPage = lazy(() => import('./components/sos').then(m => ({ default: m.SOSPage })))
const AdminDashboard = lazy(() => import('./components/admin').then(m => ({ default: m.AdminDashboard })))
const AdminDestinationsPage = lazy(() => import('./components/admin').then(m => ({ default: m.AdminDestinationsPage })))
const AdminExperiencesPage = lazy(() => import('./components/admin').then(m => ({ default: m.AdminExperiencesPage })))
const AdminMarketplacePage = lazy(() => import('./components/admin').then(m => ({ default: m.AdminMarketplacePage })))
const AdminCulturePage = lazy(() => import('./components/admin').then(m => ({ default: m.AdminCulturePage })))
const AdminEcoPage = lazy(() => import('./components/admin').then(m => ({ default: m.AdminEcoPage })))
const AdminUsersPage = lazy(() => import('./components/admin').then(m => ({ default: m.AdminUsersPage })))
const AdminAnalyticsPage = lazy(() => import('./components/admin').then(m => ({ default: m.AdminAnalyticsPage })))
const AdminNotificationsPage = lazy(() => import('./components/admin').then(m => ({ default: m.AdminNotificationsPage })))
const AdminAiPage = lazy(() => import('./components/admin').then(m => ({ default: m.AdminAiPage })))
const AdminBookingsPage = lazy(() => import('./components/admin').then(m => ({ default: m.AdminBookingsPage })))
const AdminEcoStaysPage = lazy(() => import('./components/admin').then(m => ({ default: m.AdminEcoStaysPage })))
const AdminReviewsPage = lazy(() => import('./components/admin').then(m => ({ default: m.AdminReviewsPage })))
const AdminSOSPage = lazy(() => import('./components/admin').then(m => ({ default: m.AdminSOSPage })))
const AdminSettingsPage = lazy(() => import('./components/admin').then(m => ({ default: m.AdminSettingsPage })))
const AdminVerificationWorkspace = lazy(() => import('./components/admin-verification').then(m => ({ default: m.AdminVerificationWorkspace })))
const AdminSafetyWorkspace = lazy(() => import('./components/admin-safety').then(m => ({ default: m.AdminSafetyWorkspace })))
const AdminPrivacyWorkspace = lazy(() => import('./components/admin-privacy').then(m => ({ default: m.AdminPrivacyWorkspace })))
const AdminLocalizationWorkspace = lazy(() => import('./components/admin-localization').then(m => ({ default: m.AdminLocalizationWorkspace })))
const AdminAccessibilityWorkspace = lazy(() => import('./components/admin-accessibility').then(m => ({ default: m.AdminAccessibilityWorkspace })))
const AdminAiWorkspace = lazy(() => import('./components/admin-ai').then(m => ({ default: m.AdminAiWorkspace })))
const AdminSeoWorkspace = lazy(() => import('./components/admin-seo').then(m => ({ default: m.AdminSeoWorkspace })))
const AdminFinancialReportsWorkspace = lazy(() => import('./components/admin-financial-reports').then(m => ({ default: m.AdminFinancialReportsWorkspace })))
const AdminContentWorkspace = lazy(() => import('./components/admin-content').then(m => ({ default: m.AdminContentWorkspace })))
const AdminNotificationsWorkspace = lazy(() => import('./components/admin-notifications').then(m => ({ default: m.AdminNotificationsWorkspace })))
const AdminAnalyticsWorkspace = lazy(() => import('./components/admin-analytics').then(m => ({ default: m.AdminAnalyticsWorkspace })))
const AdminSupportWorkspace = lazy(() => import('./components/admin-support').then(m => ({ default: m.AdminSupportWorkspace })))
const AdminDisputesWorkspace = lazy(() => import('./components/admin-disputes').then(m => ({ default: m.AdminDisputesWorkspace })))
const AdminSystemWorkspace = lazy(() => import('./components/admin-system').then(m => ({ default: m.AdminSystemWorkspace })))
const AdminSettingsWorkspace = lazy(() => import('./components/admin-settings').then(m => ({ default: m.AdminSettingsWorkspace })))
const AdminAuditWorkspace = lazy(() => import('./components/admin-audit').then(m => ({ default: m.AdminAuditWorkspace })))
const AdminDocumentsWorkspace = lazy(() => import('./components/admin-documents').then(m => ({ default: m.AdminDocumentsWorkspace })))
const LoginPage = lazy(() => import('./components/auth').then(m => ({ default: m.LoginPage })))
const HostOnboardingPage = lazy(() => import('./components/host-onboarding').then(m => ({ default: m.HostOnboardingPage })))
const PropertyApplicationPage = lazy(() => import('./components/host-onboarding').then(m => ({ default: m.PropertyApplicationPage })))
const ArtisanApplicationPage = lazy(() => import('./components/host-onboarding').then(m => ({ default: m.ArtisanApplicationPage })))
const HostDashboardPage = lazy(() => import('./components/host-dashboard').then(m => ({ default: m.HostDashboardPage })))
const ArtisanDashboardPage = lazy(() => import('./components/artisan-dashboard').then(m => ({ default: m.ArtisanDashboardPage })))
const ExplorePage = lazy(() => import('./components/explore').then(m => ({ default: m.ExplorePage })))
const InteractiveMapPage = lazy(() => import('./components/gis').then(m => ({ default: m.InteractiveMapPage })))
const ContentPage = lazy(() => import('./components/common').then(m => ({ default: m.ContentPage })))
const ComingSoonPage = lazy(() => import('./components/common').then(m => ({ default: m.ComingSoonPage })))
const CommunityPartnersPage = lazy(() => import('./components/partners').then(m => ({ default: m.CommunityPartnersPage })))
const TravelGuidesPage = lazy(() => import('./components/guides').then(m => ({ default: m.TravelGuidesPage })))
const SafetyInformationPage = lazy(() => import('./components/safety').then(m => ({ default: m.SafetyInformationPage })))

function App() {
  const [activeItem, setActiveItem] = useState<NavItemId>('home')
  const [page, setPage] = useState<'home' | 'dashboard' | 'explore' | 'map' | 'wildlife' | 'waterfalls' | 'guides' | 'routes' | 'partners' | 'help' | 'safety' | 'privacy' | 'terms' | 'ai-planner' | 'eco-tourism' | 'culture' | 'local-experiences' | 'eco-stays' | 'stay-details' | 'marketplace' | 'my-trips' | 'saved' | 'destination' | 'experience-details' | 'product-details' | 'checkout' | 'profile' | 'notifications' | 'sos' | 'auth' | 'admin' | 'admin-verification' | 'admin-safety' | 'admin-finance' | 'admin-content' | 'admin-destinations' | 'admin-experiences' | 'admin-marketplace' | 'admin-culture' | 'admin-eco' | 'admin-eco-stays' | 'admin-users' | 'admin-reviews' | 'admin-analytics' | 'admin-sos' | 'eco-stay-details' | 'heritage-details' | 'admin-notifications' | 'admin-ai' | 'admin-bookings' | 'admin-support' | 'admin-disputes' | 'admin-system' | 'admin-settings' | 'admin-seo' | 'admin-a11y' | 'admin-localization' | 'admin-privacy' | 'admin-audit' | 'admin-documents' | 'host-onboarding' | 'property-application' | 'experience-application' | 'artisan-application' | 'host-dashboard' | 'artisan-dashboard' | 'none'>('home')
  const [navParams, setNavParams] = useState<Record<string, string>>({})
  const [session, setSession] = useState<Session | null>(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleNavigate = (href: string) => {
    // Parse URL-like paths (e.g. /destination?id=123)
    const urlObj = new URL(href, 'http://localhost');
    const path = urlObj.pathname.replace(/^\//, '') || 'home';
    const params: Record<string, string> = {};
    urlObj.searchParams.forEach((value, key) => {
      params[key] = value;
    });

    setNavParams(params);
    const match = path;

    const idMap: Record<string, NavItemId> = {
      home: 'home',
      explore: 'explore',
      'ai-planner': 'ai-planner',
      'eco-tourism': 'eco-tourism',
      'culture-heritage': 'culture',
      'local-experiences': 'local-experiences',
      'eco-stays': 'eco-stays',
      'stay-details': 'eco-stays',
      marketplace: 'marketplace',
      'my-trips': 'my-trips',
      saved: 'saved',
    }

    // Protected routes guard
    const isProtected = ['profile', 'my-trips', 'saved', 'notifications', 'checkout', 'property-application', 'experience-application'].includes(match);
    const isAdminRoute = match.startsWith('admin');
    const isHostRoute = ['host-dashboard', 'host-onboarding'].includes(match);
    const isArtisanRoute = match === 'artisan-dashboard';
    
    if ((isProtected || isAdminRoute || isHostRoute || isArtisanRoute) && !session) {
      setPage('auth');
      window.scrollTo({ top: 0 });
      return;
    }

    const userRoles: string[] = session?.user?.user_metadata?.roles || [];

    if (isAdminRoute && session) {
      if (!userRoles.includes('ADMIN')) {
        alert("Access Denied: Admin privileges required.");
        setPage('home');
        window.scrollTo({ top: 0 });
        return;
      }
    }

    if (isHostRoute && session) {
      if (!userRoles.includes('HOST') && !userRoles.includes('ADMIN')) {
        alert("Access Denied: Host privileges required.");
        setPage('home');
        window.scrollTo({ top: 0 });
        return;
      }
    }

    if (isArtisanRoute && session) {
      if (!userRoles.includes('ARTISAN') && !userRoles.includes('ADMIN')) {
        alert("Access Denied: Artisan privileges required.");
        setPage('home');
        window.scrollTo({ top: 0 });
        return;
      }
    }

    setActiveItem(idMap[match] ?? 'home')
    if (match === 'explore') {
      setPage('explore')
      window.scrollTo({ top: 0 })
    } else if (match === 'ai-planner') {
      setPage('ai-planner')
      window.scrollTo({ top: 0 })
    } else if (match === 'eco-tourism') {
      setPage('eco-tourism')
      window.scrollTo({ top: 0 })
    } else if (match === 'culture-heritage') {
      setPage('culture')
      window.scrollTo({ top: 0 })
    } else if (match === 'local-experiences') {
      setPage('local-experiences')
      window.scrollTo({ top: 0 })
    } else if (match === 'eco-stays') {
      setPage('eco-stays')
      window.scrollTo({ top: 0 })
    } else if (match === 'stay-details') {
      setPage('stay-details')
      window.scrollTo({ top: 0 })
    } else if (match === 'marketplace') {
      setPage('marketplace')
      window.scrollTo({ top: 0 })
    } else if (match === 'my-trips') {
      setPage('my-trips')
      window.scrollTo({ top: 0 })
    } else if (match === 'saved') {
      setPage('saved')
      window.scrollTo({ top: 0 })
    } else if (match === 'destination') {
      setPage('destination')
      window.scrollTo({ top: 0 })
    } else if (match.startsWith('local-experiences/')) {
      const slug = match.split('/')[1];
      setNavParams({ ...params, id: slug });
      setPage('experience-details');
      window.scrollTo({ top: 0 });
    } else if (match === 'product-details') {
      setPage('product-details')
      window.scrollTo({ top: 0 })
    } else if (match === 'checkout') {
      setPage('checkout')
      window.scrollTo({ top: 0 })
    } else if (match === 'profile') {
      setPage('profile')
      window.scrollTo({ top: 0 })
    } else if (match === 'notifications') {
      setPage('notifications')
      window.scrollTo({ top: 0 })
    } else if (match === 'sos') {
      setPage('sos')
      window.scrollTo({ top: 0 })
    } else if (match === 'admin') {
      setPage('admin')
      window.scrollTo({ top: 0 })
    } else if (match === 'admin-verification') {
      setPage('admin-verification')
      window.scrollTo({ top: 0 })
    } else if (match === 'admin-safety') {
      setPage('admin-safety')
      window.scrollTo({ top: 0 })
    } else if (match === 'admin-finance') {
      setPage('admin-finance')
      window.scrollTo({ top: 0 })
    } else if (match === 'admin-content') {
      setPage('admin-content')
      window.scrollTo({ top: 0 })
    } else if (match === 'admin-destinations') {
      setPage('admin-destinations')
      window.scrollTo({ top: 0 })
    } else if (match === 'admin-experiences') {
      setPage('admin-experiences')
      window.scrollTo({ top: 0 })
    } else if (match === 'admin-marketplace') {
      setPage('admin-marketplace')
      window.scrollTo({ top: 0 })
    } else if (match === 'admin-culture') {
      setPage('admin-culture')
      window.scrollTo({ top: 0 })
    } else if (match === 'admin-eco') {
      setPage('admin-eco')
      window.scrollTo({ top: 0 })
    } else if (match === 'admin-eco-stays') {
      setPage('admin-eco-stays')
      window.scrollTo({ top: 0 })
    } else if (match === 'admin-users') {
      setPage('admin-users')
      window.scrollTo({ top: 0 })
    } else if (match === 'admin-reviews') {
      setPage('admin-reviews')
      window.scrollTo({ top: 0 })
    } else if (match === 'admin-support') {
      setPage('admin-support')
      window.scrollTo({ top: 0 })
    } else if (match === 'admin-disputes') {
      setPage('admin-disputes')
      window.scrollTo({ top: 0 })
    } else if (match === 'admin-system') {
      setPage('admin-system')
      window.scrollTo({ top: 0 })
    } else if (match === 'admin-analytics') {
      setPage('admin-analytics')
      window.scrollTo({ top: 0 })
    } else if (match === 'admin-sos') {
      setPage('admin-sos')
      window.scrollTo({ top: 0 })
    } else if (['admin-settings', 'admin-seo', 'admin-a11y', 'admin-localization', 'admin-privacy', 'admin-audit'].includes(match)) {
      setPage(match as any)
      window.scrollTo({ top: 0 })
    } else if (['map', 'wildlife', 'waterfalls', 'guides', 'routes', 'partners', 'help', 'safety', 'privacy', 'terms'].includes(match)) {
      setPage(match as any)
      window.scrollTo({ top: 0 })
    } else if (match === 'auth' || match === 'login' || match === 'signup') {
      setPage('auth')
      window.scrollTo({ top: 0 })
    } else if (match === 'apply/property') {
      setPage('property-application')
      window.scrollTo({ top: 0 })
    } else if (match === 'apply/experience' || match === 'host-onboarding') {
      setPage('host-onboarding')
      window.scrollTo({ top: 0 })
    } else if (match === 'host-dashboard') {
      setPage('host-dashboard')
      window.scrollTo({ top: 0 })
    } else if (match === 'artisan-dashboard') {
      setPage('artisan-dashboard')
      window.scrollTo({ top: 0 })
    } else if (match === 'eco-stay-details') {
      setPage('eco-stay-details')
      window.scrollTo({ top: 0 })
    } else if (match === 'heritage-details') {
      setPage('heritage-details')
      window.scrollTo({ top: 0 })
    } else if (match === 'admin-notifications') {
      setPage('admin-notifications')
      window.scrollTo({ top: 0 })
    } else if (match === 'admin-ai') {
      setPage('admin-ai')
      window.scrollTo({ top: 0 })
    } else if (match === 'admin-bookings') {
      setPage('admin-bookings')
      window.scrollTo({ top: 0 })
    } else if (match === 'dashboard') {
      setPage('dashboard')
      window.scrollTo({ top: 0 })
    } else {
      setPage('home')
      window.scrollTo({ top: 0 })
    }
  }

  const isAuthOrAdmin = page === 'auth' || page.startsWith('admin') || page.startsWith('host') || page.startsWith('artisan');

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {!isAuthOrAdmin && (
        <DesktopNavbar
          activeItem={activeItem}
          isAuthenticated={!!session}
          userName={session?.user?.user_metadata?.full_name || session?.user?.email?.split('@')[0] || 'Traveler'}
          userRoles={session?.user?.user_metadata?.roles || []}
          onNavigate={handleNavigate}
          onSOS={() => window.alert('Emergency assistance requested')}
        />
      )}

      <PageTransition pageKey={page}>
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div></div>}>
      {page === 'admin' ? (
        <AdminDashboard onNavigate={handleNavigate} />
      ) : page === 'admin-verification' ? (
        <AdminVerificationWorkspace onNavigate={handleNavigate} />
      ) : page === 'admin-safety' ? (
        <AdminSafetyWorkspace onNavigate={handleNavigate} />
      ) : page === 'admin-finance' ? (
        <AdminFinancialReportsWorkspace onNavigate={handleNavigate} />
      ) : page === 'admin-content' ? (
        <AdminContentWorkspace onNavigate={handleNavigate} />
      ) : page === 'explore' ? (
        <ExplorePage onNavigate={handleNavigate} />
      ) : page === 'map' ? (
        <InteractiveMapPage onNavigate={handleNavigate} />
      ) : page === 'guides' ? (
        <TravelGuidesPage onNavigate={handleNavigate} />
      ) : ['wildlife', 'waterfalls', 'routes'].includes(page) ? (
        <ComingSoonPage 
          onNavigate={handleNavigate} 
          title={page.charAt(0).toUpperCase() + page.slice(1)} 
          subtitle="This feature is currently under development. Check back soon for exciting updates!" 
        />
      ) : page === 'partners' ? (
        <CommunityPartnersPage onNavigate={handleNavigate} />
      ) : page === 'safety' ? (
        <SafetyInformationPage onNavigate={handleNavigate} />
      ) : ['help', 'privacy', 'terms'].includes(page) ? (
        <ContentPage 
          onNavigate={handleNavigate} 
          title={page.charAt(0).toUpperCase() + page.slice(1)} 
          subtitle="Information and documentation for our community." 
          content="This page contains detailed documentation. Content will be updated shortly." 
        />
      ) : page === 'ai-planner' ? (
        <AiPlannerPage onNavigate={handleNavigate} />
      ) : page === 'eco-tourism' ? (
        <EcoTourismPage onNavigate={handleNavigate} />
      ) : page === 'eco-stay-details' ? (
        <EcoStayDetailsPage onNavigate={handleNavigate} />
      ) : page === 'culture' ? (
        <CultureHeritagePage onNavigate={handleNavigate} />
      ) : page === 'heritage-details' ? (
        <HeritageDetailsPage onNavigate={handleNavigate} />
      ) : page === 'local-experiences' ? (
        <LocalExperiencesPage onNavigate={handleNavigate} />
      ) : page === 'eco-stays' ? (
        <EcoStaysPage onNavigate={handleNavigate} />
      ) : page === 'stay-details' ? (
        <StayDetailsPage onNavigate={handleNavigate} id={navParams.id} />
      ) : page === 'marketplace' ? (
        <MarketplacePage onNavigate={handleNavigate} />
      ) : page === 'my-trips' ? (
        <MyTripsPage onNavigate={handleNavigate} />
      ) : page === 'saved' ? (
        <SavedPage onNavigate={handleNavigate} />
      ) : page === 'destination' ? (
        <DestinationDetailsPage onNavigate={handleNavigate} id={navParams.id} />
      ) : page === 'experience-details' ? (
        <ExperienceDetailsPage onNavigate={handleNavigate} id={navParams.id} />
      ) : page === 'product-details' ? (
        <ProductDetailsPage onNavigate={handleNavigate} id={navParams.id} />
      ) : page === 'checkout' ? (
        <CheckoutPage onNavigate={handleNavigate} id={navParams.id} />
      ) : page === 'profile' ? (
        <ProfilePage onNavigate={handleNavigate} initialTab={navParams.tab} />
      ) : page === 'notifications' ? (
        <NotificationsPage onNavigate={handleNavigate} />
      ) : page === 'sos' ? (
        <SOSPage onNavigate={handleNavigate} />
      ) : page === 'admin-destinations' ? (
        <AdminDestinationsPage onNavigate={handleNavigate} />
      ) : page === 'admin-notifications' ? (
        <AdminNotificationsWorkspace onNavigate={handleNavigate} />
      ) : page === 'admin-ai' ? (
        <AdminAiWorkspace onNavigate={handleNavigate} />
      ) : page === 'none' ? (
        <AdminAiPage onNavigate={handleNavigate} />
      ) : page === 'admin-bookings' ? (
        <AdminBookingsPage onNavigate={handleNavigate} />
      ) : page === 'admin-experiences' ? (
        <AdminExperiencesPage onNavigate={handleNavigate} />
      ) : page === 'admin-marketplace' ? (
        <AdminMarketplacePage onNavigate={handleNavigate} />
      ) : page === 'admin-culture' ? (
        <AdminCulturePage onNavigate={handleNavigate} />
      ) : page === 'admin-eco' ? (
        <AdminEcoPage onNavigate={handleNavigate} />
      ) : page === 'admin-eco-stays' ? (
        <AdminEcoStaysPage onNavigate={handleNavigate} />
      ) : page === 'admin-users' ? (
        <AdminUsersPage onNavigate={handleNavigate} />
      ) : page === 'admin-reviews' ? (
        <AdminReviewsPage onNavigate={handleNavigate} />
      ) : page === 'admin-analytics' ? (
        <AdminAnalyticsWorkspace onNavigate={handleNavigate} />
      ) : page === 'admin-sos' ? (
        <AdminSOSPage onNavigate={handleNavigate} />
      ) : page === 'admin-support' ? (
        <AdminSupportWorkspace onNavigate={handleNavigate} />
      ) : page === 'admin-disputes' ? (
        <AdminDisputesWorkspace onNavigate={handleNavigate} />
      ) : page === 'admin-system' ? (
        <AdminSystemWorkspace onNavigate={handleNavigate} />
      ) : page === 'admin-settings' ? (
        <AdminSettingsWorkspace onNavigate={handleNavigate} />
      ) : page === 'admin-seo' ? (
        <AdminSeoWorkspace onNavigate={handleNavigate} />
      ) : page === 'admin-a11y' ? (
        <AdminAccessibilityWorkspace onNavigate={handleNavigate} />
      ) : page === 'admin-localization' ? (
        <AdminLocalizationWorkspace onNavigate={handleNavigate} />
      ) : page === 'admin-privacy' ? (
        <AdminPrivacyWorkspace onNavigate={handleNavigate} />
      ) : page === 'admin-audit' ? (
        <AdminAuditWorkspace onNavigate={handleNavigate} />
      ) : page === 'admin-documents' ? (
        <AdminDocumentsWorkspace onNavigate={handleNavigate} />
      ) : page === 'auth' ? (
        <LoginPage onNavigate={handleNavigate} />
      ) : page === 'property-application' ? (
        <PropertyApplicationPage onNavigate={handleNavigate} />
      ) : page === 'artisan-application' ? (
        <ArtisanApplicationPage onNavigate={handleNavigate} />
      ) : page === 'host-onboarding' || page === 'experience-application' ? (
        <HostOnboardingPage onNavigate={handleNavigate} />
      ) : page === 'host-dashboard' ? (
        <HostDashboardPage onNavigate={handleNavigate} />
      ) : page === 'artisan-dashboard' ? (
        <ArtisanDashboardPage onNavigate={handleNavigate} />
      ) : page === 'dashboard' || page === 'home' ? (
        <TravelerHomePage onNavigate={handleNavigate} isDashboardView={page === 'dashboard'} />
      ) : (
        <TravelerHomePage onNavigate={handleNavigate} />
      )}
        </Suspense>
      </PageTransition>

      {!isAuthOrAdmin && (
        <SiteFooter onNavLink={handleNavigate} />
      )}
    </div>
  )
}

export default App


















