import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PropsWithChildren,
} from 'react';

const DEFAULT_OPTIONS = {
  pixelStep: 2,
};

interface RetroDialogProps extends PropsWithChildren {
  open?: boolean;
  onClosed?: () => void;
  options?: Partial<typeof DEFAULT_OPTIONS>;
}

export function RetroDialog({
  open = true,
  options,
  onClosed,
  children,
}: RetroDialogProps) {
  const settings = { ...DEFAULT_OPTIONS, ...options };
  const [exited, setExited] = useState(!open);
  const heightRef = useRef(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstRenderRef = useRef(true);

  useEffect(() => {
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
    }

    return () => {
      firstRenderRef.current = true;
    };
  }, []);

  useLayoutEffect(() => {
    if (open && heightRef.current === 0 && dialogRef.current != null) {
      heightRef.current = dialogRef.current.clientHeight;
      if (!firstRenderRef.current) {
        dialogRef.current.style.height = `0px`;
      }
    }

    // always inserted when open is true
    if (open) {
      setExited(false);
    }
  }, [open]);

  const raf = useRef(0);
  useEffect(() => {
    const animate = () => {
      if (dialogRef.current == null) {
        return;
      }

      const height = dialogRef.current.getBoundingClientRect().height;
      const nextHeight = open
        ? height + settings.pixelStep
        : height - settings.pixelStep;
      dialogRef.current.style.height = `${nextHeight}px`;

      if (nextHeight <= 0) {
        dialogRef.current.style.height = `0px`;
        heightRef.current = 0;
        setExited(true);
        onClosed?.();
      } else if (nextHeight > heightRef.current) {
        dialogRef.current.style.height = `${heightRef.current}px`;
      } else {
        raf.current = requestAnimationFrame(animate);
      }
    };

    raf.current = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(raf.current);
    };
  }, [open]);

  return !open && exited ? null : (
    <div
      ref={dialogRef}
      style={{
        backgroundColor: 'black',
        boxSizing: 'border-box',
        display: 'flex',
        overflowY: 'hidden',
        width: '600px',
      }}
    >
      <div
        style={{
          backgroundColor: 'blue',
          border: '2px solid grey',
          borderRadius: '4px',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            backgroundColor: 'blue',
            border: '4px solid white',
            borderRadius: '4px',
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              border: '2px solid grey',
              borderRadius: '4px',
              boxSizing: 'border-box',
              fontFamily: 'monospace',
              textAlign: 'left',
              position: 'relative',
              padding: '16px 24px',
            }}
          >
            <p style={{ margin: 0 }}>{children}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RetroDialog;
