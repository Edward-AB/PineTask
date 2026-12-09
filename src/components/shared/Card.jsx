import { forwardRef } from 'react';
import { useTheme } from '../../hooks/useTheme.js';

/** The dashboard card shell: cream background, hairline border, 14px radius. */
const Card = forwardRef(function Card({ children, style, padding = 16, ...rest }, ref) {
  const { theme } = useTheme();
  return (
    <div
      ref={ref}
      style={{
        background: theme.bgSecondary,
        border: `0.5px solid ${theme.border}`,
        borderRadius: theme.radius.md,
        padding,
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
});

export default Card;
