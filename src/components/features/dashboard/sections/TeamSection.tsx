const TeamSection = () => {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Team members and roles render here. Lazy-loaded via
        `dashboard.config.ts` — only fetched once this tab is active.
      </p>
      <div className="rounded-lg border border-border bg-card p-6 text-card-foreground">
        Team list / invite flow goes here.
      </div>
    </div>
  );
};

export default TeamSection;
