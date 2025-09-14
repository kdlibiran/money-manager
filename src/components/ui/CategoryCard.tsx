interface CategoryCardProps {
  name: string;
  icon: string;
  amount: number;
  onClick?: () => void;
}

export function CategoryCard({
  name,
  icon,
  amount,
  onClick,
}: CategoryCardProps) {
  return (
    <view className="CategoryCard" bindtap={onClick}>
      <view className="CategoryHeader">
        <text className="CategoryIcon">{icon}</text>
        <text className="CategoryName">{name}</text>
      </view>
      <view className="CategoryAmountContainer">
        <text className="CategoryAmount">${amount.toFixed(2)}</text>
      </view>
    </view>
  );
}
