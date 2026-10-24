import Image from "next/image";
import Link from "next/link";
import { compileMDX } from "next-mdx-remote/rsc";
import type { ComponentPropsWithoutRef } from "react";

import { Heading } from "@/components/ui/Heading";

export const mdxComponents = {
  h1: (props: ComponentPropsWithoutRef<"h2">) => (
    <Heading
      level={2}
      className="text-ink mt-8 mb-4 text-3xl font-black"
      {...props}
    />
  ),
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <Heading
      level={2}
      className="border-ink/15 text-ink mt-10 mb-4 border-b-2 pb-2 text-2xl font-black tracking-tight sm:text-3xl"
      {...props}
    />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <Heading
      level={3}
      className="text-ink mt-6 mb-3 text-xl font-bold sm:text-2xl"
      {...props}
    />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p
      className="font-body text-ink/85 mb-4 text-base leading-relaxed sm:text-lg"
      {...props}
    />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className="font-body text-ink/85 mb-6 list-disc space-y-2 pl-6"
      {...props}
    />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className="font-body text-ink/85 mb-6 list-decimal space-y-2 pl-6"
      {...props}
    />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => (
    <li className="leading-relaxed" {...props} />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="border-maroon font-body text-ink/90 shadow-hard-xs my-6 rounded-r-lg border-l-4 bg-white/70 p-4 italic"
      {...props}
    />
  ),
  img: ({ src, alt }: ComponentPropsWithoutRef<"img">) => {
    if (!src || typeof src !== "string") return null;
    return (
      <span className="border-ink shadow-hard my-8 block overflow-hidden rounded-lg border-[2.5px] bg-white p-3">
        <Image
          src={src}
          alt={alt || "Case study visual illustration"}
          width={800}
          height={450}
          className="h-auto max-h-[420px] w-full rounded object-contain"
          sizes="(max-width: 768px) 100vw, 800px"
        />
      </span>
    );
  },
  a: ({ href, children, ...props }: ComponentPropsWithoutRef<"a">) => (
    <Link
      href={href || "#"}
      className="text-maroon hover:text-ink focus-visible:outline-ink font-bold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
      {...props}
    >
      {children}
    </Link>
  ),
};

interface MdxContentProps {
  source: string;
}

export async function MdxContent({ source }: MdxContentProps) {
  const { content } = await compileMDX({
    source,
    components: mdxComponents,
  });

  return <div className="font-body text-ink">{content}</div>;
}
