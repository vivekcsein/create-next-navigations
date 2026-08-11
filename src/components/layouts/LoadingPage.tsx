const LoadingPage = () => {
  return (
    <output
      className="block space-y-3"
      aria-busy="true"
      aria-label="Loading section"
    >
      <div className="h-6 w-40 animate-pulse rounded-md bg-muted" />
      <div className="h-32 w-full animate-pulse rounded-lg bg-muted" />
    </output>
  );
};

export default LoadingPage;
