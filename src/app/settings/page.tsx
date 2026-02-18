"use client";

import { useState } from "react";
import {
  User,
  Bell,
  Shield,
  Plug,
  CreditCard,
  Save,
  Mail,
  Globe,
  Slack,
  Chrome,
} from "lucide-react";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "integrations", label: "Integrations", icon: Plug },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "security", label: "Security", icon: Shield },
];

function Toggle({ defaultChecked = false }: { defaultChecked?: boolean }) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <button
      onClick={() => setOn(!on)}
      className={`relative w-10 h-5.5 rounded-full transition-colors ${on ? "bg-violet-600" : "bg-gray-700"}`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 rounded-full bg-white shadow transition-transform ${on ? "translate-x-4.5" : "translate-x-0"}`}
        style={{ width: "18px", height: "18px", transform: on ? "translateX(18px)" : "translateX(0)" }}
      />
    </button>
  );
}

function ProfileTab() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-xl font-bold text-white">
          AK
        </div>
        <div>
          <button className="text-sm text-violet-400 hover:text-violet-300 font-medium">Change avatar</button>
          <p className="text-xs text-gray-500 mt-0.5">JPG, PNG up to 2MB</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { label: "First Name", value: "Alex", type: "text" },
          { label: "Last Name", value: "Kim", type: "text" },
          { label: "Email", value: "alex@phoenix.io", type: "email" },
          { label: "Phone", value: "+1 (415) 555-0100", type: "tel" },
          { label: "Company", value: "Phoenix OS", type: "text" },
          { label: "Title", value: "Head of Marketing", type: "text" },
        ].map(({ label, value, type }) => (
          <div key={label}>
            <label className="block text-xs text-gray-400 mb-1.5">{label}</label>
            <input
              type={type}
              defaultValue={value}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 outline-none focus:border-violet-600 transition-colors"
            />
          </div>
        ))}
      </div>
      <div>
        <label className="block text-xs text-gray-400 mb-1.5">Timezone</label>
        <select className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 outline-none cursor-pointer focus:border-violet-600">
          <option>America/Los_Angeles (UTC-8)</option>
          <option>America/New_York (UTC-5)</option>
          <option>Europe/London (UTC+0)</option>
          <option>Asia/Tokyo (UTC+9)</option>
        </select>
      </div>
      <button className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
        <Save size={14} /> Save Changes
      </button>
    </div>
  );
}

function NotificationsTab() {
  const prefs = [
    { category: "Email Notifications", items: [
      { label: "Campaign status updates", defaultOn: true },
      { label: "New contact added", defaultOn: false },
      { label: "Lead score threshold alerts", defaultOn: true },
      { label: "Weekly digest", defaultOn: true },
    ]},
    { category: "In-App Notifications", items: [
      { label: "Campaign performance alerts", defaultOn: true },
      { label: "Email sequence completions", defaultOn: true },
      { label: "System updates", defaultOn: false },
    ]},
  ];
  return (
    <div className="space-y-6">
      {prefs.map(({ category, items }) => (
        <div key={category} className="bg-gray-800/30 rounded-xl p-5 border border-gray-800">
          <h4 className="font-medium text-gray-200 mb-4">{category}</h4>
          <div className="space-y-4">
            {items.map(({ label, defaultOn }) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-sm text-gray-300">{label}</span>
                <Toggle defaultChecked={defaultOn} />
              </div>
            ))}
          </div>
        </div>
      ))}
      <button className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
        <Save size={14} /> Save Preferences
      </button>
    </div>
  );
}

function IntegrationsTab() {
  const integrations = [
    { name: "Gmail / Google Workspace", icon: Mail, connected: true, description: "Send emails via your Google account" },
    { name: "Slack", icon: Slack, connected: true, description: "Get campaign alerts in your Slack channels" },
    { name: "Google Analytics", icon: Globe, connected: false, description: "Sync website traffic and goal data" },
    { name: "Chrome Extension", icon: Chrome, connected: false, description: "Capture leads from anywhere on the web" },
  ];
  return (
    <div className="space-y-4">
      {integrations.map(({ name, icon: Icon, connected, description }) => (
        <div key={name} className="bg-gray-800/30 border border-gray-800 rounded-xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400">
            <Icon size={20} />
          </div>
          <div className="flex-1">
            <p className="font-medium text-gray-200">{name}</p>
            <p className="text-xs text-gray-500 mt-0.5">{description}</p>
          </div>
          <button
            className={`text-xs font-medium px-4 py-1.5 rounded-lg border transition-colors ${
              connected
                ? "text-red-400 border-red-400/30 hover:bg-red-400/10"
                : "text-violet-400 border-violet-400/30 hover:bg-violet-400/10"
            }`}
          >
            {connected ? "Disconnect" : "Connect"}
          </button>
        </div>
      ))}
    </div>
  );
}

function BillingTab() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-violet-600/20 to-pink-600/20 border border-violet-600/30 rounded-xl p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-violet-400 font-medium uppercase tracking-wide mb-1">Current Plan</p>
            <h3 className="text-xl font-bold text-white">Growth Pro</h3>
            <p className="text-sm text-gray-300 mt-1">$299/month · Renews March 18, 2026</p>
          </div>
          <button className="text-sm text-violet-400 border border-violet-400/30 hover:bg-violet-400/10 px-3 py-1.5 rounded-lg transition-colors">
            Upgrade
          </button>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4">
          {[
            { label: "Contacts", used: 8, limit: 25000 },
            { label: "Campaigns", used: 6, limit: 50 },
            { label: "Sequences", used: 4, limit: 20 },
          ].map(({ label, used, limit }) => (
            <div key={label}>
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>{label}</span>
                <span>{used} / {limit.toLocaleString()}</span>
              </div>
              <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-violet-500 rounded-full" style={{ width: `${(used / limit) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-800/30 border border-gray-800 rounded-xl p-5">
        <h4 className="font-medium text-gray-200 mb-4">Payment Method</h4>
        <div className="flex items-center gap-3">
          <div className="w-10 h-7 bg-gray-700 rounded flex items-center justify-center text-[10px] font-bold text-gray-300">VISA</div>
          <span className="text-sm text-gray-300">•••• •••• •••• 4242</span>
          <span className="text-xs text-gray-500">Exp. 04/28</span>
          <button className="ml-auto text-xs text-violet-400 hover:text-violet-300">Change</button>
        </div>
      </div>

      <div className="bg-gray-800/30 border border-gray-800 rounded-xl p-5">
        <h4 className="font-medium text-gray-200 mb-4">Invoice History</h4>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-gray-500 border-b border-gray-800">
              <th className="text-left pb-2">Date</th>
              <th className="text-left pb-2">Description</th>
              <th className="text-right pb-2">Amount</th>
              <th className="text-right pb-2">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/50">
            {[
              { date: "Feb 18, 2026", desc: "Growth Pro – Feb 2026", amount: "$299", status: "Paid" },
              { date: "Jan 18, 2026", desc: "Growth Pro – Jan 2026", amount: "$299", status: "Paid" },
              { date: "Dec 18, 2025", desc: "Growth Pro – Dec 2025", amount: "$299", status: "Paid" },
            ].map(({ date, desc, amount, status }) => (
              <tr key={date}>
                <td className="py-2.5 text-gray-400">{date}</td>
                <td className="py-2.5 text-gray-300">{desc}</td>
                <td className="py-2.5 text-right text-gray-300">{amount}</td>
                <td className="py-2.5 text-right text-emerald-400 text-xs">{status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SecurityTab() {
  return (
    <div className="space-y-6">
      <div className="bg-gray-800/30 border border-gray-800 rounded-xl p-5">
        <h4 className="font-medium text-gray-200 mb-4">Change Password</h4>
        <div className="space-y-3 max-w-sm">
          {["Current Password", "New Password", "Confirm New Password"].map((label) => (
            <div key={label}>
              <label className="block text-xs text-gray-400 mb-1.5">{label}</label>
              <input
                type="password"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 outline-none focus:border-violet-600 transition-colors"
              />
            </div>
          ))}
          <button className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors mt-2">
            <Save size={14} /> Update Password
          </button>
        </div>
      </div>

      <div className="bg-gray-800/30 border border-gray-800 rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium text-gray-200">Two-Factor Authentication</h4>
            <p className="text-xs text-gray-500 mt-0.5">Add an extra layer of security to your account</p>
          </div>
          <Toggle defaultChecked={true} />
        </div>
      </div>

      <div className="bg-gray-800/30 border border-gray-800 rounded-xl p-5">
        <h4 className="font-medium text-gray-200 mb-4">Active Sessions</h4>
        <div className="space-y-3">
          {[
            { device: 'MacBook Pro 16" (Safari)', location: "San Francisco, CA", current: true },
            { device: "iPhone 15 Pro (Mobile Safari)", location: "San Francisco, CA", current: false },
          ].map(({ device, location, current }) => (
            <div key={device} className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-300">{device}</p>
                <p className="text-xs text-gray-500">{location}</p>
              </div>
              {current ? (
                <span className="text-[10px] text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-full px-2 py-0.5">Current</span>
              ) : (
                <button className="text-xs text-red-400 hover:text-red-300">Revoke</button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  const content: Record<string, React.ReactNode> = {
    profile: <ProfileTab />,
    notifications: <NotificationsTab />,
    integrations: <IntegrationsTab />,
    billing: <BillingTab />,
    security: <SecurityTab />,
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-white">Settings</h2>
        <p className="text-sm text-gray-400">Manage your account, notifications, integrations, and billing</p>
      </div>

      <div className="flex gap-1 bg-gray-900 border border-gray-800 rounded-xl p-1">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium transition-colors ${
              activeTab === id ? "bg-violet-600 text-white" : "text-gray-400 hover:text-gray-200 hover:bg-gray-800"
            }`}
          >
            <Icon size={13} />
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        {content[activeTab]}
      </div>
    </div>
  );
}
