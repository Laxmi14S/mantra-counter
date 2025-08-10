import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Alert, Button, StyleSheet, Text, Vibration, View } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(108);

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedCount = await AsyncStorage.getItem('count');
        const savedTarget = await AsyncStorage.getItem('target');
        if (savedCount !== null) setCount(parseInt(savedCount));
        if (savedTarget !== null) setTarget(parseInt(savedTarget));
      } catch (e) {
        console.log('Error loading data:', e);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('count', count.toString());
    AsyncStorage.setItem('target', target.toString());
    if (count === target && target > 0) {
      Vibration.vibrate(500);
      Alert.alert('Target Reached!', `You completed ${target} repetitions.`);
    }
  }, [count, target]);

  const increment = () => setCount(prev => prev + 1);
  const reset = () => setCount(0);
  const changeTarget = () => {
    const newTarget = prompt('Enter your target number:', target);
    if (!isNaN(newTarget) && newTarget > 0) {
      setTarget(parseInt(newTarget));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.count}>{count}</Text>
      <Text style={styles.target}>Target: {target}</Text>
      <View style={styles.button}>
        <Button title="Increment" onPress={increment} />
      </View>
      <View style={styles.button}>
        <Button title="Reset" color="red" onPress={reset} />
      </View>
      <View style={styles.button}>
        <Button title="Set Target" onPress={changeTarget} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  count: {
    fontSize: 72,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  target: {
    fontSize: 24,
    marginBottom: 40,
  },
  button: {
    marginVertical: 10,
    width: '60%',
  },
});
