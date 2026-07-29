import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
           <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 relative bg-white/10 rounded-lg p-1 flex items-center justify-center backdrop-blur-sm">
              <Image
                src="/logo-unair.png"
                alt="UNAIR Logo"
                fill
                className="object-contain p-1"
              />
            </div>
            <div className="w-10 h-10 relative bg-white/10 rounded-lg p-1 flex items-center justify-center backdrop-blur-sm">
              <Image
                src="/logo-kawisanyar.png"
                alt="Kawisanyar Logo"
                fill
                className="object-contain p-1"
              />
            </div>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-xl font-bold text-primary">Kawisanyar Smart</h1>
            <p className="text-sm text-muted-foreground">Herbal Corner</p>
          </div>
        </Link>
      </div>
    </header>
  );
}
