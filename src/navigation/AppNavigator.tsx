import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { COLORS } from '../constants/theme';
import BoatDetailScreen from '../screens/BoatDetailScreen';
import TabNavigator from './TabNavigator';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

// H9: Stack (ana akis) + Tab (alt menu). Giris/kayit ekranlari H12'de eklenecek.
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.primary },
          headerTintColor: COLORS.white,
        }}>
        <Stack.Screen name="Main" component={TabNavigator} options={{ headerShown: false }} />
        <Stack.Screen
          name="BoatDetail"
          component={BoatDetailScreen}
          options={{ title: 'Tekne Detayı' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
