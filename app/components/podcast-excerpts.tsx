"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { podcast, podcastVideoId, watchPath } from "../profile";

const excerpts = [
  {
    start: 291, end: 317, time: "4:51",
    title: "Choose the problem before the tool",
    description: "Define the operating problem and how you will measure it before investing in AI."
  },
  {
    start: 605, end: 644, time: "10:05",
    title: "Connect evidence to the asset",
    description: "Bring inspection and reliability teams back to the same asset history before a decision is due."
  },
  {
    start: 784, end: 841, time: "13:04",
    title: "Keep the decision with people",
    description: "Give reviewers the data and rationale behind an AI recommendation so they can judge it."
  },
  {
    start: 927, end: 962, time: "15:27",
    title: "Prove value on one use case",
    description: "Measure the result of one change, then use the evidence to decide whether to expand."
  }
] as const;

export function PodcastExcerpts({ fullVideo = false }: { fullVideo?: boolean }) {
  const [selected, setSelected] = useState<number | null>(null);
  const player = useRef<HTMLDivElement>(null);
  const excerpt = selected === null ? undefined : excerpts[selected];

  function selectClip(index: number) {
    setSelected(index);
    player.current?.focus({ preventScroll: true });
    player.current?.scrollIntoView({ block: "nearest" });
  }

  return (
    <section className="podcast-feature" id="podcast" aria-labelledby="podcast-title">
      <header className="podcast-heading">
        <p className="kicker">The intelliSPEC Podcast · EPC Conference, Houston</p>
        {fullVideo
          ? <h1 id="podcast-title">Beyond the AI hype</h1>
          : <h3 id="podcast-title">Beyond the AI hype</h3>}
        <p>Kash Mohammed on how better data leads to better asset decisions.</p>
      </header>
      <div className="podcast-layout">
        <div className="podcast-viewer">
          <div className="podcast-player" ref={player} tabIndex={-1} aria-label={excerpt?.title ?? "Podcast video"}>
            {excerpt || fullVideo ? (
              <iframe
                key={excerpt?.start ?? "full-video"}
                src={`https://www.youtube-nocookie.com/embed/${podcastVideoId}?playsinline=1&cc_load_policy=1&rel=0${excerpt ? `&start=${excerpt.start}&end=${excerpt.end}&autoplay=1` : ""}`}
                title={excerpt?.title ?? "Beyond the AI Hype: Smarter Asset Decisions Start with Better Data"}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : (
              <a href={`${podcast}&t=${excerpts[0].start}s`} className="podcast-poster" onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                selectClip(0);
              }}>
                <Image src="/assets/podcast-poster.webp" alt="" width={480} height={360} />
                <span><span aria-hidden="true">▶</span> Play the first excerpt</span>
              </a>
            )}
          </div>
          <div className="podcast-source">
            {excerpt && <a href={`${podcast}&t=${excerpt.start}s`}>Open this moment on YouTube ↗</a>}
            {!fullVideo && <a href={watchPath}>Interview and takeaways ↗</a>}
            <a href={podcast}>Full interview on YouTube ↗</a>
          </div>
        </div>
        <ol className="podcast-clips" aria-label="Interview excerpts">
          {excerpts.map(({ title, description, time, start }, index) => (
            <li key={start}>
              <a href={`${podcast}&t=${start}s`} aria-current={selected === index ? "true" : undefined}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  selectClip(index);
                }}>
                <span className="podcast-time">{time}</span>
                <span><strong>{title}</strong><span>{description}</span></span>
                <span className="podcast-play" aria-hidden="true">▶</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
