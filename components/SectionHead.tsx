export function SectionHead({
  index,
  id,
  title,
  text,
}: {
  index: string;
  id: string;
  title: string;
  text: string;
}) {
  return (
    <header className="section-head">
      <p className="num">{index}</p>
      <div>
        <h2 id={id}>{title}</h2>
        <p>{text}</p>
      </div>
    </header>
  );
}
