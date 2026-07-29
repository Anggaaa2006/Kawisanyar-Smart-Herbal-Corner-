import Image from 'next/image';
import Link from 'next/link';
import { getPlant, plants } from '@/lib/plants';
import { notFound } from 'next/navigation';

interface PlantPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return plants.map((plant) => ({
    id: plant.id,
  }));
}

export async function generateMetadata(props: PlantPageProps) {
  const params = await props.params;
  const plant = getPlant(params.id);

  if (!plant) {
    return {
      title: 'Tanaman Tidak Ditemukan',
    };
  }

  return {
    title: `${plant.commonName} - Kawisanyar Smart Herbal Corner`,
    description: plant.description.substring(0, 160),
  };
}

export default async function PlantPage(props: PlantPageProps) {
  const params = await props.params;
  const plant = getPlant(params.id);

  if (!plant) {
    notFound();
  }

  const benefits = plant.benefits.split(',').map((b) => b.trim());

  return (
    <main className="min-h-screen bg-background">
      {/* Back Button */}
      <div className="sticky top-16 z-40 bg-background/80 backdrop-blur border-b border-border">
        <div className="max-w-5xl mx-auto px-4 py-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
          >
            ← Kembali ke Koleksi
          </Link>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Image */}
          <div className="relative h-96 rounded-lg overflow-hidden bg-muted border border-border">
            <Image
              src={`/plants/${plant.id}.png`}
              alt={plant.commonName}
              fill
              className="object-cover"
            />
          </div>

          {/* Plant Info */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl font-bold text-foreground mb-2">{plant.commonName}</h1>
            <p className="text-lg text-primary font-semibold italic mb-4">{plant.scientificName}</p>
            <div className="mb-6">
              <p className="text-sm text-muted-foreground mb-1">Keluarga (Famili)</p>
              <p className="text-lg font-medium text-foreground">{plant.family}</p>
            </div>

            {/* Benefits Pills */}
            <div className="mb-6">
              <p className="text-sm text-muted-foreground mb-3 font-medium">Manfaat Utama</p>
              <div className="flex flex-wrap gap-2">
                {benefits.slice(0, 5).map((benefit, idx) => (
                  <span
                    key={idx}
                    className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {benefit}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-3">Deskripsi</h2>
          <p className="text-foreground/80 leading-relaxed">{plant.description}</p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Manfaat */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
              <span className="w-1 h-6 bg-primary rounded"></span>
              Manfaat
            </h3>
            <p className="text-foreground/80 whitespace-pre-wrap">{plant.benefits}</p>
          </div>

          {/* Bagian yang Dimanfaatkan */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
              <span className="w-1 h-6 bg-primary rounded"></span>
              Bagian yang Dimanfaatkan
            </h3>
            <p className="text-foreground/80 whitespace-pre-wrap">{plant.usedParts}</p>
          </div>

          {/* Cara Pengolahan */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
              <span className="w-1 h-6 bg-primary rounded"></span>
              Cara Pengolahan
            </h3>
            <p className="text-foreground/80 whitespace-pre-wrap">{plant.processing}</p>
          </div>

          {/* Masa Panen */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
              <span className="w-1 h-6 bg-primary rounded"></span>
              Masa Panen
            </h3>
            <p className="text-foreground/80 whitespace-pre-wrap">{plant.harvest}</p>
          </div>
        </div>

        {/* Cara Budidaya */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
            <span className="w-1 h-6 bg-primary rounded"></span>
            Cara Budidaya
          </h3>
          <p className="text-foreground/80 whitespace-pre-wrap">{plant.cultivation}</p>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center py-8 border-t border-border">
          <Link
            href="/"
            className="px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/80 transition-colors"
          >
            ← Kembali
          </Link>
          <p className="text-sm text-muted-foreground">
            Tanaman {plants.findIndex((p) => p.id === plant.id) + 1} dari {plants.length}
          </p>
        </div>
      </div>
    </main>
  );
}
