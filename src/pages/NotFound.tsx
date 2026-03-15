import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';

export default function NotFound() {
  return (
    <div className="pt-20 min-h-screen bg-black text-white flex items-center justify-center">
      <PageMeta
        title="Seite nicht gefunden – IS Beauty Studio Hannover"
        description="Diese Seite existiert leider nicht. Zurück zur Startseite des IS Beauty Studio Hannover."
      />
      <div className="text-center px-4">
        <p className="text-8xl font-heading font-light text-primary mb-6">404</p>
        <h1 className="text-3xl md:text-4xl font-heading font-light text-white mb-4">
          Seite nicht gefunden
        </h1>
        <p className="text-lg font-light text-gray-400 mb-10 max-w-md mx-auto">
          Die Seite, die du suchst, existiert leider nicht oder wurde verschoben.
        </p>
        <Link
          to="/"
          onClick={() => window.scrollTo(0, 0)}
          className="inline-block bg-primary text-black px-8 py-4 rounded-md hover:bg-primary/80 transition-colors duration-200 font-medium cursor-pointer"
        >
          Zurück zur Startseite
        </Link>
      </div>
    </div>
  );
}
