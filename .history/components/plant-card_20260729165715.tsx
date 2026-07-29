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
      <div className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg hover:border-primary transition-all duration-300 cursor-pointer h-full flex flex-col">
        <div className="relative h-48 w-full bg-muted">
          <Image
            src={`/plants/${plant.id}.png`}
            alt={plant.commonName}
            fill
            className="object-cover"
          />
        </div>
        
        <div className="p-4 flex-1 flex flex-col">
          <h3 className="text-lg font-bold text-foreground mb-1">{plant.commonName}</h3>
          <p className="text-sm text-muted-foreground italic mb-3">{plant.scientificName}</p>
          <p className="text-xs text-primary font-medium mb-3">{plant.family}</p>
          
          <div className="mb-3 flex-1">
            <p className="text-xs text-muted-foreground line-clamp-2">{plant.description.substring(0, 80)}...</p>
          </div>

          <div className="flex flex-wrap gap-1 mt-auto">
            {benefits.map((benefit, idx) => (
              <span key={idx} className="inline-block bg-primary/10 text-primary text-xs px-2 py-1 rounded">
                {benefit.substring(0, 15)}{benefit.length > 15 ? '...' : ''}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
