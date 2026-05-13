export const MadeWithDyad = () => {
  return (
    <div className="p-4 text-center">
      <a
        href="https://www.dyad.sh/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1.5"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
        Made with Dyad
      </a>
    </div>
  );
};