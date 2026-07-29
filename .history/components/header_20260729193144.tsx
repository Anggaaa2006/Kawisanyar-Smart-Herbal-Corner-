import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background border-b-2 border-muted shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-4 group">
          <div className="flex items-center gap-2.5">
            <div className="w-12 h-12 relative bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-2 flex items-center justify-center border border-primary/20 group-hover:border-primary/40 transition-colors">
              <Image
                src="/logo-unair.png"
                alt="UNAIR Logo"
                fill
                className="object-contain p-2"
              />
            </div>
            <div className="w-12 h-12 relative bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-2 flex items-center justify-center border border-primary/20 group-hover:border-primary/40 transition-colors">
              <Image
                src="/logo-kawisanyar.png"
                alt="Kawisanyar Logo"
                fill
                className="object-contain p-2"
              />
            </div>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Kawisanyar Smart</h1>
            <p className="text-sm font-medium text-muted-foreground">Herbal Corner</p>
          </div>
        </Link>
      </div>
    </header>
  );
}
