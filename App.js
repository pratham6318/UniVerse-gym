import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Login from './Screens/Login/Login';
import Admin from './Screens/Admin/Dashboard/Admin';
import Members from './Screens/Admin/Members/Members';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            cardStyle: { backgroundColor: '#0f1419' },
          }}
        >
          <Stack.Screen
            name="Login"
            component={Login}
            options={{ animationEnabled: false }}
          />
          <Stack.Screen
            name="Admin"
            component={Admin}
            options={{ animationEnabled: false }}
          />
          <Stack.Screen
            name="Members"
            component={Members}
            options={{ animationEnabled: false }}
          />
        </Stack.Navigator>
        <StatusBar style="light" />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({});
