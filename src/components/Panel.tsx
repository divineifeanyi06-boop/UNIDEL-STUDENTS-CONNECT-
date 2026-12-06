import React from 'react';
import {ArrowRight} from 'lucide-react';

interface PanelProps {
  id?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  className?: string;
  contentClassName?: string;
  children: React.ReactNode;
}

/**
 * Unified UNIDEL section container:
 * - Transparent fill (inherits #E6EFFB page background)
 * - 1px solid #C9DBF5 border
 * - 8px radius
 * - Full-height 5px wide #C8962E gold strip on left edge, cleanly clipped to corners
 */
export const Panel: React.FC<PanelProps> = ({
  id,
  ariaLabel,
  ariaLabelledBy,
  className = '',
  contentClassName = 'p-5 sm:p-6',
  children,
}) => {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={`relative overflow-hidden bg-transparent border border-[#C9DBF5] rounded-[8px] ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[5px] bg-[#C8962E]"
      />
      <div className={`pl-[5px] ${contentClassName}`}>{children}</div>
    </section>
  );
};

interface PanelHeadingProps {
  id?: string;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  rightSlot?: React.ReactNode;
  className?: string;
}

export const PanelHeading: React.FC<PanelHeadingProps> = ({
  id,
  title,
  subtitle,
  actionLabel,
  onAction,
  rightSlot,
  className = '',
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2
            id={id}
            className="unidel-section-title text-[#071F49]"
          >
            {title}
          </h2>
          <div className="w-[36px] h-[3px] bg-[#C8962E] mt-2" aria-hidden="true" />
        </div>

        {actionLabel && onAction ? (
          <button
            type="button"
            onClick={onAction}
            className="link-underline font-ui text-[15px] font-semibold leading-[1.3] text-[#103B82] inline-flex items-center gap-1 shrink-0 min-h-[36px]"
          >
            <span>{actionLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : (
          rightSlot
        )}
      </div>

      {subtitle && (
        <p className="unidel-body-text text-[#334155] max-w-3xl">
          {subtitle}
        </p>
      )}
    </div>
  );
};

interface PanelCardProps {
  as?: 'div' | 'article' | 'label';
  htmlFor?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Standard inner card for use inside Panel sections:
 * - Transparent fill (no white boxes, no inner colour tint)
 * - 1px solid #D4E2F7 border, hover #103B82
 * - 8px radius, NO gold left strip
 */
export const PanelCard: React.FC<PanelCardProps> = ({
  as = 'div',
  htmlFor,
  className = '',
  children,
}) => {
  const baseClass =
    'panel-card bg-transparent border border-[#D4E2F7] hover:border-[#103B82] rounded-[8px] transition-colors';

  if (as === 'article') {
    return <article className={`${baseClass} ${className}`}>{children}</article>;
  }
  if (as === 'label') {
    return (
      <label htmlFor={htmlFor} className={`${baseClass} ${className}`}>
        {children}
      </label>
    );
  }
  return <div className={`${baseClass} ${className}`}>{children}</div>;
};
