import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import {
  Animated,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  Vibration,
  View
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

export default function MantraCounter() {
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(108);
  const [tempTarget, setTempTarget] = useState('');
  const [flashAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    saveData();
    if (count === target) {
      Vibration.vibrate(1000); 
      flashGold();
    }
  }, [count, target]);

  const saveData = async () => {
    try {
      await AsyncStorage.setItem('mantraCount', count.toString());
      await AsyncStorage.setItem('mantraTarget', target.toString());
    } catch (error) {
      console.log('Error saving data:', error);
    }
  };

  const loadData = async () => {
    try {
      const storedCount = await AsyncStorage.getItem('mantraCount');
      const storedTarget = await AsyncStorage.getItem('mantraTarget');
      if (storedCount !== null) setCount(parseInt(storedCount, 10));
      if (storedTarget !== null) setTarget(parseInt(storedTarget, 10));
    } catch (error) {
      console.log('Error loading data:', error);
    }
  };

  const updateTarget = () => {
    const num = parseInt(tempTarget, 10);
    if (!isNaN(num) && num > 0) {
      setTarget(num);
      setTempTarget('');
    }
  };

  const flashGold = () => {
    Animated.sequence([
      Animated.timing(flashAnim, { toValue: 1, duration: 300, useNativeDriver: false }),
      Animated.timing(flashAnim, { toValue: 0, duration: 300, useNativeDriver: false }),
    ]).start();
  };

  const glowColor = flashAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#8B4513', '#FFD700']
  });

  return (
    <ImageBackground 
      source={{ uri: 'https://i.ibb.co/jM7gkZz/mandala-bg.png' }} 
      style={styles.bg}
      imageStyle={{ opacity: 0.2 }}
    >
      <View style={styles.container}>
        <Text style={styles.title}>🙏 Mantra Counter 🙏</Text>
        <Text style={styles.subtitle}>Tap the bead to chant</Text>

        <TouchableOpacity
          style={styles.counterCircle}
          onPress={() => setCount(count + 1)}
          activeOpacity={0.8}
        >
          <Animated.Text style={[styles.counterText, { color: glowColor }]}>
            {count}
          </Animated.Text>
        </TouchableOpacity>

        <Text style={styles.targetText}>🎯 Target: {target}</Text>

        <View style={styles.controls}>
          <TouchableOpacity style={styles.resetButton} onPress={() => setCount(0)}>
            <Icon name="refresh" size={18} color="white" />
            <Text style={styles.resetText}> Reset</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.targetInputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Set new target"
            value={tempTarget}
            onChangeText={setTempTarget}
            keyboardType="numeric"
          />
          <TouchableOpacity style={styles.updateButton} onPress={updateTarget}>
            <Icon name="check" size={18} color="white" />
            <Text style={styles.updateText}> Update</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1
  },
  container: {
    flex: 1,
    backgroundColor: 'rgba(255,248,231,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#A0522D',
    marginBottom: 5,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 16,
    color: '#8B4513',
    marginBottom: 20,
    fontStyle: 'italic',
  },
  counterCircle: {
    backgroundColor: '#FFB84D',
    width: 220,
    height: 220,
    borderRadius: 110,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 5,
    borderColor: '#FFD700',
    marginBottom: 20,
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 10,
  },
  counterText: {
    fontSize: 72,
    fontWeight: 'bold',
  },
  targetText: {
    fontSize: 20,
    marginBottom: 20,
    color: '#A0522D',
  },
  controls: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 10,
  },
  resetButton: {
    backgroundColor: '#E57373',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
  },
  resetText: {
    color: 'white',
    fontWeight: 'bold',
  },
  targetInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: 'white',
    padding: 10,
    width: 120,
    borderRadius: 10,
    textAlign: 'center',
  },
  updateButton: {
    backgroundColor: '#8BC34A',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
  },
  updateText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
