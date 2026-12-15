/**
 * Link that opens off-site URLs in a new tab and says so to screen-reader
 * users, so leaving the portfolio is never a surprise.
 */
export default function ExternalLink({ href, children, ...rest }) {
  const external = /^https?:\/\//.test(href);
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
