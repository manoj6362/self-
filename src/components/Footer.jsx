import { FiHeart } from 'react-icons/fi';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-[var(--color-dark-border)] bg-[var(--color-dark-surface)]">
      <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[var(--color-dark-muted)] text-sm font-medium flex items-center gap-1">
          Built with <FiHeart className="text-[var(--color-accent)] mx-1" fill="currentColor" /> by Manoj Kumar TN
        </p>
        <p className="text-[var(--color-dark-muted)] text-sm opacity-70">
          &copy; {currentYear} All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
