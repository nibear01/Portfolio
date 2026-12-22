const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-night">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-2 border-t border-ink/10 px-6 py-6 text-sm text-ink-2 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <p className="tabular-nums">© {year} Naved Abrar Nibir, Dhaka</p>
        <a href="#top" className="inline-flex min-h-11 items-center transition-colors duration-150 hover:text-ink">
          Back to top
        </a>
      </div>
    </footer>
  );
};

export default Footer;
