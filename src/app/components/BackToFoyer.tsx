import { Link } from 'react-router';

export default function BackToFoyer() {
  return (
    <Link
      to="/"
      className="fixed top-8 left-8 font-system text-[0.65rem] text-bean-muted hover:text-cognac transition-colors z-40"
    >
      ← Foyer
    </Link>
  );
}
