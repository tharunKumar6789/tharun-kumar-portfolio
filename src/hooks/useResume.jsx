import { createContext, useContext, useEffect, useState } from 'react';
import { profile } from '../data/profile.js';

/**
 * Checks once whether the resume PDF exists in /public.
 * (SPA dev servers return index.html for missing files, so we check the
 * content-type rather than just the status code.)
 */
const ResumeContext = createContext({ available: false, url: profile.resume });

export function ResumeProvider({ children }) {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(profile.resume, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || '';
        if (!cancelled) setAvailable(res.ok && type.includes('pdf'));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return <ResumeContext.Provider value={{ available, url: profile.resume }}>{children}</ResumeContext.Provider>;
}

export const useResume = () => useContext(ResumeContext);
