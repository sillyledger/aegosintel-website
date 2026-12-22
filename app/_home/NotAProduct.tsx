export function NotAProduct() {
  return (
    <section className="mx-auto w-full max-w-[1180px] px-5 pb-12 pt-24 text-center sm:px-8">
      <h2 className="font-heading text-[34px] font-semibold leading-[1.1] tracking-[-0.04em]">
        aegos is not a product.
      </h2>
      <p className="mx-auto mt-4 max-w-[520px] text-[17px] leading-[1.55] text-ink-2">
        {"You can't buy it or sign up for it. I'm building it for my own work, and I'll write about how it goes on "}
        <a href="https://www.point7.be" className="text-ink underline underline-offset-4">
          Point7
        </a>
        .
      </p>
    </section>
  );
}
