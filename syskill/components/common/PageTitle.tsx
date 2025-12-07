interface Props {
  title: string;
  subtitle?: string;
}

export default function PageTitle({ title, subtitle }: Props) {
  return (
    <section className="mb-5">
      <h1 className="text-[30px] leading-tight font-semibold text-slate-900 mb-1.5">
        {title}
      </h1>

      {subtitle && (
        <p className="text-[15px] text-slate-600">
          {subtitle}
        </p>
      )}
    </section>
  );
}
