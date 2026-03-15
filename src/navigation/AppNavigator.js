import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSelector, useDispatch } from 'react-redux';
import { Button } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { logoutAction } from '../store/authSlice';

import LoginScreen from '../screens/LoginScreen';
import ProductListScreen from '../screens/ProductListScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function TabNavigator() {
  const dispatch = useDispatch();
  const logoutBtn = () => <Button title="Sair" onPress={() => dispatch(logoutAction())} />;

  return (
    <Tab.Navigator screenOptions={{ headerRight: logoutBtn }}>
      <Tab.Screen
        name="Masculino"
        component={ProductListScreen}
        initialParams={{ gender: 'mens' }}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="male" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Feminino"
        component={ProductListScreen}
        initialParams={{ gender: 'womens' }}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="female" size={size} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { isAuthenticated } = useSelector(state => state.auth);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!isAuthenticated? (
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        ) : (
          <>
            <Stack.Screen name="Main" component={TabNavigator} options={{ headerShown: false }} />
            <Stack.Screen name="Details" component={ProductDetailScreen} options={{ title: 'Detalhes' }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}