export default function PhoneFrame({ src, alt, className = "" }) {
  return (
    <span
      className={`block rounded-[1.3rem] bg-[#0b0b10] p-1.5 shadow-xl shadow-black/15 ring-1 ring-white/10 sm:rounded-[1.9rem] sm:p-2 ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        width="1206"
        height="2622"
        className="block h-auto w-full rounded-[0.95rem] sm:rounded-[1.4rem]"
      />
    </span>
  );
}
