import { useEffect, useState, type FormEvent } from 'react';
import { SUPPORT_CONTACT, getInitials } from '../data/supportData';
import type { AppSettings, RouteId } from '../types';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { PageHeader } from '../components/ui/PageHeader';
import { ToggleSwitch } from '../components/ui/ToggleSwitch';

interface SettingsPageProps {
  settings: AppSettings;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onNavigate: (route: RouteId) => void;
}

const LANGUAGES = [
  'English (US)',
  'English (UK)',
  'Spanish',
  'French',
  'German',
];

const RESPONSE_STYLES = [
  'Concise & Direct',
  'Detailed & Friendly',
  'Policy-First Formal',
];

export function SettingsPage({
  settings,
  onUpdateSettings,
  onNavigate,
}: SettingsPageProps) {
  const [nameDraft, setNameDraft] = useState(settings.name);
  const [emailDraft, setEmailDraft] = useState(settings.email);
  const [roleDraft, setRoleDraft] = useState(settings.roleSignature);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusTone, setStatusTone] = useState<'success' | 'error'>('success');

  useEffect(() => {
    setNameDraft(settings.name);
    setEmailDraft(settings.email);
    setRoleDraft(settings.roleSignature);
  }, [settings.name, settings.email, settings.roleSignature]);

  const showSaved = (msg: string, tone: 'success' | 'error' = 'success') => {
    setStatusTone(tone);
    setStatusMessage(msg);
  };

  const handleProfileSubmit = (e: FormEvent) => {
    e.preventDefault();
    onUpdateSettings({
      name: nameDraft.trim() || settings.name,
      email: emailDraft.trim() || settings.email,
      roleSignature: roleDraft.trim() || settings.roleSignature,
    });
    showSaved('Profile saved');
  };

  const handlePasswordSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!currentPassword.trim()) {
      setPasswordError('Enter your current password to continue.');
      return;
    }
    if (newPassword.trim().length < 12) {
      setPasswordError('New password must be at least 12 characters.');
      return;
    }
    setPasswordError(null);
    setCurrentPassword('');
    setNewPassword('');
    showSaved('Password updated');
  };

  const handleToggle = (
    key: 'emailNotifications' | 'chatNotifications' | 'showQuickQuestions',
    value: boolean
  ) => {
    onUpdateSettings({ [key]: value });
    showSaved('Preference updated');
  };

  const initials = getInitials(settings.name);

  return (
    <main className="flex-1 min-w-0 p-4 md:p-6 lg:p-8 flex flex-col gap-6">
      <PageHeader
        title="Settings"
        description="Manage your profile, notification alerts, AI chat preferences, support details, and account security."
        actions={
          statusMessage ? (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 whitespace-nowrap ${
                statusTone === 'error'
                  ? 'bg-light-error-container text-light-on-error-container'
                  : 'bg-success-container text-on-success-container'
              }`}
            >
              <Icon
                name={statusTone === 'error' ? 'error' : 'check_circle'}
                className="text-body-lg"
              />
              <span className="font-label text-label-md">{statusMessage}</span>
            </span>
          ) : undefined
        }
      />

      {/* Settings Grid: Left 8 Cols + Right 4 Cols */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-8 flex flex-col gap-6">
          {/* 1. Profile Settings */}
          <section
            aria-labelledby="profile-heading"
            className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm flex flex-col gap-5"
          >
            <header className="flex items-center justify-between gap-3 pb-3 border-b border-light-outline-variant">
              <div className="flex items-center gap-2.5">
                <Icon name="person" className="text-headline-md text-light-primary" />
                <h2
                  id="profile-heading"
                  className="font-headline text-headline-sm text-light-on-surface"
                >
                  Profile Settings
                </h2>
              </div>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Agent Identity
              </span>
            </header>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-light-primary text-light-on-primary">
                <span className="font-headline text-headline-md">{initials}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-lg text-light-on-surface">
                  {settings.name}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Support Lead · Commerce CX Workspace
                </span>
              </div>
            </div>

            <form
              onSubmit={handleProfileSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Full name
                </span>
                <input
                  type="text"
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:bg-light-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Email address
                </span>
                <input
                  type="email"
                  value={emailDraft}
                  onChange={(e) => setEmailDraft(e.target.value)}
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:bg-light-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                />
              </label>

              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="font-label text-label-md text-light-on-surface">
                  Role &amp; signature
                </span>
                <input
                  type="text"
                  value={roleDraft}
                  onChange={(e) => setRoleDraft(e.target.value)}
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:bg-light-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                />
              </label>

              <div className="sm:col-span-2 flex justify-end">
                <Button type="submit" variant="primary" className="py-2">
                  Save Profile
                </Button>
              </div>
            </form>
          </section>

          {/* 2. Notification Settings */}
          <section
            aria-labelledby="notifications-heading"
            className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm flex flex-col gap-4"
          >
            <header className="flex items-center gap-2.5 pb-3 border-b border-light-outline-variant">
              <Icon
                name="notifications"
                className="text-headline-md text-light-primary"
              />
              <h2
                id="notifications-heading"
                className="font-headline text-headline-sm text-light-on-surface"
              >
                Notification Settings
              </h2>
            </header>

            <div className="divide-y divide-light-outline-variant">
              <div className="py-3 first:pt-0 flex items-center justify-between gap-4">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-lg text-light-on-surface">
                    Email notifications
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Receive daily query summaries and escalated ticket alerts by email.
                  </span>
                </div>
                <ToggleSwitch
                  checked={settings.emailNotifications}
                  onChange={(next) => handleToggle('emailNotifications', next)}
                  ariaLabel="Toggle email notifications"
                />
              </div>

              <div className="py-3 last:pb-0 flex items-center justify-between gap-4">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-lg text-light-on-surface">
                    Chat notifications
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Play subtle sound and desktop alerts for new live customer messages.
                  </span>
                </div>
                <ToggleSwitch
                  checked={settings.chatNotifications}
                  onChange={(next) => handleToggle('chatNotifications', next)}
                  ariaLabel="Toggle chat notifications"
                />
              </div>
            </div>
          </section>

          {/* 3. Chat Preferences */}
          <section
            aria-labelledby="chat-prefs-heading"
            className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm flex flex-col gap-4"
          >
            <header className="flex items-center gap-2.5 pb-3 border-b border-light-outline-variant">
              <Icon name="tune" className="text-headline-md text-light-primary" />
              <h2
                id="chat-prefs-heading"
                className="font-headline text-headline-sm text-light-on-surface"
              >
                Chat Preferences
              </h2>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Primary language
                </span>
                <select
                  value={settings.language}
                  onChange={(e) => {
                    onUpdateSettings({ language: e.target.value });
                    showSaved('Preference updated');
                  }}
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:bg-light-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  AI response style
                </span>
                <select
                  value={settings.responseStyle}
                  onChange={(e) => {
                    onUpdateSettings({ responseStyle: e.target.value });
                    showSaved('Preference updated');
                  }}
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:bg-light-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                >
                  {RESPONSE_STYLES.map((style) => (
                    <option key={style} value={style}>
                      {style}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="pt-3 flex items-center justify-between gap-4 border-t border-light-outline-variant">
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-lg text-light-on-surface">
                  Show quick-question chips
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Display one-tap order, refund, and return prompts above the chat input.
                </span>
              </div>
              <ToggleSwitch
                checked={settings.showQuickQuestions}
                onChange={(next) => handleToggle('showQuickQuestions', next)}
                ariaLabel="Toggle quick-question chips"
              />
            </div>
          </section>

          {/* 5. Account Settings */}
          <section
            aria-labelledby="account-heading"
            className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm flex flex-col gap-5"
          >
            <header className="flex items-center gap-2.5 pb-3 border-b border-light-outline-variant">
              <Icon name="lock" className="text-headline-md text-light-primary" />
              <h2
                id="account-heading"
                className="font-headline text-headline-sm text-light-on-surface"
              >
                Account Settings
              </h2>
            </header>

            <form
              onSubmit={handlePasswordSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Current password
                </span>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:bg-light-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  New password
                </span>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 12 characters"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:bg-light-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                />
              </label>

              {passwordError && (
                <p className="sm:col-span-2 font-body text-body-sm text-light-error">
                  {passwordError}
                </p>
              )}

              <div className="sm:col-span-2 flex justify-end">
                <Button type="submit" variant="secondary" className="py-2">
                  Update Password
                </Button>
              </div>
            </form>

            {/* Isolated Logout Row */}
            <div className="pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-lg text-light-on-surface">
                  Sign out of SmartSupport
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  End your active session on this browser.
                </span>
              </div>
              <Button
                variant="danger"
                className="py-2"
                onClick={() => showSaved('Signed out')}
              >
                <Icon name="logout" className="text-body-lg" />
                <span>Log Out</span>
              </Button>
            </div>
          </section>
        </div>

        {/* 4. Support Settings (Right 4 Cols) */}
        <aside className="xl:col-span-4 flex flex-col gap-6">
          <section
            aria-labelledby="support-settings-heading"
            className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm flex flex-col gap-4"
          >
            <header className="flex items-center gap-2.5 pb-3 border-b border-light-outline-variant">
              <Icon
                name="support_agent"
                className="text-headline-md text-light-primary"
              />
              <h2
                id="support-settings-heading"
                className="font-headline text-headline-sm text-light-on-surface"
              >
                Support Settings
              </h2>
            </header>

            <p className="font-body text-body-sm text-light-on-surface-variant">
              Public contact details displayed in Chat Support and the Help Center.
            </p>

            <div className="rounded-md bg-light-surface-container-low p-4 flex flex-col gap-3.5">
              <div className="flex items-start gap-3">
                <Icon name="mail" className="text-headline-md text-light-primary mt-0.5" />
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-surface">
                    Support Email
                  </span>
                  <span className="font-mono text-mono-sm text-light-primary">
                    {SUPPORT_CONTACT.email}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Icon name="call" className="text-headline-md text-light-primary mt-0.5" />
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-surface">
                    Order Hotline
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    {SUPPORT_CONTACT.phone}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Icon
                  name="schedule"
                  className="text-headline-md text-light-primary mt-0.5"
                />
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-surface">
                    Live Support Hours
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {SUPPORT_CONTACT.hours}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('help-center')}
                className="w-full inline-flex items-center justify-between rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-container-low cursor-pointer"
              >
                <span className="font-label text-label-md">View Help Center</span>
                <Icon
                  name="chevron_right"
                  className="text-body-lg text-light-on-surface-variant"
                />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('faqs')}
                className="w-full inline-flex items-center justify-between rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-container-low cursor-pointer"
              >
                <span className="font-label text-label-md">Manage FAQ Topics</span>
                <Icon
                  name="chevron_right"
                  className="text-body-lg text-light-on-surface-variant"
                />
              </button>
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
