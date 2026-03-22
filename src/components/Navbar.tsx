'use client';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="مساعد الباحث"
              className="w-10 h-10 object-contain rounded-lg"
            />
            <div>
              <h1 className="text-lg font-bold gradient-text">مساعد الباحث</h1>
              <p className="text-xs text-muted-foreground">أداة البحث العلمي الذكية</p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
