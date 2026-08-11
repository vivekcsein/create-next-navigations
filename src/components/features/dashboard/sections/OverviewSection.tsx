const OverviewSection = () => {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Overview content renders here. This section is lazy-loaded — its code
        only downloads once this tab becomes active.
      </p>
      <div className="rounded-lg border border-border bg-card p-6 text-card-foreground">
        Overview widgets go here.
      </div>
    </div>
  );
};

export default OverviewSection;
