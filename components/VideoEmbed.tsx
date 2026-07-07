"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

type VideoEmbedProps = {
  /** ID del video de YouTube, p. ej. "rqglnT0SOJ4". */
  videoId: string;
  title: string;
  /** Segundo en el que debe comenzar la reproducción. */
  start?: number;
  className?: string;
};

/**
 * Embed liviano de YouTube: muestra la miniatura con un botón de
 * reproducción y solo carga el iframe cuando el usuario hace clic.
 * Así la página no descarga el reproductor de YouTube de entrada.
 */
export default function VideoEmbed({ videoId, title, start, className = "" }: VideoEmbedProps) {
  const [playing, setPlaying] = useState(false);

  const src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0${
    start ? `&start=${start}` : ""
  }`;

  return (
    <div className={`relative aspect-video overflow-hidden rounded-lg bg-ink ${className}`}>
      {playing ? (
        <iframe
          src={src}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Reproducir video: ${title}`}
          className="group absolute inset-0 h-full w-full cursor-pointer"
        >
          <Image
            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            alt={title}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-ink/30 transition-colors group-hover:bg-ink/20" aria-hidden="true" />
          <span
            className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary shadow-lg transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20"
            aria-hidden="true"
          >
            <Play className="ml-1 h-7 w-7 fill-white text-white sm:h-9 sm:w-9" />
          </span>
        </button>
      )}
    </div>
  );
}
