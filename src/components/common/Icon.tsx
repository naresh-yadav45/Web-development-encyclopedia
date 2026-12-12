import { Atom, Braces, Code2, Database, FileType, GitBranch, KeyRound, Network, Palette, Plug, Rocket, Server, ShieldCheck, Triangle, Zap, type LucideProps } from 'lucide-react';
import type { ComponentType } from 'react';

const icons: Record<string, ComponentType<LucideProps>> = {
  Atom, Braces, Code2, Database, FileType, GitBranch, KeyRound, Network, Palette, Plug, Rocket, Server, ShieldCheck, Triangle, Zap,
};

export default function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = icons[name] ?? Code2;
  return <Cmp aria-hidden="true" {...props} />;
}
