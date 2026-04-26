import {useState} from 'react';
import {View, Text, Pressable, StyleSheet} from 'react-native';

export default function WeatherMood(){
    const [selectedWeather, setSelectedWeather] = useState('');

    return(
        <View style={styles.card}>
            <Text style={styles.title}>Weather Mood</Text>
            <Pressable onPress={() => setSelectedWeather('☀️ Sunny')}>
                <Text style={styles.option}>☀️ Sunny</Text>
            </Pressable>

            <Pressable onPress={() => setSelectedWeather('🌧️ Rainy')}>
                <Text style={styles.option}>🌧️ Rainy</Text>
            </Pressable>

            <Pressable onPress={() => setSelectedWeather('❄️ Snowy')}>
                <Text style={styles.option}>❄️ Snowy</Text>
            </Pressable>

            <Text style={styles.message}>
                {selectedWeather ? `You selected ${selectedWeather}` : 'Choose a weather'}
            </Text>

        </View>
    );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 10,
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  option: {
    fontSize: 18,
    marginBottom: 10,
  },
  message: {
    fontSize: 16,
    marginTop: 10,
  },
});
