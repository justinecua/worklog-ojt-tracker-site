import Card from "../Card";

export default function FeatureRow({ title, desc, children }) {
  return (
    <div className="grid items-start gap-8 border-t border-line py-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
      <div>
        <h3 className="text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl">
          {title}
        </h3>
        <p className="mt-3 max-w-md text-base leading-7 text-muted">{desc}</p>
      </div>
      <div data-reveal="">
        <Card className="p-5 sm:p-7">{children}</Card>
      </div>
    </div>
  );
}
