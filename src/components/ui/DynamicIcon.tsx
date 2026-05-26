"use client";

import * as LucideIcons from "lucide-react";
import type { LucideProps } from "lucide-react";

interface DynamicIconProps extends LucideProps {
  name: string;
}


export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const normalize = (str: string) =>
    str
      .replace(/[-_](.)/g, (_, c: string) => c.toUpperCase())
      .replace(/^(.)/, (_, c: string) => c.toUpperCase());

  const iconName = normalize(name);
  const Icon = (LucideIcons as Record<string, any>)[iconName] as
    | React.ComponentType<LucideProps>
    | undefined;

  if (!Icon) {
    const Fallback = LucideIcons.BookOpen;
    return <Fallback {...props} />;
  }

  return <Icon {...props} />;
}
