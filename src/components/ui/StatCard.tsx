interface StatCardProps {
  label: string;
  value: string | number;
  className?: string;
}

export function StatCard({ label, value, className = '' }: StatCardProps) {
  return (
    <view className={`StatCard ${className}`}>
      <text className="StatLabel">{label}</text>
      <text className="StatValue">{value}</text>
    </view>
  );
}
