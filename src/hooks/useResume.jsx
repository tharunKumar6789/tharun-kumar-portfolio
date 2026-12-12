import { createContext, useContext } from 'react';
import { profile } from '../data/profile.js';

/**
 * Whether the resume PDF exists in /public is decided at build time
 * (see vite.config.js → __RESUME_AVAILABLE__). Drop the PDF in and rebuild/redeploy.
 */
/* global __RESUME_AVAILABLE__ */
const value = { available: __RESUME_AVAILABLE__, url: profile.resume };
const ResumeContext = createContext(value);

export function ResumeProvider({ children }) {
  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>;
}

export const useResume = () => useContext(ResumeContext);
