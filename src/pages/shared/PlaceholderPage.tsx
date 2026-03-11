type PlaceholderPageProps = {
  title: string;
  description: string;
};

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <section className="placeholder-page">
      <div className="section-header">
        <p className="section-kicker">模块预留</p>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </section>
  );
}
