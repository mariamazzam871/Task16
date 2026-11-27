export default function App() {
  return (
    <main className="min-h-screen bg-surface-main text-text-primary p-section flex items-center justify-center">
      <section className="w-full max-w-md bg-surface-muted border border-border-subtle rounded-card p-card">
        <span className="text-caption text-brand-accent font-medium">
          Design System Ready
        </span>

        <h1 className="text-heading-lg font-bold text-text-primary mt-gap mb-gap">
          Centralized Design Tokens
        </h1>

        <p className="text-body-base text-text-secondary mb-card">
          This card uses tokens defined in src/index.css instead of hardcoded colors,
          sizes, or radii.
        </p>

        <div className="flex items-center gap-gap">
          <button
            type="button"
            className="bg-brand-primary text-surface-main px-card py-gap rounded-btn text-body-base cursor-pointer"
          >
            Primary Action
          </button>

          <button
            type="button"
            className="bg-surface-main text-brand-secondary border border-border-subtle px-card py-gap rounded-btn text-body-base cursor-pointer"
          >
            Secondary
          </button>
        </div>
      </section>
    </main>
  );
}