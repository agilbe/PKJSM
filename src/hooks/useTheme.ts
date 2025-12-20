import { useAppStore } from '@/store/appStore';
import { themes } from '@/styles/themes';

export const useTheme = () => {
  const themeName = useAppStore((state) => state.themeName);
  return themes[themeName].colors;
};
