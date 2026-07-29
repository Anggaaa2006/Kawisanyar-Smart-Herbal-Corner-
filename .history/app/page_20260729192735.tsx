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
