import { Buildings, Calculator, HandHeart, HardHat, Money, UsersThree } from "@/components/icons";

const map = { Calculator, Buildings, Money, UsersThree, HardHat, HandHeart } as const;

export function CategoryIcon({ name, size = 24, className }: { name: string; size?: number; className?: string }) {
  const Icon = map[name as keyof typeof map] ?? Calculator;
  return <Icon size={size} className={className} aria-hidden />;
}
