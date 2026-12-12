import { Download, Mail } from 'lucide-react';
import Button from './Button.jsx';
import { useResume } from '../../hooks/useResume.jsx';
import { profile } from '../../data/profile.js';

/**
 * Downloads the resume when /public/resume/<file>.pdf exists.
 * Until then it falls back to a "Request Resume" email link, so the button always works.
 */
export default function ResumeButton({ variant = 'secondary', size = 'md', label = 'Download Resume', className = '' }) {
  const { available, url } = useResume();

  if (!available) {
    const href = `mailto:${profile.contact.email}?subject=${encodeURIComponent('Resume request')}`;
    return (
      <Button href={href} variant={variant} size={size} className={className} title="Email me for a copy of my resume">
        <Mail className="size-4" aria-hidden />
        {label.replace('Download', 'Request')}
      </Button>
    );
  }

  return (
    <Button href={url} download variant={variant} size={size} className={className}>
      <Download className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden />
      {label}
    </Button>
  );
}
