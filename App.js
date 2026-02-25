import 'react-native-gesture-handler'; // ← MUST be first import
import React from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  Home, User, Code2, Briefcase, GraduationCap, FolderOpen, Mail,
  Sun, Moon,
} from 'lucide-react-native';
import { TouchableOpacity } from 'react-native';

import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import HomeScreen from './src/screens/HomeScreen';
import AboutScreen from './src/screens/AboutScreen';
import SkillsScreen from './src/screens/SkillsScreen';
import ExperienceScreen from './src/screens/ExperienceScreen';
import EducationScreen from './src/screens/EducationScreen';
import ProjectsScreen from './src/screens/ProjectsScreen';
import ContactScreen from './src/screens/ContactScreen';
import Chatbot from './src/components/Chatbot';
import LoadingScreen from './src/components/LoadingScreen';

const Tab = createBottomTabNavigator();

const tabIcons = {
  Home: Home,
  About: User,
  Skills: Code2,
  Experience: Briefcase,
  Education: GraduationCap,
  Projects: FolderOpen,
  Contact: Mail,
};

function ThemeToggleButton() {
  const { isDarkMode, toggleTheme, theme } = useTheme();
  return (
    <TouchableOpacity
      onPress={toggleTheme}
      style={{ marginRight: 16, padding: 6 }}
      activeOpacity={0.7}
    >
      {isDarkMode
        ? <Sun size={20} color={theme.textSecondary} />
        : <Moon size={20} color={theme.textSecondary} />}
    </TouchableOpacity>
  );
}

function AppNavigator() {
  const { theme } = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ color, size }) => {
              const Icon = tabIcons[route.name];
              return Icon ? <Icon size={size} color={color} /> : null;
            },
            tabBarActiveTintColor: theme.primary,
            tabBarInactiveTintColor: theme.textMuted,
            tabBarStyle: {
              backgroundColor: theme.tabBar,
              borderTopColor: theme.tabBarBorder,
              borderTopWidth: 1,
              height: 68,
              paddingBottom: 10,
              paddingTop: 6,
              shadowColor: '#000',
              shadowOpacity: 0.15,
              shadowRadius: 12,
              elevation: 20,
            },
            tabBarLabelStyle: { fontSize: 10, fontWeight: '700', letterSpacing: 0.2 },
            headerStyle: {
              backgroundColor: theme.surface,
              borderBottomColor: theme.cardBorder,
              borderBottomWidth: 1,
            },
            headerTintColor: theme.text,
            headerTitleStyle: { fontWeight: '700', fontSize: 18 },
            headerRight: () => <ThemeToggleButton />,
          })}
        >
          <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Home' }} />
          <Tab.Screen name="About" component={AboutScreen} options={{ title: 'About' }} />
          <Tab.Screen name="Skills" component={SkillsScreen} options={{ title: 'Skills' }} />
          <Tab.Screen name="Experience" component={ExperienceScreen} options={{ title: 'Experience' }} />
          <Tab.Screen name="Education" component={EducationScreen} options={{ title: 'Education' }} />
          <Tab.Screen name="Projects" component={ProjectsScreen} options={{ title: 'Projects' }} />
          <Tab.Screen name="Contact" component={ContactScreen} options={{ title: 'Contact' }} />
        </Tab.Navigator>
      </NavigationContainer>

      {/* Floating Chatbot over all screens */}
      <Chatbot />
    </View>
  );
}

export default function App() {
  const [isReady, setIsReady] = React.useState(false);

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        {isReady ? (
          <AppNavigator />
        ) : (
          <LoadingScreen onDone={() => setIsReady(true)} />
        )}
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
