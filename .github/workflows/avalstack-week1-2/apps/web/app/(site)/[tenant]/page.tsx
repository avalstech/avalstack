import { loadTemplate, loadTheme } from '@lib/templates';
import { RenderTemplate } from '@components/renderer';

export const dynamic = 'force-static';

export default function TenantPage({ params }: { params: { tenant: string } }) {
  const tenant = params.tenant || 'demo';
  const template = loadTemplate(tenant === 'coach' ? 'coach' : tenant === 'shop' ? 'shop' : 'creator');
  const theme = loadTheme(tenant === 'coach' ? 'coach' : tenant === 'shop' ? 'shop' : 'creator');

  return (
    <main data-theme={tenant === 'coach' ? 'coach' : tenant === 'shop' ? 'shop' : 'creator'} className="min-h-screen p-6">
      <header className="max-w-5xl mx-auto flex justify-between items-center py-4">
        <div className="font-display text-2xl">AvalStack • {tenant}</div>
        <nav className="flex gap-3">
          <a className="btn btn-secondary" href="/">Home</a>
          <a className="btn btn-primary" href="/api/auth/signin">Sign In</a>
        </nav>
      </header>
      <section className="max-w-5xl mx-auto">
        <RenderTemplate template={template} />
      </section>
      <footer className="max-w-5xl mx-auto py-10 text-sm opacity-70">© {new Date().getFullYear()} AvalTech</footer>
    </main>
  );
}
