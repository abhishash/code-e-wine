'use client'

import { useState } from 'react'
import { Check, ChevronLeft, Save, ShieldCheck, Store, UserRound } from 'lucide-react'

export function SettingsConfiguration({ onBack }: { onBack: () => void }) {
  const [saved, setSaved] = useState(false)
  const [emailUpdates, setEmailUpdates] = useState(true)
  const [weeklySummary, setWeeklySummary] = useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2600)
  }

  return (
    <div className="settings-page">
      <div className="settings-heading">
        <div>
          <p className="eyebrow">NORTHSTAR WORKSPACE</p>
          <h1>Settings</h1>
          <p className="settings-intro">Manage your profile, workspace, and notification preferences.</p>
        </div>
      </div>
      <form className="settings-form" onSubmit={handleSubmit}>
        <section className="settings-card" aria-labelledby="profile-title">
          <div className="settings-card-heading"><span className="settings-card-icon"><UserRound size={17} /></span><div><h2 id="profile-title">Personal profile</h2><p>Update the details associated with your account.</p></div></div>
          <div className="settings-fields two-column">
            <label className="settings-field">Full name<input name="name" defaultValue="Alex Morgan" autoComplete="name" required /></label>
            <label className="settings-field">Email address<input name="email" type="email" defaultValue="alex@northstar.co" autoComplete="email" required /></label>
          </div>
        </section>
        <section className="settings-card" aria-labelledby="workspace-title">
          <div className="settings-card-heading"><span className="settings-card-icon"><Store size={17} /></span><div><h2 id="workspace-title">Workspace details</h2><p>These details are visible to your team.</p></div></div>
          <div className="settings-fields two-column">
            <label className="settings-field">Workspace name<input name="workspace" defaultValue="Northstar Studio" required /></label>
            <label className="settings-field">Time zone<select name="timezone" defaultValue="America/Los_Angeles"><option value="America/Los_Angeles">Pacific Time (UTC−08:00)</option><option value="America/Denver">Mountain Time (UTC−07:00)</option><option value="America/Chicago">Central Time (UTC−06:00)</option><option value="America/New_York">Eastern Time (UTC−05:00)</option><option value="Europe/London">London (UTC+00:00)</option></select></label>
          </div>
        </section>
        <section className="settings-card" aria-labelledby="notifications-title">
          <div className="settings-card-heading"><span className="settings-card-icon"><ShieldCheck size={17} /></span><div><h2 id="notifications-title">Notifications</h2><p>Choose what updates you receive from Northstar.</p></div></div>
          <div className="settings-options">
            <label className="settings-option"><span><strong>Account and order updates</strong><small>Important activity and changes to your workspace.</small></span><input type="checkbox" checked={emailUpdates} onChange={(event) => setEmailUpdates(event.target.checked)} /></label>
            <label className="settings-option"><span><strong>Weekly summary</strong><small>A weekly email with your store performance highlights.</small></span><input type="checkbox" checked={weeklySummary} onChange={(event) => setWeeklySummary(event.target.checked)} /></label>
          </div>
        </section>
        <div className="settings-form-footer"><span className="settings-save-message" aria-live="polite">{saved ? <><Check size={15} /> Preview only — changes aren’t persisted.</> : 'Your preferences are private to your workspace.'}</span><button className="export-button settings-save" type="submit"><Save size={15} /> Save changes</button></div>
      </form>
      <button className="settings-back" type="button" onClick={onBack}><ChevronLeft size={16} /> Back to overview</button>
    </div>
  )
}