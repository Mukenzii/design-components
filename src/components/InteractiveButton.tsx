import { useState } from 'react';
import svgPaths from "../imports/svg-p1tkaq66yi";

function Component({ color }: { color: string }) {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="component">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_1_3852)" id="component">
          <g id="Vector">
            <path d={svgPaths.p3abe400} fill={color} />
            <path d={svgPaths.p3cc7600} fill={color} />
            <path d={svgPaths.p3d28b580} fill={color} />
            <path d={svgPaths.p3f5a0a00} fill={color} />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_3852">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Label({ textColor, descriptionColor }: { textColor: string; descriptionColor: string }) {
  return (
    <div className="content-stretch flex gap-[8px] items-center leading-[0] not-italic px-[8px] py-0 relative shrink-0 text-[16px] text-center text-nowrap" data-name="Label">
      <div className="flex flex-col font-['Inter_Display:Medium',sans-serif] justify-center relative shrink-0" style={{ color: textColor }}>
        <p className="leading-[24px] text-nowrap whitespace-pre">Button</p>
      </div>
      <div className="flex flex-col font-['Inter_Display:Regular',sans-serif] justify-center relative shrink-0 tracking-[-0.25px]" style={{ color: descriptionColor }}>
        <p className="leading-[24px] text-nowrap whitespace-pre">Description</p>
      </div>
    </div>
  );
}

export type ButtonState = 'default' | 'hover' | 'active' | 'disabled' | 'focused';

interface InteractiveButtonProps {
  state?: ButtonState;
  onClick?: () => void;
}

export function InteractiveButton({ state, onClick }: InteractiveButtonProps) {
  const [internalState, setInternalState] = useState<ButtonState>('default');
  const [isFocused, setIsFocused] = useState(false);

  // If state is provided via props, use it; otherwise use internal state
  const currentState = state !== undefined ? state : internalState;

  const getStyles = () => {
    switch (currentState) {
      case 'hover':
        return {
          background: "linear-gradient(rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.05) 100%), linear-gradient(90deg, rgb(255, 60, 100) 0%, rgb(255, 60, 100) 100%)",
          iconColor: "white",
          textColor: "white",
          descriptionColor: "rgba(255, 255, 255, 0.85)",
          shadow: "0px -1px 1px 0px rgba(16, 16, 18, 0.12) inset, 0px 4px 12px 0px rgba(247, 42, 86, 0.4)",
          transform: "translateY(-1px)",
        };
      case 'active':
        return {
          background: "linear-gradient(rgba(0, 0, 0, 0.15) 0%, rgba(0, 0, 0, 0) 100%), linear-gradient(90deg, rgb(220, 35, 75) 0%, rgb(220, 35, 75) 100%)",
          iconColor: "rgba(255, 255, 255, 0.9)",
          textColor: "rgba(255, 255, 255, 0.9)",
          descriptionColor: "rgba(255, 255, 255, 0.65)",
          shadow: "0px 1px 2px 0px rgba(16, 16, 18, 0.25) inset",
          transform: "translateY(1px)",
        };
      case 'disabled':
        return {
          background: "linear-gradient(rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 100%), linear-gradient(90deg, rgb(150, 150, 150) 0%, rgb(150, 150, 150) 100%)",
          iconColor: "rgba(255, 255, 255, 0.5)",
          textColor: "rgba(255, 255, 255, 0.5)",
          descriptionColor: "rgba(255, 255, 255, 0.35)",
          shadow: "0px -1px 1px 0px rgba(16, 16, 18, 0.08) inset",
          transform: "translateY(0px)",
        };
      case 'focused':
        return {
          background: "linear-gradient(rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0) 100%), linear-gradient(90deg, rgb(247, 42, 86) 0%, rgb(247, 42, 86) 100%)",
          iconColor: "white",
          textColor: "white",
          descriptionColor: "rgba(255, 255, 255, 0.72)",
          shadow: "0px -1px 1px 0px rgba(16, 16, 18, 0.12) inset, 0px 0px 0px 3px rgba(247, 42, 86, 0.5)",
          transform: "translateY(0px)",
        };
      case 'default':
      default:
        return {
          background: "linear-gradient(rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0) 100%), linear-gradient(90deg, rgb(247, 42, 86) 0%, rgb(247, 42, 86) 100%)",
          iconColor: "white",
          textColor: "white",
          descriptionColor: "rgba(255, 255, 255, 0.72)",
          shadow: "0px -1px 1px 0px rgba(16, 16, 18, 0.12) inset",
          transform: "translateY(0px)",
        };
    }
  };

  const styles = getStyles();

  const handleMouseEnter = () => {
    // Only update state if not controlled by props and not disabled
    if (state === undefined && currentState !== 'disabled') {
      setInternalState('hover');
    }
  };

  const handleMouseLeave = () => {
    if (state === undefined && currentState !== 'disabled') {
      setInternalState(isFocused ? 'focused' : 'default');
    }
  };

  const handleMouseDown = () => {
    if (state === undefined && currentState !== 'disabled') {
      setInternalState('active');
    }
  };

  const handleMouseUp = () => {
    if (state === undefined && currentState !== 'disabled') {
      setInternalState('hover');
    }
  };

  const handleClick = () => {
    if (currentState !== 'disabled' && onClick) {
      onClick();
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
    if (state === undefined && currentState !== 'disabled') {
      setInternalState('focused');
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (state === undefined && currentState !== 'disabled') {
      setInternalState('default');
    }
  };

  return (
    <button
      className="relative rounded-[9999px] w-full h-full transition-all duration-150 outline-none"
      data-name="Button"
      style={{
        backgroundImage: styles.background,
        transform: styles.transform,
        cursor: currentState === 'disabled' ? 'not-allowed' : 'pointer',
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onClick={handleClick}
      onFocus={handleFocus}
      onBlur={handleBlur}
      disabled={currentState === 'disabled'}
    >
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center overflow-clip p-[8px] relative size-full">
          <Component color={styles.iconColor} />
          <Label textColor={styles.textColor} descriptionColor={styles.descriptionColor} />
          <Component color={styles.iconColor} />
        </div>
      </div>
      <div 
        className="absolute inset-0 pointer-events-none rounded-[9999px]" 
        style={{ boxShadow: styles.shadow }}
      />
    </button>
  );
}