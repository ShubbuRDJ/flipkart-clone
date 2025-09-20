import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSelector } from 'react-redux';
import Ionicons from '@expo/vector-icons/Ionicons';

import ProductsScreen from '../screens/products/ProductsScreen';
import CartScreen from '../screens/products/CartScreen';
import ComingSoon from '../screens/ComingSoon/ComingSoon';
import { selectCartCount } from '../redux/slices/cartSlice';
import HomeScreen from '../screens/Home/HomePage';

export type TabParamList = {
  Home: undefined;
  Play: undefined;
  Categories: undefined;
  Account: undefined;
  Cart: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

export default function TabNavigator() {
  const count = useSelector(selectCartCount);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        // choose icon + label
        let iconName: keyof typeof Ionicons.glyphMap;
        let label = '';

        switch (route.name) {
          case 'Home':
            iconName = 'home';
            label = 'Home';
            break;
          case 'Play':
            iconName = 'play';
            label = 'Play';
            break;
          case 'Categories':
            iconName = 'grid';
            label = 'Categories';
            break;
          case 'Account':
            iconName = 'person';
            label = 'Account';
            break;
          case 'Cart':
            iconName = 'cart';
            label = 'Cart';
            break;
          default:
            iconName = 'ellipse';
        }

        return {
          headerShown: false,
          tabBarStyle: {
            height: 70,
            paddingTop: 12,
          },
          tabBarActiveTintColor: '#3A7DFF',
          tabBarInactiveTintColor: 'gray',
          tabBarShowLabel: false,
          tabBarPressColor: 'transparent',
          // custom icon + label
          tabBarIcon: ({ focused }) => {
            const iconColor = focused ? '#3A7DFF' : 'gray';
            return (
              <View style={styles.tabItem}>
                <Ionicons name={iconName} size={24} color={iconColor} />
                <Text
                  numberOfLines={1}
                  ellipsizeMode="clip"
                  style={[styles.tabLabel, { color: iconColor }]}
                >
                  {label}
                </Text>
              </View>
            );
          },
        };
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Play" component={ComingSoon} />
      <Tab.Screen name="Categories" component={ComingSoon} />
      <Tab.Screen name="Account" component={ComingSoon} />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarBadge: count > 0 ? count : undefined,
          tabBarBadgeStyle: {
            backgroundColor: 'red',
          },
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabItem: {
    alignItems: 'center',
    width: 70,
  },
  tabLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
});
