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
       <section className="bg-gradient-to-b from-primary/8 via-accent/5 to-background py-16 px-4 sm:py-20">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-4">
            <span className="text-sm font-bold text-primary uppercase tracking-widest">Jelajahi Koleksi Kami</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 leading-tight">
            Tanaman Obat Keluarga <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">(TOGA)</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Kawisanyar Smart Herbal Corner merupakan platform digital yang menyediakan informasi mengenai berbagai jenis Tanaman Obat Keluarga (TOGA) yang terdapat di kebun TOGA Kelurahan Kawisanyar. Laman ini hadir sebagai sarana edukasi yang bertujuan meningkatkan pengetahuan pengunjung melalui penyediaan informasi tanaman yang lengkap  dan mudah diakses. Jelajahi koleksi tanaman melalui laman ini atau cukup pindai QR Code pada setiap tanaman di kebun TOGA Kelurahan Kawisanyar untuk mengakses informasi lengkapnya secara instan.

</p>
        </div>
      </section>
      {/* Plants Grid */}
      <section className="py-16 px-4 sm:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {plants.map((plant) => (
              <PlantCard key={plant.id} plant={plant} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-primary/10 to-accent/10 border-t border-border py-12 px-4 mt-20">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm font-semibold text-foreground mb-2">
            Copyright © 2026 BBK 8 UNAIR, Kelurahan Kawisanyar
          </p>
          <p className="text-xs text-muted-foreground">
            Kecamatan Kebomas, Kabupaten Gresik | Platform edukasi digital untuk pengetahuan tanaman obat tradisional
          </p>
        </div>
      </footer>
    </main>
  );
}
