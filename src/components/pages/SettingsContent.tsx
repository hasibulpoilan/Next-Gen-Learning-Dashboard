"use client";

import { motion } from "framer-motion";
import { PageHeader } from "@/components/ui/PageHeader";

const SETTINGS = [
  { label: "Display name", value: "Alex" },
  { label: "Email notifications", value: "Enabled" },
  { label: "Study reminders", value: "Daily at 9:00 AM" },
  { label: "Theme", value: "Dark" },
];

export function SettingsContent() {
  return (
    <section>
      <PageHeader
        title="Settings"
        description="Manage your profile and learning preferences."
      />
      <motion.article
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-6 backdrop-blur-sm"
      >
        <ul className="divide-y divide-zinc-800/80">
          {SETTINGS.map((setting) => (
            <li
              key={setting.label}
              className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
            >
              <span className="text-sm text-zinc-400">{setting.label}</span>
              <span className="text-sm font-medium text-zinc-100">{setting.value}</span>
            </li>
          ))}
        </ul>
      </motion.article>
    </section>
  );
}
