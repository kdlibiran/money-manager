interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'transactions', label: 'Transactions', icon: '📊' },
    { id: 'cards', label: 'Cards', icon: '💳' },
    { id: 'bills', label: 'Bills', icon: '📄' },
  ];

  return (
    <view className="BottomNavbar">
      <view className="BottomNavbarContent">
        {navItems.map((item) => (
          <view
            key={item.id}
            className={`NavItem ${currentPage === item.id ? 'active' : ''}`}
            bindtap={() => onNavigate(item.id)}
          >
            <text className="NavIcon">{item.icon}</text>
            <text className="NavLabel">{item.label}</text>
          </view>
        ))}

        {/* Center Add Button */}
        <view
          className="NavItem NavItemCenter"
          bindtap={() => onNavigate('expenses')}
        >
          <view className="AddButton">
            <text className="AddButtonIcon">+</text>
          </view>
        </view>
      </view>
    </view>
  );
}
