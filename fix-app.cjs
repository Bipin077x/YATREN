
const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const importsToAdd = 
import { AdminNotificationsWorkspace } from './components/admin-notifications'
import { AdminAnalyticsWorkspace } from './components/admin-analytics'
import { AdminSupportWorkspace } from './components/admin-support'
import { AdminDisputesWorkspace } from './components/admin-disputes'
import { AdminSystemWorkspace } from './components/admin-system'
import { AdminSettingsWorkspace } from './components/admin-settings'
import { AdminAuditWorkspace } from './components/admin-audit'
import { AdminDocumentsWorkspace } from './components/admin-documents'
;

content = content.replace(import { AdminContentWorkspace } from './components/admin-content', import { AdminContentWorkspace } from './components/admin-content'\n + importsToAdd);

const badRoutingStart = content.indexOf() : page === 'admin-support' | 'admin-disputes' | 'admin-system' ? ();
const badRoutingEnd = content.indexOf() : page === 'auth' ? ();

const goodRouting =       ) : page === 'admin-analytics' ? (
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
      ;

content = content.substring(0, badRoutingStart) + goodRouting + content.substring(badRoutingEnd);
fs.writeFileSync('src/App.tsx', content);

