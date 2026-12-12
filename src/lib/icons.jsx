import {
  BrainCircuit,
  Braces,
  Code2,
  Container,
  Factory,
  Handshake,
  Rocket,
  ShieldCheck,
  Webhook,
  Wrench,
} from 'lucide-react';

/** Lucide icons referenced by name from profile.js */
export const icons = { BrainCircuit, Braces, Code2, Container, Factory, Handshake, Rocket, ShieldCheck, Webhook, Wrench };

export const Icon = ({ name, ...props }) => {
  const Cmp = icons[name] || Code2;
  return <Cmp {...props} />;
};
