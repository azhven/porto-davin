import { Cpu, Database, FileSpreadsheet, Layers, Radio, Terminal } from "lucide-react";

interface TechLogoProps {
  name: string;
  className?: string;
}

export function TechLogo({ name, className = "h-5 w-5" }: TechLogoProps) {
  const lower = name.toLowerCase();

  if (lower === "c") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 3.2c2.9 0 5.3 1.8 6.2 4.3l-2.6 1.1C15 9.1 13.6 8 12 8c-2.2 0-4 1.8-4 4s1.8 4 4 4c1.6 0 3-1 3.6-2.5l2.6 1.1c-.9 2.5-3.3 4.2-6.2 4.2-3.7 0-6.8-3-6.8-6.8S8.3 5.2 12 5.2z" />
      </svg>
    );
  }

  if (lower.startsWith("c++")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm-1.5 14.2c-2.5 0-4.5-1.9-4.5-4.2s2-4.2 4.5-4.2c1.7 0 3.2.9 3.9 2.2l-1.9 1c-.4-.7-1.1-1.2-2-1.2-1.3 0-2.3 1-2.3 2.2s1 2.2 2.3 2.2c.9 0 1.6-.5 2-1.2l1.9 1c-.7 1.3-2.2 2.2-3.9 2.2zm5.2-3.5h-1v1h-1v-1h-1v-1h1v-1h1v1h1v1zm3.5 0h-1v1h-1v-1h-1v-1h1v-1h1v1h1v1z" />
      </svg>
    );
  }

  if (lower.includes("python")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M11.9 2C8.3 2 8.5 3.6 8.5 3.6v1.7h3.5v.5H6.1S3 5.4 3 9.2s2.7 3.7 2.7 3.7h1.6v-1.8s-.1-2.7 2.7-2.7h4.6s2.6 0 2.6-2.5V4.4S17.6 2 11.9 2zm-2 1.4a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4zM12.1 22c3.6 0 3.4-1.6 3.4-1.6v-1.7H12v-.5h5.9s3.1.4 3.1-3.4-2.7-3.7-2.7-3.7h-1.6v1.8s.1 2.7-2.7 2.7H9.4s-2.6 0-2.6 2.5v1.5S6.4 22 12.1 22zm2-1.4a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4z" />
      </svg>
    );
  }

  if (lower.includes("typescript")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M3 3h18v18H3V3zm10.7 13.7v1.8c.5.3 1.2.5 2.1.5 1.8 0 3-.9 3-2.4 0-1.3-.8-1.9-2.2-2.5l-.6-.2c-.7-.3-1-.5-1-1 0-.4.4-.7 1-.7.7 0 1.3.2 1.8.5v-1.7c-.5-.2-1.1-.4-1.9-.4-1.7 0-2.8.9-2.8 2.3 0 1.2.7 1.9 2 2.4l.6.3c.8.3 1.1.6 1.1 1.1 0 .5-.5.8-1.2.8-.8 0-1.5-.3-1.9-.6zm-4.1-4.8h2V10H5.5v1.9h2V19h2.1v-7.1z" />
      </svg>
    );
  }

  if (lower.includes("next.js")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 6.8 17.3L9.9 7.8H8.2v8.4h1.6V10l7.9 10.2A10 10 0 0 0 12 2zm3.5 11.4l1.6 2V7.8h-1.6v5.6z" />
      </svg>
    );
  }

  if (lower.includes("react")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    );
  }

  if (lower.includes("tailwind")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9 1 2 2 4.3 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-.9-1-2-2-4.3-2zm-5 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9 1 2 2 4.3 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-.9-1-2-2-4.3-2z" />
      </svg>
    );
  }

  if (lower.includes("framer")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M4 2h16v6.7h-8L4 2zm0 6.7h8l8 6.6H4V8.7zm0 6.6h8V22l-8-6.7z" />
      </svg>
    );
  }

  if (lower.includes("git")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M21.6 11.2l-8.8-8.8a1.2 1.2 0 0 0-1.7 0l-1.9 1.9 2.4 2.4a1.4 1.4 0 0 1 1.8 1.8l2.3 2.3a1.4 1.4 0 1 1-.8.8l-2.2-2.2v5.7a1.4 1.4 0 1 1-1.1 0V9.3a1.4 1.4 0 0 1-.8-1.8L8.4 5.1 2.4 11.2a1.2 1.2 0 0 0 0 1.7l8.8 8.8a1.2 1.2 0 0 0 1.7 0l8.7-8.8a1.2 1.2 0 0 0 0-1.7z" />
      </svg>
    );
  }

  if (lower.includes("vs code") || lower.includes("visual studio")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M17.5 2.2L9.4 9.7 5.1 6.4 3 7.5v9l2.1 1.1 4.3-3.3 8.1 7.5L21 20V4l-3.5-1.8zm-.2 5.4v8.8L11.7 12l5.6-4.4z" />
      </svg>
    );
  }

  if (lower.includes("sql") || lower.includes("mysql") || lower.includes("oracle")) {
    return <Database className={className} aria-hidden="true" />;
  }

  if (lower.includes("spreadsheet") || lower.includes("pandas") || lower.includes("numpy") || lower.includes("matplotlib")) {
    return <FileSpreadsheet className={className} aria-hidden="true" />;
  }

  if (lower.includes("mqtt") || lower.includes("ble")) {
    return <Radio className={className} aria-hidden="true" />;
  }

  if (lower.includes("esp32") || lower.includes("arduino") || lower.includes("sensor") || lower.includes("wokwi")) {
    return <Cpu className={className} aria-hidden="true" />;
  }

  if (lower.includes("colab")) {
    return <Terminal className={className} aria-hidden="true" />;
  }

  return <Layers className={className} aria-hidden="true" />;
}
