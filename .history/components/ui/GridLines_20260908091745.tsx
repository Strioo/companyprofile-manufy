export function GridLines({ columns = 6 }: { columns?: number }) {
  return (
    <div className="grid-lines" aria-hidden="true">
      {Array.from({ length: columns }, (_, index) => (
        <span key={index} />
      ))}
    </div>
  );
}
