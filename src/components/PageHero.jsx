export function PageHero({ image, imageAlt = "Page hero background image", children, accent = "right" }) {
  const accentPosition =
    accent === "left"
      ? "-left-32 -bottom-32"
      : accent === "center"
        ? "left-1/2 -top-32 -translate-x-1/2"
        : "-right-32 -top-32";

  return (
    <section className="relative overflow-hidden bg-brand-dark pb-20 pt-28 text-white">
      {image && (
        <div className="absolute inset-0">
          <img
            src={image}
            alt={imageAlt}
            className="h-full w-full object-cover"
            style={{ animation: "kenBurns 16s ease-in-out alternate infinite" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F1115]/70 via-[#0F1115]/60 to-[#0F1115]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1115]/85 via-transparent to-[#0F1115]/30" />
        </div>
      )}
      {!image && (
        <div className="absolute inset-0 bg-brand-dark" />
      )}
      <div
        className={`pointer-events-none absolute z-[1] h-96 w-96 rounded-full bg-brand-orange/5 blur-3xl ${accentPosition}`}
      />
      <div className="section-shell relative z-10">{children}</div>
    </section>
  );
}
