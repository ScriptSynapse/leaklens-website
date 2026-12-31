import { site } from '../config/site'
import { GitHubButton, StoreButton } from './ui'

export function FinalCTA() {
  return (
    <section aria-labelledby="final-title" className="bg-accent text-ink">
      <div className="shell py-20 sm:py-28">
        <h2
          id="final-title"
          className="max-w-[14ch] text-[clamp(2.8rem,8.5vw,6.75rem)] leading-[0.93] tracking-[-0.05em]"
        >
          Know where your secrets have been.
        </h2>
        <div className="mt-10 grid items-end gap-x-16 gap-y-9 lg:grid-cols-[1fr_auto]">
          <div className="max-w-[36rem] text-[1.2rem] leading-relaxed">
            <p>Take control of credential exposure across your projects and Git repositories.</p>
            <p className="mt-2 font-semibold">{site.brandStatement}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <StoreButton inverted>Download LEAKLENS</StoreButton>
            <GitHubButton inverted>Explore GitHub</GitHubButton>
          </div>
        </div>
      </div>
    </section>
  )
}
