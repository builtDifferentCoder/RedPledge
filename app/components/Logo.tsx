import { type SVGProps, useId } from "react";

export type LogoVariant = "full" | "mark" | "mono";

export interface LogoProps extends Omit<SVGProps<SVGSVGElement>, "size"> {
  variant?: LogoVariant;
  size?: number | string;
  accessibleName?: string;
  className?: string;
}

export function Logo({
  variant = "full",
  size = 32,
  accessibleName = "RedPledge logo",
  className = "",
  id,
  style,
  ...props
}: LogoProps) {
  const dimension = typeof size === "number" ? `${size}px` : size;
  const reactId = useId();
  const titleId =
    id || `redpledge-logo-${variant}-${reactId.replace(/:/g, "")}`;

  if (variant === "mark") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width={dimension}
        height={dimension}
        fill="none"
        role="img"
        aria-labelledby={titleId}
        aria-label={accessibleName}
        className={className}
        style={{ display: "inline-block", verticalAlign: "middle", ...style }}
        {...props}
      >
        <title id={titleId}>{accessibleName}</title>
        <polygon points="7,3 17,3 15,8 9,8" fill="#fad5db" />
        <polygon points="7,3 9,8 2,8" fill="#fb0f0c" />
        <polygon points="17,3 22,8 15,8" fill="#fc4344" />
        <polygon points="9,8 15,8 12,21" fill="#fb0f0c" />
        <polygon points="2,8 9,8 12,21" fill="#630000" />
        <polygon points="22,8 15,8 12,21" fill="#630000" />
      </svg>
    );
  }

  if (variant === "mono") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width={dimension}
        height={dimension}
        fill="none"
        role="img"
        aria-labelledby={titleId}
        aria-label={accessibleName}
        className={className}
        style={{ display: "inline-block", verticalAlign: "middle", ...style }}
        {...props}
      >
        <title id={titleId}>{accessibleName}</title>
        <polygon
          points="7,3 17,3 15,8 9,8"
          fill="currentColor"
          fillOpacity={0.35}
        />
        <polygon points="7,3 9,8 2,8" fill="currentColor" fillOpacity={0.75} />
        <polygon
          points="17,3 22,8 15,8"
          fill="currentColor"
          fillOpacity={0.65}
        />
        <polygon
          points="9,8 15,8 12,21"
          fill="currentColor"
          fillOpacity={0.85}
        />
        <polygon points="2,8 9,8 12,21" fill="currentColor" fillOpacity={1} />
        <polygon
          points="22,8 15,8 12,21"
          fill="currentColor"
          fillOpacity={0.95}
        />
      </svg>
    );
  }

  // variant === "full"
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="205 317 614 416"
      width={dimension}
      height={dimension}
      role="img"
      aria-labelledby={titleId}
      aria-label={accessibleName}
      className={className}
      style={{ display: "inline-block", verticalAlign: "middle", ...style }}
      {...props}
    >
      <title id={titleId}>{accessibleName}</title>
      <path
        fill="#630000"
        d="M354 318h263l-1 1-17 18-22 23-1 1-33 35-17 18-44 45-32 34-28 29-12 12-44-44 74-93h-54l-79 91 10 11 35 35 33 34 31 33 1 1 9 9 18 19 14 15 21 22 9 9-51 56-27-28-18-19-17-18-13-14-35-38-30-31-19-21q-9-8-17-18l-14-14-14-15-9-10-17-18-1-1-1-1 2-2 1-1 24-28 17-19 44-50 15-17 11-13 4-4 12-14 7-8 9-10zm331 127 48-55 9 10 15 17 17 19 25 30 17 19v1l2 2-2 3-48 53-37 39-14 16-18 19-20 22-11 12-6 7-1-1-2-5-12-21-17-31-4-6 9-11 9-10 18-19 9-11 18-20 25-28 8-9z"
      />
      <path
        fill="#f30a07"
        d="m624 365 5 6 4 5 4 5 1 2v1l1 6v1l1 2h1q3 3 8 2t6-6h35l1 2 1 3-4 5-29 33-11 11v1l-4 3v1l-2 2-16 17-13 15-30 32-29 32-7 7-1 1h-1l-2-3-6-6-5-6-3-4-3-5-1-1-6-4q-6 2-7 7l-1 3-1 1-8 3-10 2-2 1-7 2-1-2-1-2-3-1-2-1h-2l-1 1-2 2-3 5-2 4-1 1-2 1h-1l-2 2-1 1-1 1-1 1-1 1v-1h1l2-1 3-3h1l1-1 2-2 3-2 1 2 4 2h6l-2 1h-2q-4 0-6-3l-2-1-6 5-1 1h-1l-6 5-2 1-4 3-9 5-1 1-1-1-4-4 3-3 23-23 13-14 10-10 1-1 20-21 13-14 17-17 29-31 50-53z"
      />
      <path
        fill="#f30a07"
        d="m617 421 2 2 1 1 4 3 4 5 9 9 7 7-2 2-16 17-13 15-30 32-29 32-7 7-1 1h-1l-2-3-6-6-5-6-3-4-3-5-1-1 11-12 2-4 10-10v-1l1-1 5-5 6-8 7-7 9-14v-6l-1-3v-6l2-1h5v1l4-1h2l-1-2 2-4 2-1v-1l3-1 3 1h1l3-5 5-9 1-2 1-1 2-1h3z"
      />
      <defs>
        <linearGradient
          id="gradient_0"
          x1="557"
          x2="589"
          y1="478"
          y2="494"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#ea0b0a" />
          <stop offset="1" stopColor="#fe4140" />
        </linearGradient>
      </defs>
      <path
        fill="url(#gradient_0)"
        d="m617 421 2 2 1 1 4 3-3-1-1-1-1 1-8 8v18c0 3-6 10-7 12l-2 2-11 13q-2 3-6 5l-6 4-15 17-8 9-2 2-9 9-1 1 1 3v2l-1-3-4-8h-4v-1l-10 11-1-1 11-12 2-4 10-10v-1l1-1 5-5 6-8 7-7 9-14v-6l-1-3v-6l2-1h5v1l4-1h2l-1-2 2-4 2-1v-1l3-1 3 1h1l3-5 5-9 1-2 1-1 2-1h3z"
      />
      <path
        fill="#fad5db"
        d="m594 442 3 1h1q4 1 4 7v3h-1q-2 4-8 4l-2-1-1 1-18 21-13 15-22 25-1 1-10 11-1-1 11-12 2-4 10-10v-1l1-1 5-5 6-8 7-7 9-14v-6l-1-3v-6l2-1h5v1l4-1h2l-1-2 2-4 2-1v-1z"
      />
      <path
        fill="#f92c2b"
        d="M579 451h3v1l4-1h2l1 3v1l-3 4-3 4-6 6-1-2v-6l-1-3v-6l2-1z"
      />
      <path
        fill="#fc4344"
        d="m582 452 4-1h2l1 3v1l-3 4v-1l1-1v-2l-1 1-2-1-3 1-3 2v-1l1-1 2-1 4-3h1q2 0 0 0zm-7 6v-5l2-1v12l1 2-1 3-1-1v-6z"
      />
      <path fill="#fc5556" d="M579 451h3v1h-5v-1z" />
      <defs>
        <linearGradient
          id="gradient_1"
          x1="611"
          x2="598"
          y1="437"
          y2="441"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#f22927" />
          <stop offset="1" stopColor="#fd5659" />
        </linearGradient>
      </defs>
      <path
        fill="url(#gradient_1)"
        d="m608 426 2-1h2l-2 3v4l-1 1v1l1-1v15l-1 1-6 1h-1q0-6-4-7l3-5 5-9 1-2z"
      />
      <path fill="#fc4344" d="m609 434 1-1v15l-1 1zl-2 2h-1l1-2z" />
      <path fill="#fd6c71" d="m608 426 2-1h2l-2 3-1 1v-1z" />
      <path
        fill="#fc4344"
        d="M609 429v4l-1 1zm8-8 2 2-5 5-1 1-2 2-1 1v-4l2-3h1z"
      />
      <path fill="#fd6c71" d="m619 423-1 1-4 4h-1l-1 1v-1l1-1z" />
      <path fill="#fe8991" d="m609 449-6 3-1 1v-3h1z" />
      <path fill="#fd6c71" d="M613 429h1l-5 4-1 1v-1l1-1 1-1z" />
      <path
        fill="#fc5556"
        d="m605 454-1 2h-1l-1 1-2 1-1 1-1 1h-2q0 1 0 0h-2 2l2-1 2-1 1-1v-1l2-1z"
      />
      <path fill="#feb7c0" d="M578 475v4l-1-2z" />
      <path fill="#f92c2b" d="m592 469-1 2v1h-1l1-1z" />
      <path
        fill="#fc4344"
        d="m545 531 1 3q1 4-2 4h-1q-4-4 0-6zm82-94-2 1-2 2-4 5-1 2-3 3v-1l3-3 3-4 2-3z"
      />
      <path fill="#f92c2b" d="m611 458-1 1-1 1z" />
      <path
        fill="#fb0f0c"
        d="m690 389 1 2 1 3-4 5-29 33-11 11v1l-4 3v1-1l-2-3-11-12q-4-5-9-8v-1l-5-5v-2l2-2v-1l18-20 2-2 1 2h1q3 3 8 2t6-6z"
      />
      <path
        fill="#f92c2b"
        d="m639 391 1 2-1 2 1-1h2l3 2h3q1 0 0 0l-1 1-1 1v1l-2 1-11 11-10 10-1 2-5-5v-2l2-2v-1l18-20z"
      />
      <path
        fill="#f1e3f4"
        d="m639 391 1 2-1 2h-1l-18 20-1 1-2 2v-2l2-2v-1l18-20z"
      />
      <path
        fill="#fc4344"
        d="m651 402 1-2 1-1v-1l2-2 1-3 1-1v-1l1-2h1v2l-1 1-1 2-1 1-1 1v2l-1 2-2 2v1l-1 2v1l-5 9 1 1c3 4-1 8-4 5l-2-1 1-4 5-8 1-3 1-1z"
      />
      <path
        fill="#fc5556"
        d="M655 389h9-3l-1 2-5 8-2 4v-1l2-2 1-2v-2l1-1 1-1 1-2 1-1v-2h-1l-1 2v1l-1 1-1 3-2 2v1l-1 1-1 2h-1l3-4 1-3-5 2-2 2h-1q-1 0 0 0v-1l-1 1v-1l1-1 1-1q1 0 0 0h-3l-3-2h-2l-1 1 1-2h1q3 3 8 2t6-6"
      />
      <path
        fill="#fd6c71"
        d="M646 399q-1 0 0 0h1zl-2 2-1 1-2 2-8 7-11 11-1 2v-1l1-2 10-10 11-11z"
      />
      <path
        fill="#fc4344"
        d="M664 389h11-12q-2 0-1 1v3l-2 3-2 1-1 1-1 1-2 3-2 4v-1l1-2 2-4 5-8 1-2zm-16 10 2-2 5-2-1 3-3 4-1 2-1 1 1-2 1-2 1-1-2-1zh-1l-1 1-2 1-2 2 2-2 1-1z"
      />
      <path fill="#fe8991" d="M643 443h4l-2 3-1 1v1-3z" />
      <path
        fill="#f92c2b"
        d="M660 397h2l2-1h1l-2 1zm-27-21 4 5 1 2v1l1 6v1l-2 2-18 20v1l-2 2v2l5 5v1q5 3 9 8l11 12 2 3v1l-1-1-6-6-9-9-4-5-4-3-1-1-2-2-4 4h-3l-2 1-1 1-1 2-5 9-3 5h-1l-3-1-3 1v1l-2 1-2 4 1 2h-2l-4 1v-1h-5v-6l-1-3 1-1 2-3 4-5 5-6 3-3 1-2 3-3 1-1 4-5 4-5 4-3 1-2 2-2 3-4 5-6 5-5z"
      />
      <path
        fill="#fad5db"
        d="M607 424h-1q-3-3-4-7 1-5 7-6 5 0 7 4l1 2v1l5 5v1q5 3 9 8l11 12 2 3v1l-1-1-6-6-9-9-4-5-4-3-1-1-2-2-4 4h-3l-2 1-1 1-1 2-5 9-3 5h-1l1-3 4-5 3-7v-1z"
      />
      <path
        fill="#e4becd"
        d="M605 428v2l-1 2-1 2-2 3v1q0 1 0 0 0 1 0 0l1-2 2-2v-1l1-1v-1l2-2v-1l-1 2-5 9-3 5h-1l1-3 4-5z"
      />
      <path
        fill="#f92c2b"
        d="m635 386 2-3h1v1l1 6v1l-2 2-18 20v1h-1l-1 1v1l-1-1-2-3 1-2 3-5 5-6 4-4 3-4 2-2z"
      />
      <path
        fill="#fb0f0c"
        d="m633 376 4 5 1 2h-1l-2 3-1-1-1 1-4 5-2 3-7 8-3 3 1-1 1-2 1-1-4-4q-2-1-2 1l-1 1-1 1-1 1 3-4 5-6 5-5z"
      />
      <path fill="#fd6c71" d="m637 381 1 2h-1l-2 3-1-1 1-2z" />
      <path
        fill="#fc5556"
        d="m629 391 4-5 1-1 1 1h-1l-2 3-2 2-3 4-4 4-5 6v1l-3 4-1 2 2 3 1 1v-1l1-1h1l-2 2v1l-1-2q-2-4-7-4-6 1-7 6 1 4 4 7h1l-2 3v1-1l-3-2-3-4 2 1 3 3 1 1 1-1v-1h-1l-2-3-1-1v-5l1-1 2-2 3-2h1l3 1h2l2-3v-1l-2 2-1 1v-1l-1-1-1-1 3 2 3-4 3-3 7-8z"
      />
      <path
        fill="#f30a07"
        d="m592 422-1 2-1 1-1 1-1 2v1l-2 1v2h-1l-1 1-1 1-1 1-1 1-1 2-1 1-1 1v1l-1 1v3l-1-3 1-1 2-3 4-5 5-6 3-3z"
      />
      <path fill="#fd6c71" d="m582 451 5-1v-2l1-2 1-1 2-2v1l-2 1-2 4 1 2h-2z" />
      <path fill="#fc4344" d="M585 443h1l4-4h1l-1 1-1 1-1 1z" />
      <path
        fill="#fb0f0c"
        d="M574 451v2l1 1v4l1 3v6l1 1v1l-10 12-7 7-6 8-5 5-1 1v1l-10 10-2 4-1-1-9-8-2-1h-1l-1 2h-1v-2l1-3 1-2 3-3 17-18 15-17 10-9z"
      />
      <path
        fill="#f30a07"
        d="m558 474 2-1 14-11 1-1h1v6l1 1v1l-10 12-7 7h-7l-9-1v-1l7-7 2-1 1-1-1-1-1-1v-1h3l1 1z"
      />
      <path
        fill="#f92c2b"
        d="m553 478-1-1-1-1v-1h3l1 1 1-1h1v1h4l6 2-9-1h-3z"
      />
      <path fill="#fc5556" d="m554 476-2-1v-1l3 1 1 1z" />
      <path
        fill="#f92c2b"
        d="m548 502 1-2 2-2 1-1 2-2 1-1 1-1 1-2 1-1-2-1h-7l-1-1h-5v4l-1 1v9q0 1 0 0l1 1h-1l-1-1 1-3v-8l1-1v-3h1l9 1h7l-6 8-5 5z"
      />
      <path fill="#fc4344" d="m523 507 1-2 2-1v1l-2 2z" />
      <path
        fill="#f30a07"
        d="m523 507 2 1 9 8 1 1-11 12-6-4q-6 2-7 7l-1 3-1 1-6 2v-17l8-7 7-6 2-1v2h1z"
      />
      <path fill="#fc5556" d="m520 513-1 5-1-2z" />
      <path fill="#fd6c71" d="m519 520 1 1-1 3q0 2 0 0z" />
      <path fill="#fc4344" d="m521 509-1 5v-1l-1-1v1z" />
      <path fill="#fd6c71" d="m519 517 1 2v2l-1-1z" />
      <defs>
        <linearGradient
          id="gradient_2"
          x1="611"
          x2="595"
          y1="424"
          y2="404"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#f62629" />
          <stop offset="1" stopColor="#ff5254" />
        </linearGradient>
      </defs>
      <path
        fill="url(#gradient_2)"
        d="m631 374 2 2-2 1-7 9-5 5-5 6-3 4-2 2-1 2-4 3-4 5-4 5-1 1-3 3-1 2-3 3-5 6-4 5-2 3-1 1 1 3v6h2-2l-2 1v6-4l-1-1v-2q-2-4-2-9l12-14 7-8 2-2 2-1 2-3 1-1 1-2 2-2 1-1v-1l3-2 1-1 4-4 3-4 4-5 12-13z"
      />
      <path
        fill="#fc4344"
        d="m477 532-2 4v1l1 1 6 3v1l-1-2-3-1-2-1h-2l-1 1-2 2-3 5-2 4-1 1-2 1h-1l-2 2-1 1-1 1-1 1-1 1v-1h1l2-1 3-3h1l1-1 2-2 3-2 1 2 4 2h6l-2 1h-2q-4 0-6-3l-2-1-6 5-1 1h-1l-6 5-2 1v-1h1v-1l1-1 7-5 1-1 1-2v-2l2-6 2-4 2-2 2-1 3-1 2-1z"
      />
      <path
        fill="#f1e3f4"
        d="m475 537 6 3v1l-1-2-3-1zh-2l-1 1-2 2-3 5-2 4-1 1-2 1h-1l-2 2-1 1-1 1-1 1-1 1v-1h1l2-1 3-3h1l1-1 2-2 3-2 1 2 4 2h6l-2 1h-2q-4 0-6-3l-2-1-6 5-1 1h-1l-6 5-2 1v-1h1v-1l1-1 7-5 1-1 3-3 3-3 1-4z"
      />
      <path
        fill="#fc5556"
        d="m465 549 1-2v-1 1l1 1v-2h1v-2l1-1 2-3 2-1 2-2v1l-6 5-1 4z"
      />
      <path
        fill="#fc4344"
        d="M479 530v4l5 4 1 1 1 2v1h1l2-1 1 1-7 2-1-2v-1l-6-3 1-1z"
      />
      <path
        fill="#fd6c71"
        d="m522 504-1 3-2 1-7 6-8 7v17h-1v-16l1-2 2-2 5-4 7-6z"
      />
      <path fill="#f1e3f4" d="m437 569 2-1 13-8h1-1v1l-4 3-9 5-1 1z" />
      <path
        fill="#fc4344"
        d="m610 400-4 4-1 1-3 2v1l-1 1-2 2-1 2-1 1-2 3-2 1v-1l2-1 1-2 1-1 1-1 1-1 1-2 2-2 2-1 1-2 3-3z"
      />
      <path fill="#feb7c0" d="M481 520v3l-2 7-2 7-1 1-1-1v-1l2-4 3-6 1-4z" />
      <path
        fill="#fc4344"
        d="M515 503h2l4-1h2zh-6l-3 1h-2l-7 1h-1l1-1h-3q-1 0 0 0h5l5-1h5z"
      />
      <path
        fill="#f92c2b"
        d="M603 403v1h-1l-2 2-2 3-1 1-1 1v1-1l1-1 3-4 1-1z"
      />
      <path
        fill="#fb0f0c"
        d="m592 414-2 2-1 1v-1l2-1zm15-15-2 1h-1l1-1zm19 196 4 6 17 31 12 21 2 5 1 1-35 36-1 1v1l-15 16h-1l-1 2-15 15-16-16v-1h-1l-9-10-27-26-18-20 1-1 4-5v-1l10-13 5-6 2-1 1-2 5-8v-1l1-1 4-6 1-1 7-11 3-4v1l13 25 7 14h1l9-10 16-18z"
      />
      <path
        fill="#f30a07"
        d="m538 637 7 2-1 1 5 1h4l4 3 15 15 8 5q0 2 2 3l1 2h-1l-2-3-1 13v23l-1 6v5h-1l-9-10-27-26-18-20 1-1 4-5v-1z"
      />
      <path fill="#fd6c71" d="M578 687v-6l1 1v20l-1 6v5h-1v-9l1-4z" />
      <path
        fill="#fc5556"
        d="m578 665 2-1q0 2 2 3l1 2h-1l-2-3-1 13v5-2l-1-1v6z"
      />
      <path fill="#fc4344" d="m538 637 7 2-1 1-7-1z" />
      <defs>
        <linearGradient
          id="gradient_3"
          x1="581"
          x2="603"
          y1="700"
          y2="690"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#f80000" />
          <stop offset="1" stopColor="#ff5656" />
        </linearGradient>
      </defs>
      <path
        fill="url(#gradient_3)"
        d="m580 666 2 3 3 4 3 4 1 1 2 2 2 2 2 1v1l2 1 2 2 1 1v2l1 3 1 2v4l2 3 2 1 4 1v9l-1 2-15 15-16-16v-6l1-6v-23z"
      />
      <path
        fill="#fb0f0c"
        d="m580 666 2 3 3 4 3 4-1-1-1-1-1-2v-1l-2-1-1-1v-1 1l-1 2v26l1 2v3l1 1 1 3 5 7 3 3 4 3q1 0 0 0h2v1h5l1-2 2-2 1-1 1-1 2-2-1 2-15 15-16-16v-6l1-6v-23z"
      />
      <path
        fill="#f30a07"
        d="m551 619 6 6 17 16 9 11 9 15 3 5 3 6-1 2v1l1 2h1v3l-2-1-2-1v-1l-2-1-2-2-2-2-1-1-3-4-3-4h1l-1-2q-2-1-2-3l-2 1-1-1-3-3-2-2-15-15-4-3h-4l-5-1 1-1-7-2 5-6 2-1 1-2 5-8z"
      />
      <path fill="#fb0f0c" d="m545 630 5 5h-1l4 4v1h-6l-2-1-7-2 5-6z" />
      <path fill="#fe8991" d="m545 630 5 5h-1l-6-4z" />
      <path
        fill="#fc4344"
        d="m550 635 2 1 6 3 5 2 6 3h1v1h-1l-7-3-1-1-6-2-3-2 2 3 8 7 6 7 8 8 1 1v1l-3-3-2-2-15-15-4-3h-4l-5-1 1-1 2 1h6v-1zm33 34 6 6 3 3 3 4h1v-1l1-2v-3l-1-1-1-2v-1l3 6-1 2v1l1 2h1v3l-2-1-2-1v-1l-2-1-2-2-2-2-1-1-3-4z"
      />
      <path fill="#fd6c71" d="m597 681 1 2h1v3l-2-1-2-1v-1h1z" />
      <path fill="#fe8991" d="m597 685 2-1v3z" />
      <path fill="#fc4344" d="M578 649v5l1 9-2 1-1-1v-1h1v1-15" />
      <path fill="#fc5556" d="m570 645 6 2 2 2h-1l-1-1z" />
      <path
        fill="#fad5db"
        d="m551 619 1 1 12 12 10 10 6 5 8 13 6 11 5 8 7 11 7 1c6 4 3 13-3 14h-1l-4-1-2-1-2-3v-4l-1-2-1-3v-2l-1-1-2-2 2 1v-3h-1l-1-2v-1l1-2-3-6-3-5-9-15-9-11-17-16z"
      />
      <path
        fill="#fd6c71"
        d="m601 682 1 4 3 4-3 5 1 4 1 3-2-3v-4l-1-2-1-3v-2l-1-1-2-2 2 1v-3z"
      />
      <path fill="#fe8991" d="M600 687h2v1l1 2q-1 1-3-2z" />
      <path fill="#feb7c0" d="m599 683 3 3v1h-2l-1-1z" />
      <path fill="#fd6c71" d="m598 678 3 4-2 1h-1l-1-2v-1z" />
      <path
        fill="#fc4344"
        d="m600 677 6 1q6 1 10 5 3 2 4 5l1 2 1 4 1 4q1 0 0 0h1l2-2v1l-15 16h-1v-8l1-1c6-1 9-10 3-14l-7-1z"
      />
      <path fill="#fd6c71" d="M610 709v-4z" />
      <path
        fill="#fc4344"
        d="m564 625-2-1-1-1h-1 2l-1-1h1v1l3 2h1l4 3 2 1 3 3 4 5 4 2 3 4h-2v-1l-6-5-1-1-3-3-4-3zm31 32v1l1 5v4l1 3h-1l1 1 1 2 1 1 1 2v2l-5-8v-9l-1-2zm-39-45q2 0 3 2l7 9h-1l-2-2-4-4-2-3z"
      />
      <path
        fill="#f92c2b"
        d="m594 654-1-2-2-3-2-4-1-2v-2l-2-2v-1l1 2 7 12zm-27-32 4 5 1 2-2-1-1-2z"
      />
      <path fill="#fd6c71" d="m595 653 1 2-1 3v-1z" />
      <path fill="#fc4344" d="m586 643 2 4 1 1h-1l-2-2-2-3z" />
      <path
        fill="#fb0f0c"
        d="M687 319h74l-15 17-39 42-6 6-1 1-7 8-1 1-1-3-1-2h-35q-1 5-6 6t-8-2h-1l-1-2v-1l-1-6v-1l1-1-2-2v-1l-3-4-2-2-1-1-1-1-5-6v-1l2-2 23-24 1-1 4-4 12-13 2-1z"
      />
      <path
        fill="#fb0f0c"
        d="M669 319h23v62l-1-1-9-11-7-7-3-3-4-3-5-6-13-12 1-1 4-4 12-13z"
      />
      <path
        fill="#f92c2b"
        d="m679 332 2 2 1-2 2-6 1-5v-2l1 2-1 1v4l-1 1v7l3 6-5 7-7 13-4-3-5-6-1-1 8-4q2 0 3-3z"
      />
      <path fill="#fb0f0c" d="m666 351 4-2 4-2-4 10z" />
      <path
        fill="#e4becd"
        d="m650 338 1 1 3 3 10 9 1 1 5 6 4 3v1l6 7 4 3 7 8v2l-1-1-9-11-7-7-3-3-4-3-5-6z"
      />
      <path fill="#fc4344" d="m686 367 3-2h1v-1h1v1l-3 2zl-2 1h-1z" />
      <path
        fill="#f92c2b"
        d="m650 338 13 12 5 6 4 3-2 3-3 6v1l-2 5-4 9v3l2 1h-8v-3q-2-7-9-7l-6 4-1 1-2-2v-1l-3-4-2-2-1-1-1-1-5-6v-1l2-2z"
      />
      <path
        fill="#fb0f0c"
        d="m650 338 13 12q-10 5-19 12l-3 2-7 7-2 2-1-1-1-1-5-6v-1l2-2z"
      />
      <defs>
        <linearGradient
          id="gradient_4"
          x1="664"
          x2="652"
          y1="365"
          y2="383"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#f70e0c" />
          <stop offset="1" stopColor="#fc4b4b" />
        </linearGradient>
      </defs>
      <path
        fill="url(#gradient_4)"
        d="m655 366 4-4 1 1 3 2h1l1 2 2 1v1l-2 5-4 9v3l2 1h-8v-3q-2-7-9-7l-6 4-1 1-2-2h1l1 1h1l1-2 3-2h3q2 0 0 0l1-2v-2 3h1l1-3 1-4z"
      />
      <path fill="#fb0f0c" d="m668 356 4 3-2 3-3 6-2-1-1-2h-1l-3-2-1-1z" />
      <path
        fill="#fc5556"
        d="M644 366h1l2 1 2-1h1l1 2v1l-1 4-1 3h-1v-3l2-3q-4-1-6-4"
      />
      <path
        fill="#fc4344"
        d="M641 364v1l-1 2-1 1-2 2-2 2-2 2-1-1 2-2zm3 2-1-1q0-2 2 0l1 1h1l1 1 1-1 1-1 1 2 1 1 2-1 1-1-4 3v-1l-1-2h-1l-2 1-2-1zm28-7 3 3 7 7 1 1v1l9 10-2 6h-27l-2-1v-3l4-9 2-5v-1z"
      />
      <path
        fill="#fb0f0c"
        d="m683 371 9 10-2 6h-21l-1-1h-3l1-1 2-1 9-8 5-4zm-9 6-4-2h-1l2-5 2-6 2-2 7 7 1 1-4 3-3 3z"
      />
      <path
        fill="#f92c2b"
        d="m672 359 3 3-2 2-2 6-2 5h1l4 2-2 1 1-1h-2l-2-2v-4l2-2v-3l1-1 1-2v-2h-2v1l-1 1-1 2v2l-2 2v-1z"
      />
      <path
        fill="#fad5db"
        d="M687 319h14-7v62l4 1 3 2-1 1-7 8-1 1-1-3-1-2h-35q-1 5-6 6t-8-2h-1l-1-2v-1l-1-6v-1l1-1 1-1 6-4q7 0 9 7v3h35l2-7v-61z"
      />
      <path
        fill="#fc4344"
        d="m694 359 2-5 2-7 1-2v-2l1-2v-2l1-3 3-16 1-1v2l-1 4v3l-2 5-1 4v2l-2 6-2 9-4 8z"
      />
      <path
        fill="#f30a07"
        d="m468 549 2 1q2 3 6 3h2l2-1 9 8 1 1 1 1 10 9 3 3 18 18 6 5 1 1 1 1 4 4 16 15-12 17-11 14-6 7-18-19-15-16-16-16-18-18-16-17 1-1 9-5 4-3 2-1 6-5h1l1-1z"
      />
      <path
        fill="#f92c2b"
        d="m526 600 2-1 1-1 1 1 4 4 16 15-7 10-1-1-3-2h1l1 1v-1l-2-3-2-5-7-10z"
      />
      <path
        fill="#fc5556"
        d="m468 549 2 1q2 3 6 3h2l2-1v7l1 4v12l1 2v2l-1 1v-7l-1-2v-8l-1-2v-2h-4q-5 0-9-3l-2-2h-1l-2 1 1-1z"
      />
      <path
        fill="#fc4344"
        d="m542 629-2-2-2-2-2-2-7-7-8-7-6-7-4-3-4-4q-3-2-3-7v-12h1v16l4 4 2 2 3 3 11 10 7 7 7 7 1 1 3 2 1 1zm-60-50v12l1 3v1q4 1 4 4-5 4-5-3v-10l-1-2zm-2-27 9 8 1 1-2-1-2-2-1-1-4 2v5-1l-1-4zm48 45 1 1-1 1-2 1h-1q-1-3 1-2zm-36 5-2-2q0-3 3-3l2 1q0 2-3 4"
      />
      <path fill="#fd6c71" d="m498 598 2-1 2 3 1 1 1 1h-1q-2-3-5-4" />
      <path
        fill="#f30a07"
        d="m519 525 6 4 1 1 3 5 3 4 5 6 6 6 2 3 1 2 5 12 2 3 11 20 1 3 1 2h1l-3 4-7 11-1 1-4 6-1 1v1l-5 8-1 2-2 1-5 6-1 2-9 11v1l-4 5 1-2 1-2 1-1 1-1 1-1v-1l1-1 1-1 1-2 1-1 1-2 1-1 2-2 1-2 1-1 1-1 4-5 1-2 2-1v-1l1-2 1-2 1-1q2-1 1-2l-4-4-1-1-3-3-2-2h-1l-1-1-3-3-1-2-1-1-2-1-2-2-1-1-1-1-2-2-1-1-1-1v-1l-11-10-7-7-2-2-1-1-15-14v-1l-7-6 2-4 7-2 13-4h1l7-3-1-1 1-1 1-3q1-5 7-7"
      />
      <path fill="#fb0f0c" d="M503 540v32l-1-1-15-14v-1l-7-6 2-4 7-2z" />
      <path
        fill="#fc4344"
        d="m483 546 7-2-1 1h-1v1l1 2v1l-1 3-1 2q-1 1 1 1v1l-7-6z"
      />
      <path fill="#fd6c71" d="M503 540v31l-1-1v-30" />
      <path
        fill="#feb7c0"
        d="m519 525 6 4 1 1 3 5 3 4h-2l-3-3v2q-3 4-7 5t-7-3l-1-2-1-1-1-1 1-1 1-3q1-5 7-7"
      />
      <path
        fill="#f1e3f4"
        d="m524 592 1 1 6 5 3 3 9 9 8 7 5-7 2-4 7-11v-1l1 2h1l-3 4-7 11-1 1-4 6-1 1v1l-5 8-1 2-2 1-5 6-1 2-9 11v1l-4 5 1-2 1-2 1-1 1-1 1-1v-1l1-1 1-1 1-2 1-1 1-2 1-1 2-2 1-2 1-1 1-1 4-5 1-2 2-1v-1l1-2 1-2 1-1q2-1 1-2l-4-4-1-1-3-3-2-2h-1l-1-1-3-3-1-2-1-1-2-1-2-2-1-1-1-1-2-2z"
      />
      <path
        fill="#fc4344"
        d="M512 573v-5l2-8 1-5 1-5 1-3v4l-1 3-1 4-2 8v8l2 6-1 1h-1l-7-7zm19 25v-1q4-5 7-1 0 3-4 4v1z"
      />
      <path fill="#fad5db" d="m531 539 5 6 6 6 2 3-7-7z" />
      <path
        fill="#fc4344"
        d="m517 548 2-3v23h-1v-17zm32 57 6 3v-1l2-1-2 4zm0 0q-2 0-2-3v-1l1 1zm-32-58v-3l1-1 1 2zm29 53q-3-2-3-5l1-3v-2l1 1q4 2 4 6z"
      />
      <path fill="#fb0f0c" d="M520 550v-5l1-1v2l-1 1v1l1-1 1-1 1-1-1 2z" />
      <path
        fill="#f1e3f4"
        d="M624 365v1l5 6 1 1 1 1 1 1 1 1 3 4v1l2 2-1 1-1-2-6-7-2-3z"
      />
    </svg>
  );
}

export default Logo;
