/**
 * Slides each page in with plain CSS. Keep content visible in the server HTML: starting at
 * opacity 0 from JS leaves the page blank until every script has downloaded and hydrated.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
