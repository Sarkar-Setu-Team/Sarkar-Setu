import { useTheme } from '../../hooks/useTheme';

// Mounted once at App root so the saved theme applies immediately, even on
// pages (like Login) that don't render Navbar/ThemeToggle.
export default function ThemeInitializer() {
  useTheme();
  return null;
}