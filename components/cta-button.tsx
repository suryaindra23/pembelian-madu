import Link from "next/link";

type CTAButtonProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export function CTAButton({ href, children, className = "" }: CTAButtonProps) {
  return (
    <Link
      href={href}
      target="_blank"
      className={`inline-flex items-center justify-center rounded-xl bg-honey-500 px-6 py-3 font-semibold text-white transition hover:bg-honey-700 ${className}`}
    >
      {children}
    </Link>
  );
}
