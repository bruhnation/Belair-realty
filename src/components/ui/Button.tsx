import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "outline" | "primary" | "ghost";
  className?: string;
  external?: boolean;
};

export function Button({
  href,
  children,
  variant = "outline",
  className,
  external,
}: ButtonProps) {
  const styles = cn(
    "inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium uppercase tracking-wider transition-all duration-300",
    variant === "outline" &&
      "border border-neutral-900 text-neutral-900 hover:border-teal hover:bg-teal hover:text-white",
    variant === "primary" &&
      "border border-teal bg-teal text-white hover:bg-teal-dark hover:border-teal-dark shadow-sm hover:shadow-md hover:scale-[1.02]",
    variant === "ghost" &&
      "text-teal hover:text-teal-dark underline-offset-4 hover:underline",
    className,
  );

  if (external) {
    return (
      <a
        href={href}
        className={styles}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={styles}>
      {children}
    </Link>
  );
}
