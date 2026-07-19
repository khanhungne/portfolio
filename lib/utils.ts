export const cn = (
  ...classes: Array<string | false | null | undefined>
): string => classes.filter(Boolean).join(" ");

export const isExternalHref = (href: string): boolean =>
  href.startsWith("http://") || href.startsWith("https://");
