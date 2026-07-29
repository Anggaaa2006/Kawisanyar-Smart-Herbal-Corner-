import Link from 'next/link';
import Image from 'next/image';
import { Plant } from '@/lib/plants';

interface PlantCardProps {
  plant: Plant;
}

export default function PlantCard({ plant }: PlantCardProps) {
  const benefits = plant.benefits.split(',').slice(0, 3).map(b => b.trim());

  return (
    <Link href={`/plants/${plant.id}`}>
      <div className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-xl hover:border-primary/30 transition-all duration-300 cursor-pointer h-full flex flex-col group">
        <div className="relative h-56 w-full bg-muted overflow-hidden">
          <Image
            src={`/plants/${plant.id}.png`}
            alt={plant.commonName}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        
        <div className="p-5 flex-1 flex flex-col">
          <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">{plant.commonName}</h3>
          <p className="text-sm text-muted-foreground italic mb-3 font-medium">{plant.scientificName}</p>
          <p className="text-xs text-primary/70 font-semibold mb-3 uppercase tracking-wide">{plant.family}</p>
          
          <div className="mb-4 flex-1">
            <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">{plant.description.substring(0, 90)}...</p>
          </div>

          <div className="flex flex-wrap gap-2 mt-auto">
            {benefits.map((benefit, idx) => (
              <span key={idx} className="inline-block bg-gradient-to-r from-primary/10 to-accent/10 text-primary text-xs px-3 py-1.5 rounded-full font-medium border border-primary/20">
                {benefit.substring(0, 18)}{benefit.length > 18 ? '...' : ''}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
