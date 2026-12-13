// Layout responsivo para tablet y desktop
// En teléfono: navegación inferior (pestañas)
// En tablet/desktop: sidebar lateral + contenido principal
import { View, Text, TouchableOpacity, StyleSheet, Platform, Dimensions } from 'react-native';
import { useResponsiveValue } from '@/runtime/shared/hooks/use-responsive';
import { usePalette } from '@/shared/ui/theme/use-palette';
import { ChevronRight, LayoutDashboard, Terminal, Folder, Radar, MessageCircle, Gear, Menu, X } from 'lucide-react-native';
import { TabletSidebar } from './tablet-sidebar';

const { width } = Dimensions.get('window');
const IS_TABLET = width >= 768;

type TabletLayoutProps = {
  activeScreen: string;
  setActiveScreen: (screen: string) => void;
  children: React.ReactNode;
  workspaces: Array<{ id: string; name: string }>;
  onWorkspaceSelect: (workspaceId: string) => void;
  connections?: Array<{ id: string; name: string }>;
};

export function TabletLayout({
  activeScreen,
  setActiveScreen,
  children,
  workspaces,
  onWorkspaceSelect,
  connections,
}: TabletLayoutProps) {
  const palette = usePalette();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // En tablet/desktop siempre mostrar sidebar
  if (IS_TABLET) {
    return (
      <View style={styles.tabletContainer}>
        <TabletSidebar
          activeScreen={activeScreen}
          setActiveScreen={setActiveScreen}
          workspaces={workspaces}
          onWorkspaceSelect={onWorkspaceSelect}
        />
        <View style={styles.tabletContent}>
          {children}
        </View>
      </View>
    );
  }

  // En móvil: mostrar menú hamburguesa y sidebar como overlay
  return (
    <View style={styles.mobileContainer}>
      {/* Header con menú */}
      <View style={styles.mobileHeader}>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setSidebarOpen(true)}
        >
          <Menu size={24} color={palette.text} />
        </TouchableOpacity>
        <View style={styles.spacer} />
      </View>

      {/* Contenido principal */}
      {children}

      {/* Sidebar overlay en móvil */}
      {sidebarOpen && (
        <View style={styles.mobileOverlay} />
      )}
      {sidebarOpen && (
        <View style={styles.mobileSidebar}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setSidebarOpen(false)}
          >
            <X size={24} color={palette.text} />
          </TouchableOpacity>
          <TabletSidebar
            activeScreen={activeScreen}
            setActiveScreen={setActiveScreen}
            workspaces={workspaces}
            onWorkspaceSelect={onWorkspaceSelect}
          />
        </View>
      )}
    </View>
  );
}

import { useState } from 'react';

const styles = StyleSheet.create({
  tabletContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#18181c',
  },
  tabletContent: {
    flex: 1,
    backgroundColor: '#18181c',
  },
  mobileContainer: {
    flex: 1,
    backgroundColor: '#18181c',
  },
  mobileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === 'android' ? 20 : 12,
    borderBottomWidth: 1,
    borderBottomColor: '#3a3a44',
  },
  menuButton: {
    padding: 8,
  },
  spacer: {
    flex: 1,
  },
  mobileOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  mobileSidebar: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 280,
    backgroundColor: '#1e1e24',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: -2, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    padding: 8,
  },
});