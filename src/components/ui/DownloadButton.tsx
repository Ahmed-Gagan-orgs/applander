import { cn } from '@/lib/utils';

interface DownloadButtonProps {
  store: 'appstore' | 'playstore';
  href: string;
  className?: string;
}

export function DownloadButton({ store, href, className }: DownloadButtonProps) {
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-center gap-3 rounded-xl px-5 py-3 transition-all duration-200',
        'bg-[var(--color-text)] text-[var(--color-background)]',
        'hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]',
        className
      )}
    >
      {store === 'appstore' ? <AppleIcon /> : <PlayStoreIcon />}
      <div className="flex flex-col text-left">
        <span className="text-[10px] font-medium leading-tight opacity-80">
          {store === 'appstore' ? 'Download on the' : 'GET IT ON'}
        </span>
        <span className="text-base font-semibold leading-tight">
          {store === 'appstore' ? 'App Store' : 'Google Play'}
        </span>
      </div>
    </a>
  );
}

function AppleIcon() {
  return (
    <svg width="22" height="26" viewBox="0 0 22 26" fill="currentColor">
      <path d="M18.154 13.707c-.029-3.108 2.537-4.594 2.652-4.665-1.443-2.112-3.691-2.402-4.492-2.435-1.912-.194-3.733 1.126-4.704 1.126-.972 0-2.474-1.098-4.064-1.069-2.09.03-4.017 1.215-5.094 3.088-2.173 3.767-.556 9.349 1.562 12.408 1.035 1.497 2.269 3.18 3.888 3.12 1.56-.063 2.149-1.009 4.034-1.009 1.885 0 2.416 1.009 4.063.978 1.678-.029 2.744-1.527 3.77-3.028 1.19-1.736 1.68-3.416 1.709-3.504-.037-.016-3.28-1.26-3.324-4.01zM15.04 4.465C15.9 3.413 16.48 1.98 16.326.52c-1.239.05-2.742.826-3.63 1.868-.796.923-1.493 2.394-1.305 3.808 1.383.107 2.794-.702 3.649-1.731z" />
    </svg>
  );
}

function PlayStoreIcon() {
  return (
    <svg width="22" height="24" viewBox="0 0 22 24" fill="none">
      <path d="M1.571 0.32C1.213 0.695 1 1.267 1 2.004V21.996C1 22.733 1.213 23.305 1.571 23.68L1.637 23.744L12.767 12.614V12.386L1.637 1.256L1.571 0.32Z" fill="#4285F4" />
      <path d="M16.481 16.328L12.767 12.614V12.386L16.481 8.672L16.561 8.717L20.97 11.226C22.23 11.94 22.23 13.06 20.97 13.774L16.561 16.283L16.481 16.328Z" fill="#FBBC04" />
      <path d="M16.561 16.283L12.767 12.5L1.571 23.68C2.013 24.147 2.735 24.204 3.559 23.737L16.561 16.283Z" fill="#EA4335" />
      <path d="M16.561 8.717L3.559 1.263C2.735 0.796 2.013 0.853 1.571 1.32L12.767 12.5L16.561 8.717Z" fill="#34A853" />
    </svg>
  );
}
