export default function Card({ as = "div", className = "", children }) {
  const Tag = as;

  return (
    <Tag
      className={`rounded-xl border border-line bg-surface ${className}`}
    >
      {children}
    </Tag>
  );
}
