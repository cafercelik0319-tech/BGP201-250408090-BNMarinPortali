import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import TabIcon from '../components/TabIcon';
import { COLORS } from '../constants/theme';
import CatalogScreen from '../screens/CatalogScreen';
import FuelScreen from '../screens/FuelScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SeaScreen from '../screens/SeaScreen';
import TripsScreen from '../screens/TripsScreen';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.primary },
        headerTintColor: COLORS.white,
        tabBarActiveTintColor: COLORS.accent,
        tabBarInactiveTintColor: COLORS.textMuted,
      }}>
      <Tab.Screen
        name="Catalog"
        component={CatalogScreen}
        options={{
          title: 'Katalog',
          tabBarIcon: ({ focused }) => <TabIcon emoji="🚤" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Fuel"
        component={FuelScreen}
        options={{
          title: 'Yakıt',
          tabBarIcon: ({ focused }) => <TabIcon emoji="⛽" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Sea"
        component={SeaScreen}
        options={{
          title: 'Deniz',
          tabBarIcon: ({ focused }) => <TabIcon emoji="🌊" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Trips"
        component={TripsScreen}
        options={{
          title: 'Seferlerim',
          tabBarIcon: ({ focused }) => <TabIcon emoji="🧭" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Profil',
          tabBarIcon: ({ focused }) => <TabIcon emoji="👤" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}
