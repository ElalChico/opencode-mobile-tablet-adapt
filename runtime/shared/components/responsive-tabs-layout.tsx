// Layout responsivo para las pestañas principales
// En móvil: usa pestañas inferiores (comportamiento original)
// En tablet/desktop: usa sidebar lateral + contenido principal
import { View, Platform, Dimensions } from 'react-native';
import { useResponsiveValue } from '@/runtime/shared/hooks/use-responsive';
import { TabletLayout } from './tablet-layout';

const { width } = Dimensions.get('window');
const IS_TABLET = width >= 768;

type ResponsiveTabsLayoutProps = {
  activeScreen: string;
  setActiveScreen: (screen: string) => void;
  children: React.ReactNode;
  workspaces: Array<{ id: string; name: string }>;
  onWorkspaceSelect: (workspaceId: string) => void;
  connections?: Array<{ id: string; name: string }>;
};

export function ResponsiveTabsLayout({
  activeScreen,
  setActiveScreen,
  children,
  workspaces,
  onWorkspaceSelect,
  connections,
}: ResponsiveTabsLayoutProps) {
  // En tablet/desktop: usar sidebar lateral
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

  // En móvil: mostrar solo el contenido (las pestañas se gestionan por separado)
  return <View style={{ flex: 1 }}>{children}</View>;
}