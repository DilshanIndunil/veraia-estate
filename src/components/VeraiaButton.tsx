import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export type VeraiaButtonVariant =
  | "dark"
  | "light"
  | "outline-dark"
  | "outline-light"
  | "glass";

const VARIANT_MAP: Record<VeraiaButtonVariant, string> = {
  dark: "btn-veraia--dark",
  light: "btn-veraia--light",
  "outline-dark": "btn-veraia--outline-dark",
  "outline-light": "btn-veraia--outline-light",
  glass: "btn-veraia--glass",
};

/** Exact Avenelle 5-Variant Pill CTA Button with rotating 14px ArrowUpRight */
export function VeraiaButton({
  label,
  href,
  variant = "dark",
  className = "",
  type = "button",
  onClick,
  external = false,
  tabIndex,
}: {
  label: string;
  href?: string;
  variant?: VeraiaButtonVariant;
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  external?: boolean;
  tabIndex?: number;
}) {
  const cls = `btn-veraia ${VARIANT_MAP[variant]} ${className}`;
  const content = (
    <>
      <span>{label}</span>
      <ArrowUpRight className="btn-veraia-icon" strokeWidth={1.5} aria-hidden="true" />
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cls}
          tabIndex={tabIndex}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} onClick={onClick} tabIndex={tabIndex}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cls} tabIndex={tabIndex}>
      {content}
    </button>
  );
}

/** Exact Avenelle Arrow Link (bbKvJuWv_: 0.35s opacity 0.55/0.6 + arrow rotate 45deg) */
export function VeraiaArrowLink({
  label,
  href,
  light = false,
  external = false,
  underlined = false,
  className = "",
}: {
  label: string;
  href: string;
  light?: boolean;
  external?: boolean;
  underlined?: boolean;
  className?: string;
}) {
  const cls = `veraia-arrow-link ${
    light ? "veraia-arrow-link--light" : "veraia-arrow-link--dark"
  } ${className}`;

  const content = (
    <>
      <span
        className={
          underlined
            ? `border-b pb-0.5 ${light ? "border-white/75" : "border-[var(--ink)]"}`
            : ""
        }
      >
        {label}
      </span>
      <ArrowUpRight className="veraia-arrow-link-icon" strokeWidth={1.5} aria-hidden="true" />
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
