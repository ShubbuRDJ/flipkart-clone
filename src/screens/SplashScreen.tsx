import React, { useEffect, useRef } from 'react';
import { View, Image, StyleSheet, StatusBar, Animated, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';

const SplashScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const words = ['Welcome', 'to', 'Flipkart'];
  const animations = words.map(() => useRef(new Animated.Value(0)).current); // initial position 0

  useEffect(() => {
    // Animate words one by one
    const animatedSequence = words.map((_, i) =>
      Animated.sequence([
        Animated.timing(animations[i], {
          toValue: -10, // move up
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(animations[i], {
          toValue: 0, // move back
          duration: 300,
          useNativeDriver: true,
        }),
      ])
    );

    Animated.stagger(300, animatedSequence).start();

    const timer = setTimeout(() => {
      navigation.replace('RootTabs');
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#FFCC00" barStyle="dark-content" />
      <Image
        source={{ uri: 'https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/fk-logo.png' }}
        style={styles.logo}
        resizeMode="contain"
      />

      <View style={styles.textContainer}>
        {words.map((word, i) => (
          <Animated.Text
            key={i}
            style={[
              styles.text,
              { transform: [{ translateY: animations[i] }] },
            ]}
          >
            {word}
          </Animated.Text>
        ))}
      </View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFCC00',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 200,
    height: 80,
    marginBottom: 20,
  },
  textContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2874F0',
    marginHorizontal: 5,
  },
});
