import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { SUBSCRIBE_URL } from "../siteConfig"

export default (() => {
  const SupportBlock: QuartzComponent = ({ displayClass }: QuartzComponentProps) => {
    return (
      <div class={`support-block ${displayClass ?? ""}`}>
        <div class="support-row">
          <a class="support-subscribe" href={SUBSCRIBE_URL} target="_blank" rel="noopener">
            Subscribe to True Wealth
          </a>
        </div>
        <p class="support-note">
          For general information and education, not personal financial advice. See{" "}
          <a href="/about">About this wiki</a>.
        </p>
      </div>
    )
  }
  SupportBlock.css = `
.support-block {
  margin: 2rem 0 0 0;
  padding: 1rem 1.1rem;
  border: 1px solid var(--lightgray);
  border-radius: 8px;
  font-size: 0.92rem;
}
.support-block .support-row { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 0.75rem; }
.support-block a.support-subscribe {
  background: var(--secondary); color: #fff; font-weight: 700; padding: 0.55rem 1.1rem;
  border-radius: 6px; text-decoration: none;
}
.support-block .support-note { color: var(--darkgray); margin-bottom: 0; }
`
  return SupportBlock
}) satisfies QuartzComponentConstructor
