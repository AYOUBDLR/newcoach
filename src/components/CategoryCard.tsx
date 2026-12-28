import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface CategoryCardProps {
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export function CategoryCard({
  title,
  subtitle,
  description,
  imageSrc,
  imageAlt,
}: CategoryCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="group flex flex-col border border-neutral-200 bg-white transition-transform duration-200 hover:-translate-y-0.5">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
        {!imageFailed ? (
          <img
            src={imageSrc}
            alt={imageAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-neutral-100 p-6 text-center text-neutral-500">
            <Sparkles className="h-8 w-8 stroke-[1.5]" aria-hidden="true" />
            <span className="font-display text-sm font-medium text-neutral-700">{title}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium tracking-wide text-neutral-500">{subtitle}</p>
        <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-black">
          {title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">{description}</p>
      </div>
    </article>
  );
}
