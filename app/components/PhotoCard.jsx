import { useState } from "react";

export default function PhotoCard({ photo }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-950/70 shadow-xl transition duration-500 hover:-translate-y-1 hover:shadow-neon">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-90 transition duration-500 group-hover:opacity-0" />
        <img
          src={photo.image_url}
          alt={photo.title}
          loading="lazy"
          className="h-96 w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="space-y-3 p-6">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
          <span>{photo.created_at.slice(0, 10)}</span>
          <span>{photo.comment_count} comments</span>
        </div>
        <h3 className="text-xl font-semibold text-white">{photo.title}</h3>
        <p className="text-slate-300">{photo.description}</p>
      </div>
    </article>
  );
}
