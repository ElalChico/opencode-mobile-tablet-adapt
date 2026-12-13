// Sidebar responsiva para tablet y desktop
import { useWorkspacePreferences } from '@/runtime/workspace';
import { useWorkspaceConnections } from '@/runtime/workspace/use-workspace-connections';
import { useResponsiveValue } from '@/runtime/shared/hooks/use-responsive';
import { usePalette } from '@/shared/ui/theme/use-palette';
import { ArrowLeft, ChevronRight, LayoutDashboard, Terminal, Folder, Gear, Radar, MessageCircle } from 'lucide-react-native';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Platform, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const IS_TABLET = width >= 768;

export function TabletSidebar({
  activeScreen,
  setActiveScreen,
  workspaces,
  onWorkspaceSelect,
}: {
  activeScreen: string;
  setActiveScreen: (screen: string) => void;
  workspaces: Array<{ id: string; name: string }>;
  onWorkspaceSelect: (workspaceId: string) => void;
}) {
  const palette = usePalette();
  const { chatPreferences } = useWorkspacePreferences();
  const { connections } = useWorkspaceConnections();

  const sidebarWidth = useResponsiveValue({
    phone: 0,
    tablet: 280,
    desktop: 320,
  });

  const navItems = [
    { id: 'chat', label: 'Chat', icon: MessageCircle },
    { id: 'terminal', label: 'Terminal', icon: Terminal },
    { id: 'projects', label: 'Proyectos', icon: Folder },
    { id: 'mission', label: 'Misión', icon: Radar },
    { id: 'settings', label: 'Ajustes', icon: Gear },
  ];

  const isOpen = IS_TABLET || true; // En tablet siempre abierto

  return (
    <View style={[styles.container, { width: sidebarWidth }]}>
      {/* Botón colapsar en móvil */}
      {!IS_TABLET && (
        <View style={styles.mobileHeader}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => setActiveScreen('menu')}
          >
            <ChevronRight size={24} color={palette.text} />
          </TouchableOpacity>
        </View>
      )}

      {/* Workspaces */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Proyectos</Text>
        <FlatList
          data={workspaces}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.listItem, item.id === activeScreen && styles.listItemActive]}
              onPress={() => onWorkspaceSelect(item.id)}
            >
              <Text style={[styles.listItemText, item.id === activeScreen && styles.listItemTextActive]}>
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Navegación */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Navegación</Text>
        {navItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.navItem, activeScreen === item.id && styles.navItemActive]}
            onPress={() => setActiveScreen(item.id)}
          >
            <item.icon size={20} color={activeScreen === item.id ? palette.tint : palette.tabIconDefault} />
            <Text style={[styles.navLabel, activeScreen === item.id && styles.navLabelActive]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Conexiones */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Conexiones</Text>
        {connections.map((conn) => (
          <TouchableOpacity key={conn.id} style={styles.connectionItem}>
            <View style={styles.connectionDot} />
            <Text style={styles.connectionLabel}>{conn.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1e1e24',
    borderRightWidth: 1,
    borderRightColor: '#3a3a44',
    height: '100%',
    paddingTop: Platform.OS === 'android' ? 24 : 0,
    paddingBottom: 16,
  },
  mobileHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    padding: 8,
    backgroundColor: '#2a2a32',
    borderRadius: 8,
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#707078',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  listItemActive: {
    backgroundColor: '#2a2a32',
  },
  listItemText: {
    color: '#a0a0a8',
    fontSize: 14,
  },
  listItemTextActive: {
    color: '#e8e8e8',
    fontWeight: '600',
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  navItemActive: {
    backgroundColor: '#2a2a32',
  },
  navLabel: {
    marginLeft: 12,
    fontSize: 14,
    color: '#a0a0a8',
  },
  navLabelActive: {
    color: '#e8e8e8',
    fontWeight: '600',
  },
  connectionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  connectionDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3db87d',
    marginRight: 8,
  },
  connectionLabel: {
    fontSize: 13,
    color: '#a0a0a8',
  },
});