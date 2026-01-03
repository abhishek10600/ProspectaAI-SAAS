import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 wrapper">
      <div className="container mx-auto flex h-14 items-center justify-between text-sm text-muted-foreground">
        <span>© {new Date().getFullYear()} Prospecta AI</span>
        <span>Built for speed</span>
      </div>
    </footer>
  );
};

export default Footer;
