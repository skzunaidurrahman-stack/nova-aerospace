type Props = {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
};

export default function SectionTitle({
  eyebrow,
  title,
  highlight,
  description,
}: Props) {
  return (
    <div className="mx-auto mb-20 max-w-3xl text-center">
      <p className="text-sm uppercase tracking-[0.45em] text-cyan-400">
        {eyebrow}
      </p>

      <h2 className="mt-6 text-5xl font-black text-white md:text-7xl">
        {title}

        {highlight && (
          <span className="block text-cyan-400">
            {highlight}
          </span>
        )}
      </h2>

      {description && (
        <p className="mt-8 text-lg leading-8 text-slate-400">
          {description}
        </p>
      )}
    </div>
  );
}