import { useState, useRef } from "react";

interface Props {
  images: string[];
  alt: string;
}

export default function ImageGallery({ images, alt }: Props) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [cursor, setCursor] = useState({ x: 50, y: 50 });
  const imgRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!imgRef.current) return;
    const rect = imgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursor({ x, y });
  };

  return (
    <>
      <div className="flex flex-col-reverse md:flex-row gap-4">
        <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-y-auto shrink-0">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-16 h-20 md:w-20 md:h-24 shrink-0 rounded-md overflow-hidden border-2 transition-colors ${
                i === active ? "border-brand" : "border-transparent hover:border-border"
              }`}
            >
              <img src={src} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        <div
          ref={imgRef}
          className="relative flex-1 aspect-[4/5] bg-surface rounded-lg overflow-hidden cursor-crosshair"
          onMouseEnter={() => setZoomed(true)}
          onMouseLeave={() => setZoomed(false)}
          onMouseMove={handleMouseMove}
          onClick={() => setFullscreen(true)}
        >
          <img
            src={images[active]}
            alt={alt}
            className="w-full h-full object-cover"
            style={
              zoomed
                ? {
                    transform: "scale(1.8)",
                    transformOrigin: `${cursor.x}% ${cursor.y}%`,
                    transition: "none",
                  }
                : { transition: "transform 0.3s" }
            }
          />
        </div>
      </div>

      {fullscreen && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setFullscreen(false)}
        >
          <button
            onClick={() => setFullscreen(false)}
            className="absolute top-4 right-4 text-white/70 hover:text-white"
            aria-label="Close"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img
            src={images[active]}
            alt={alt}
            className="max-w-full max-h-full object-contain"
          />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
            {images.map((src, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setActive(i); }}
                className={`w-14 h-16 rounded overflow-hidden border-2 ${
                  i === active ? "border-white" : "border-transparent"
                }`}
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
