import { icons, LucideIcon } from 'lucide-react';

export const getIcon = (name: string): LucideIcon => {
  const LucideIcon = icons[name as keyof typeof icons];
  if (!LucideIcon) {
    // Return a default icon if the requested one is not found
    return icons['HelpCircle']; 
  }
  return LucideIcon;
};
