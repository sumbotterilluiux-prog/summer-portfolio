import { Fragment } from "react";

const PLATFORM_NAMES = /(iPadOS|iOS)/;

/** Keeps Apple's platform names in their own casing inside uppercase labels. */
export function DomainLabel({ children }: { children: string }) {
  return children.split(PLATFORM_NAMES).map((part, index) =>
    PLATFORM_NAMES.test(part) ? (
      <span key={index} className="normal-case">
        {part}
      </span>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    )
  );
}
