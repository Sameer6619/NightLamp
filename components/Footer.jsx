export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-6 text-xs text-white/60 md:flex-row">
        <p>© {new Date().getFullYear()} NightLamp Studios. All rights reserved.</p>
        <p>Crafting atmospheric worlds for modern horror experiences.</p>
      </div>
    </footer>
  );
}
