import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  centered?: boolean;
  className?: string;
  priority?: boolean;
}

export function BrandLogo({
  href = "/",
  size = "md",
  showTagline = true,
  centered = false,
  className,
  priority = false,
}: BrandLogoProps) {
  const iconSizes = {
    sm: { w: 34, h: 42 },
    md: { w: 50, h: 62 },
    lg: { w: 62, h: 76 },
  }[size];

  const titleClass = {
    sm: "text-lg tracking-tight",
    md: "text-[25px] leading-none tracking-[-0.02em]",
    lg: "text-[31px] leading-none tracking-[-0.02em]",
  }[size];

  const content = (
    <div
      className={cn(
        "inline-flex items-center gap-3 select-none group",
        centered && "justify-center",
        className
      )}
    >
      <div className="relative shrink-0 transition-transform duration-300 group-hover:scale-105">
        <Image
          src="/assets/shield-official.png"
          alt="Bouclier AGDAL IT"
          width={iconSizes.w}
          height={iconSizes.h}
          className="object-contain drop-shadow-[0_0_12px_rgba(242,181,68,0.28)]"
          priority={priority}
        />
      </div>
      <div className="flex flex-col">
        <span className={cn("font-bold text-white", titleClass)}>
          AGDAL <span className="gold-text">IT</span>
        </span>
        {showTagline && (
          <span
            className={cn(
              "italic text-[#D7E0F1]/90 whitespace-nowrap hidden min-[480px]:block",
              size === "sm" ? "text-[10px]" : size === "md" ? "text-[11.5px] mt-1" : "text-[13px] mt-1"
            )}
          >
            La confiance comme infrastructure.
          </span>
        )}
      </div>
    </div>
  );

  if (!href) return content;

  return (
    <Link prefetch={false} href={href} className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B544] rounded-lg">
      {content}
    </Link>
  );
}
