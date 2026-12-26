/*
 * Black and white only, so link state is shown with underlines, as in the portfolio:
 * - inlineLink: links inside text, always underlined
 * - quietLink: nav and list links, dotted on hover, solid on the current page
 */
export const inlineLink = "underline underline-offset-4 hover:decoration-2";

export const quietLink =
  "underline-offset-4 decoration-dotted hover:underline aria-[current=page]:underline aria-[current=page]:decoration-solid";
