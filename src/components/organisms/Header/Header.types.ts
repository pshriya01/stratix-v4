export interface HeaderProps {
  onLogoClick?: () => void;
  onSearchChange?: (value: string) => void;
  onFindWorkClick?: () => void;
  onMessagesClick?: () => void;
  onNotificationsClick?: () => void;
  onProfileClick?: () => void;
  searchValue?: string;
  hasNotifications?: boolean;
  profileImage?: string;
}
