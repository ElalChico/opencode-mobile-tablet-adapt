// Layout de sesión para tablet: sidebar de navegación + chat principal
import { View, Dimensions } from 'react-native';
import { useResponsiveValue } from '@/runtime/shared/hooks/use-responsive';
import { TabletLayout } from './tablet-layout';

const { width } = Dimensions.get('window');
const IS_TABLET = width >= 768;

type TabletSessionLayoutProps = {
  activeScreen: string;
  setActiveScreen: (screen: string) => void;
  children: React.ReactNode;
  workspaces: Array<{ id: string; name: string }>;
  onWorkspaceSelect: (workspaceId: string) => void;
  connections?: Array<{ id: string; name: string }>;
};

export function TabletSessionLayout({
  activeScreen,
  setActiveScreen,
  children,
  workspaces,
  onWorkspaceSelect,
  connections,
}: TabletSessionLayoutProps) {
  // En tablet/desktop: sidebar lateral + sesión principal
  if (IS_TABLET) {
    return (
      <TabletLayout
        activeScreen={activeScreen}
        setActiveScreen={setActiveScreen}
        workspaces={workspaces}
        onWorkspaceSelect={onWorkspaceSelect}
        connections={connections}
      >
        {children}
      </TabletLayout>
    );
  }

  // En móvil: solo el contenido (la sesión ocupa todo)
  return <View style={{ flex: 1 }}>{children}</View>;
}