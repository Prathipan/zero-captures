import { useEffect, useMemo, useState } from "react";
import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import PhotoCard from "../components/PhotoCard";
export const loader = async () => {
  const mockPhotos = [
    { id: 1, title: 'Neon Nights', description: 'A cinematic street shot.', image_url: '/images/gallery_1.png', created_at: '2026-05-20', comment_count: 5 },
    { id: 2, title: 'Misty Forest', description: 'A beautiful cinematic landscape.', image_url: '/images/gallery_2.png', created_at: '2026-05-21', comment_count: 2 },
    { id: 3, title: 'Modern Architecture', description: 'Minimalist building structure.', image_url: '/images/gallery_3.png', created_at: '2026-05-22', comment_count: 8 },
    { id: 4, title: 'Neon Nights 2', description: 'Another cinematic street shot.', image_url: '/images/gallery_1.png', created_at: '2026-05-23', comment_count: 1 },
    { id: 5, title: 'Misty Forest 2', description: 'Another beautiful cinematic landscape.', image_url: '/images/gallery_2.png', created_at: '2026-05-24', comment_count: 3 },
    { id: 6, title: 'Modern Architecture 2', description: 'Another minimalist building structure.', image_url: '/images/gallery_3.png', created_at: '2026-05-25', comment_count: 12 },
    { id: 7, title: 'Neon Nights 3', description: 'A cinematic street shot.', image_url: '/images/gallery_1.png', created_at: '2026-05-26', comment_count: 0 },
    { id: 8, title: 'Misty Forest 3', description: 'A beautiful cinematic landscape.', image_url: '/images/gallery_2.png', created_at: '2026-05-27', comment_count: 4 },
  ];

  return json({ photos: mockPhotos });
};

export default function Gallery() {
  const { photos } = useLoaderData();
  const [itemsToShow, setItemsToShow] = useState(6);
  const visiblePhotos = useMemo(() => photos.slice(0, itemsToShow), [photos, itemsToShow]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 260) {
        setItemsToShow((count) => Math.min(count + 3, photos.length));
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [photos.length]);

  return (
    <div className="min-h-screen bg-bg text-white">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-16 sm:px-10">
        <section className="space-y-4 pb-12">
          <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Gallery</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Selected frames from the archives</h1>
          <p className="max-w-2xl text-slate-300">
            Each image is curated with a focus on mood, light, and movement. Scroll down to reveal more inspiring captures.
          </p>
        </section>

        <section className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {visiblePhotos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <PhotoCard photo={photo} />
            </motion.div>
          ))}
        </section>

        {itemsToShow < photos.length ? (
          <div className="mt-14 flex items-center justify-center text-slate-400">
            <span className="rounded-full border border-white/10 bg-white/5 px-5 py-3">Scrolling loads more...</span>
          </div>
        ) : (
          <div className="mt-14 flex items-center justify-center text-slate-400">
            <span className="rounded-full border border-white/10 bg-white/5 px-5 py-3">All photos revealed.</span>
          </div>
        )}
      </main>
    </div>
  );
}
