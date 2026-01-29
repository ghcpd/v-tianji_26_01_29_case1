import { useState, useEffect } from 'react'
import { useUserStore } from '../store/userStore'
import { AppSettings } from '../types'
import styles from './Settings.module.css'

const defaultSettings: AppSettings = {
  theme: 'system',
  language: 'en',
  notifications: {
    email: true,
    push: true,
    desktop: false,
  },
  timezone: 'UTC',
}

export function Settings() {
  const { currentUser, updateProfile } = useUserStore()
  const [settings, setSettings] = useState<AppSettings>(defaultSettings)
  const [profileForm, setProfileForm] = useState({
    name: '',
    email: '',
    department: '',
  })
  const [activeTab, setActiveTab] = useState<'profile' | 'preferences' | 'notifications'>('profile')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (currentUser) {
      setProfileForm({
        name: currentUser.name,
        email: currentUser.email,
        department: currentUser.department || '',
      })
    }
    
    const savedSettings = localStorage.getItem('appSettings')
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings))
    }
  }, [currentUser])

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault()
    updateProfile(profileForm)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleSaveSettings = () => {
    localStorage.setItem('appSettings', JSON.stringify(settings))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const updateNotification = (key: keyof AppSettings['notifications'], value: boolean) => {
    setSettings({
      ...settings,
      notifications: {
        ...settings.notifications,
        [key]: value,
      },
    })
  }

  return (
    <div className={styles.page}>
      <h1>Settings</h1>

      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${activeTab === 'profile' ? styles.active : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          Profile
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'preferences' ? styles.active : ''}`}
          onClick={() => setActiveTab('preferences')}
        >
          Preferences
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'notifications' ? styles.active : ''}`}
          onClick={() => setActiveTab('notifications')}
        >
          Notifications
        </button>
      </div>

      {saved && (
        <div className={styles.toast}>Settings saved successfully!</div>
      )}

      {activeTab === 'profile' && (
        <div className={styles.section}>
          <h2>Profile Information</h2>
          <form onSubmit={handleSaveProfile}>
            <div className={styles.field}>
              <label>Name</label>
              <input
                type="text"
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
              />
            </div>
            <div className={styles.field}>
              <label>Email</label>
              <input
                type="email"
                value={profileForm.email}
                onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
              />
            </div>
            <div className={styles.field}>
              <label>Department</label>
              <input
                type="text"
                value={profileForm.department}
                onChange={(e) => setProfileForm({ ...profileForm, department: e.target.value })}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Save Changes
            </button>
          </form>
        </div>
      )}

      {activeTab === 'preferences' && (
        <div className={styles.section}>
          <h2>Preferences</h2>
          <div className={styles.field}>
            <label>Theme</label>
            <select
              value={settings.theme}
              onChange={(e) => setSettings({ ...settings, theme: e.target.value as AppSettings['theme'] })}
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="system">System</option>
            </select>
          </div>
          <div className={styles.field}>
            <label>Language</label>
            <select
              value={settings.language}
              onChange={(e) => setSettings({ ...settings, language: e.target.value })}
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
            </select>
          </div>
          <div className={styles.field}>
            <label>Timezone</label>
            <select
              value={settings.timezone}
              onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
            >
              <option value="UTC">UTC</option>
              <option value="America/New_York">Eastern Time</option>
              <option value="America/Los_Angeles">Pacific Time</option>
              <option value="Europe/London">London</option>
              <option value="Asia/Tokyo">Tokyo</option>
            </select>
          </div>
          <button className="btn btn-primary" onClick={handleSaveSettings}>
            Save Preferences
          </button>
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className={styles.section}>
          <h2>Notification Settings</h2>
          <div className={styles.toggleGroup}>
            <div className={styles.toggle}>
              <div>
                <span className={styles.toggleLabel}>Email Notifications</span>
                <span className={styles.toggleDesc}>Receive updates via email</span>
              </div>
              <label className={styles.switch}>
                <input
                  type="checkbox"
                  checked={settings.notifications.email}
                  onChange={(e) => updateNotification('email', e.target.checked)}
                />
                <span className={styles.slider}></span>
              </label>
            </div>
            <div className={styles.toggle}>
              <div>
                <span className={styles.toggleLabel}>Push Notifications</span>
                <span className={styles.toggleDesc}>Receive push notifications on mobile</span>
              </div>
              <label className={styles.switch}>
                <input
                  type="checkbox"
                  checked={settings.notifications.push}
                  onChange={(e) => updateNotification('push', e.target.checked)}
                />
                <span className={styles.slider}></span>
              </label>
            </div>
            <div className={styles.toggle}>
              <div>
                <span className={styles.toggleLabel}>Desktop Notifications</span>
                <span className={styles.toggleDesc}>Show notifications on desktop</span>
              </div>
              <label className={styles.switch}>
                <input
                  type="checkbox"
                  checked={settings.notifications.desktop}
                  onChange={(e) => updateNotification('desktop', e.target.checked)}
                />
                <span className={styles.slider}></span>
              </label>
            </div>
          </div>
          <button className="btn btn-primary" onClick={handleSaveSettings}>
            Save Notification Settings
          </button>
        </div>
      )}
    </div>
  )
}
