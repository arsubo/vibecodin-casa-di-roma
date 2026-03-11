import { galleryImages } from "@/lib/data";

export default function Gallery() {
  return (
    <section className="py-24 px-6 md:px-20" id="gallery">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-primary text-sm font-bold uppercase tracking-widest mb-2">Visuals</h2>
          <h3 className="text-4xl font-bold text-white">The Ambiance</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryImages.map((image) => (
            <div key={image.id} className={`rounded-xl overflow-hidden relative group ${image.className || ''}`}>
              <img 
                alt={image.alt} 
                className="w-full h-full object-cover transition duration-700 group-hover:scale-105" 
                src={image.src}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
