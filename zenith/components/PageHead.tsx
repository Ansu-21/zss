// The blue title band every inner page opens with.
export default function PageHead({ title, text, children, aside }: { title: string; text: string; children?: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <section className="on-blue overflow-hidden">
      <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-[1.6fr_1fr] lg:py-20">
        <div>
          <h1 className="h1 max-w-[18ch]">{title}</h1>
          <p className="lead mt-5 text-white/90">{text}</p>
          {children}
        </div>
        {aside}
      </div>
    </section>
  );
}
