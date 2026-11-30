function About() {
  return (
    <section className="border-y border-line bg-white/50" id="about">
      <div className="mx-auto grid w-full max-w-7xl gap-6 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 lg:px-16 lg:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-cobalt">
          Sedikit tentang saya
        </p>
        <div>
          <h2 className="max-w-3xl font-display text-3xl font-medium leading-tight text-ink sm:text-4xl">
            Rasa ingin tahu membawa saya dari baris kode ke solusi yang
            benar-benar dipakai orang.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted">
            Selama kuliah dan mengerjakan proyek, saya belajar mengurai masalah,
            menguji ide, dan bekerja bersama tim. Saya senang memperluas
            kemampuan dari fondasi ilmu komputer hingga produk yang dekat dengan
            kebutuhan penggunanya.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
