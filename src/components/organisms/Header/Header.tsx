import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Avatar,
  Badge,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsIcon from "@mui/icons-material/Notifications";
import Link from "next/link";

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

export default function Header({
  onLogoClick,
  onSearchChange,
  onFindWorkClick,
  onMessagesClick,
  onNotificationsClick,
  onProfileClick,
  searchValue = "",
  hasNotifications = true,
  profileImage,
}: HeaderProps) {
  return (
    <AppBar
      className="fixed top-0 left-0 right-0 z-[1000] h-20"
      sx={{
        backgroundColor: "#FFF",
        boxShadow: "none",
        padding: "2px 20px",
        transform: "translate3d(0, 0, 0)",
        backfaceVisibility: "hidden",
        willChange: "transform",
        overscrollBehavior: "none",
        touchAction: "pan-y",
        WebkitTransform: "translate3d(0, 0, 0)",
        WebkitBackfaceVisibility: "hidden",
        isolation: "isolate",
      }}
    >
      <Toolbar className="flex items-center gap-[126px] h-20 border-b border-grey-400">
        {/* Logo */}
        <Box
          className="flex items-center gap-[7.5px] cursor-pointer"
          onClick={onLogoClick}
        >
          <Link href="/" className="no-underline flex items-center">
            {/* Logo */}
            <img src="/icons/Logo.svg" alt="Social Stratix Logo" />
          </Link>
        </Box>

        {/* Navigation and Search */}
        <Box className="flex justify-end items-center gap-10 flex-1">
          {/* Search Bar */}
          <TextField
            label="Search influencers"
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            className="w-[272px]"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton size="small">
                    <SearchIcon sx={{ color: "#676767" }} />
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              width: "272px",
              "& .MuiOutlinedInput-root": {
                height: "42px",
                borderRadius: "4px",
                "& fieldset": {
                  borderColor: "#AA86B9",
                },
                "&:hover fieldset": {
                  borderColor: "#783C91",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#783C91",
                },
              },
              "& .MuiInputLabel-root": {
                color: "#3F214C",
                fontSize: "14px",
                fontFamily:
                  "Poppins, -apple-system, Roboto, Helvetica, sans-serif",
              },
              "& .MuiOutlinedInput-input": {
                fontSize: "14px",
                fontFamily:
                  "Poppins, -apple-system, Roboto, Helvetica, sans-serif",
              },
            }}
          />

          {/* Navigation Links */}
          <Link href="/influencers" className="no-underline">
            <Typography className="text-text-primary text-sm font-normal font-poppins cursor-pointer hover:text-primary-main">
              Find Work
            </Typography>
          </Link>

          <Typography
            className="text-text-primary text-sm font-normal font-poppins cursor-pointer hover:text-primary-main"
            onClick={onMessagesClick}
          >
            Messages
          </Typography>

          {/* Notifications */}
          <IconButton onClick={onNotificationsClick} sx={{ p: 0 }}>
            <Badge
              variant="dot"
              invisible={!hasNotifications}
              sx={{
                "& .MuiBadge-badge": {
                  backgroundColor: "#DB9400",
                  color: "#FFF",
                  width: "8px",
                  height: "8px",
                  minWidth: "8px",
                  borderRadius: "4px",
                  border: "1px solid #FFF",
                },
              }}
            >
              <NotificationsIcon
                sx={{ color: "#676767", width: 24, height: 24 }}
              />
            </Badge>
          </IconButton>

          {/* Profile Avatar */}
          <Avatar
            src={profileImage}
            onClick={onProfileClick}
            className="w-10 h-10 cursor-pointer"
            sx={{ backgroundColor: "#464530" }}
          />
        </Box>
      </Toolbar>
    </AppBar>
  );
}
