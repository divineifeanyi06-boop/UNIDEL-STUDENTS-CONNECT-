import React, {useState} from 'react';
import {UNIVERSITY_ASSETS} from '../data/universityData';

interface UniversityLogoProps {
  className?: string;
  style?: React.CSSProperties;
  fallbackClassName?: string;
  preferLocal?: boolean;
}

export const UniversityLogo: React.FC<UniversityLogoProps> = ({
  className = 'w-10 h-10 object-contain shrink-0',
  style,
  fallbackClassName = 'font-heading font-extrabold text-[14px] tracking-tight text-[#071F49] px-2 py-1 rounded-[4px] bg-[#E6EFFB] border border-[#C9DBF5] shrink-0',
  preferLocal = false,
}) => {
  const [stage, setStage] = useState<'primary' | 'local' | 'failed'>(
    preferLocal ? 'local' : 'primary'
  );

  if (stage === 'failed') {
    return <span className={fallbackClassName}>UNIDEL</span>;
  }

  const src =
    stage === 'primary'
      ? UNIVERSITY_ASSETS.crestLogo
      : UNIVERSITY_ASSETS.crestLogoLocal;

  return (
    <img
      src={src}
      alt="University of Delta crest"
      className={className}
      style={{objectFit: 'contain', ...style}}
      onError={() => {
        if (stage === 'primary') {
          setStage('local');
        } else {
          setStage('failed');
        }
      }}
    />
  );
};
