import PlantCard from '@/components/plant-card';
import { plants } from '@/lib/plants';

export const metadata = {
  title: 'Kawisanyar Smart Herbal Corner',
  description: 'Jelajahi koleksi Tanaman Obat Keluarga (TOGA) dari Kelurahan Kawisanyar',
};

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Koleksi Tanaman Obat Keluarga
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Jelajahi lebih dari 15 jenis tanaman obat tradisional dari kebun TOGA Kelurahan Kawisanyar. 
            Pelajari manfaat, cara budidaya, dan pengolahan setiap tanaman untuk kesehatan keluarga Anda.
          </p>
        </div>
      </section>

      {/* Plants Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {plants.map((plant) => (
              <PlantCard key={plant.id} plant={plant} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-8 px-4 mt-12">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm mb-2">
            Copyright © 2026 BBK 8 UNAIR, Kelurahan Kawisanyar, Kecamatan Kebomas, Kabupaten Gresik.
          </p>
          <p className="text-xs text-secondary-foreground/70">
            Platform edukasi digital TOGA untuk meningkatkan pengetahuan tentang tanaman obat tradisional.
          </p>
        </div>
      </footer>
    </main>
  );
}
