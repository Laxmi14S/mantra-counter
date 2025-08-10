import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useRef, useState } from 'react';
import { ImageBackground, StyleSheet, Text, TextInput, TouchableOpacity, Vibration, View } from 'react-native';
import ConfettiCannon from 'react-native-confetti-cannon';

export default function MantraCounter() {
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(108);
  const [tempTarget, setTempTarget] = useState('');
  const [showConfetti, setShowConfetti] = useState(false);
  const confettiRef = useRef(null);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    saveData();
    if (count === target) {
      Vibration.vibrate(1000);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 4000); // Hide confetti after 4 sec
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

  return (
    <ImageBackground
      source={require('./assets/devotional-bg.jpg')} // Place image in assets folder
      style={styles.container}
    >
      <Text style={styles.title}>🙏 Mantra Counter 🙏</Text>
      <Text style={styles.subtitle}>Tap the bead to chant</Text>

      <TouchableOpacity
        style={styles.counterCircle}
        onPress={() => setCount(count + 1)}
      >
        <Text style={styles.counterText}>{count}</Text>
      </TouchableOpacity>

      <Text style={styles.targetText}>🎯 Target: {target}</Text>

      <View style={styles.controls}>
        <TouchableOpacity style={styles.resetButton} onPress={() => setCount(0)}>
          <Text style={styles.resetText}>Reset</Text>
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
          <Text style={styles.updateText}>Update</Text>
        </TouchableOpacity>
      </View>

      {showConfetti && (
        <ConfettiCannon
          count={100}
          origin={{ x: -10, y: 0 }}
          fadeOut={true}
          autoStart={true}
        />
      )}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    resizeMode: 'cover',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  subtitle: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 20,
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
  },
  counterCircle: {
    backgroundColor: 'rgba(255, 184, 77, 0.9)',
    width: 200,
    height: 200,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#D2691E',
    marginBottom: 20,
    elevation: 5,
  },
  counterText: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  targetText: {
    fontSize: 20,
    marginBottom: 20,
    color: '#fff',
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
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
    borderRadius: 20,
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
    borderRadius: 20,
  },
  updateText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
