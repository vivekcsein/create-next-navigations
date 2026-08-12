const SettingsSection = () => {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Account and workspace settings render here. Lazy-loaded via
        `dashboard.config.ts` — only fetched once this tab is active.
      </p>
      <div className="rounded-lg border border-border bg-card p-6 text-card-foreground">
        Settings form goes here.
      </div>
    </div>
  );
};

export default SettingsSection;
