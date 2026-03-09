export default function Footer() {
  return (
    <footer className="border-t border-foreground/10">
      <div className="max-w-3xl mx-auto px-6 py-6 text-sm text-foreground/40">
        &copy; {new Date().getFullYear()} Seth Bossingham
      </div>
    </footer>
  );
}
