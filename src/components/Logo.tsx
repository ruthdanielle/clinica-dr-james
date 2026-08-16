import logoUrl from '../assets/logo-teste.png';

interface LogoProps {
  className?: string;
  size?: string;
  showText?: boolean;
  title?: string;
  subtitle?: string;
  titleClassName?: string;
  subtitleClassName?: string;
}

function Logo({
  className = '',
  size = 'h-12 w-12',
  showText = true,
  title = 'Dr. James Moreira Jr.',
  subtitle = 'Cirurgião-Dentista',
  titleClassName = 'text-slate-900',
  subtitleClassName = 'text-slate-500',
}: LogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="shrink-0">
        <img
          src={logoUrl}
          alt="Logo da clínica"
          className="h-12 w-12 object-absolute"
        />
      </div>

      {showText && (
        <div className="min-w-0 pl-1">
          <p className={`text-lg font-bold tracking-tight ${titleClassName}`}>{title}</p>
          <p className={`text-sm font-medium ${subtitleClassName}`}>{subtitle}</p>
        </div>
      )}
    </div>
  );
}

export default Logo;