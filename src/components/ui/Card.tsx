interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function Card({ children, className = '', onClick }: CardProps) {
  return (
    <view className={`Card ${className}`} bindtap={onClick}>
      {children}
    </view>
  );
}
