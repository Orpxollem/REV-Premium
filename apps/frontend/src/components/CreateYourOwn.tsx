'use client';

const CreateYourOwn = () => {
  return (
    <section className="bg-[#4C0519] py-24 my-16 text-center relative overflow-hidden">
        <h2 className="text-6xl font-serif text-[#00FFD1] drop-shadow-[0_0_15px_rgba(0,255,209,0.7)] mb-4">
          Make your own Perfume.
        </h2>
        <p className="text-white uppercase tracking-[0.5em] text-[10px] font-light">Let your smell be unforgettable.</p>
        <div className="flex justify-center gap-4 mt-12">
          {['Royal', 'Noble', 'Elegance'].map(tier => (
            <button key={tier} className="px-10 py-3 border border-white/20 text-white text-[10px] uppercase tracking-widest hover:bg-white hover:text-[#4C0519] transition-all">
              {tier}
            </button>
          ))}
        </div>
      </section>
  );
};

export default CreateYourOwn;
