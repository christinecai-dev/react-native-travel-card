import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import DestinationCard from './components/DestinationCard'
import PackingList from './components/PackingList'
import  WeatherMood from './components/WeatherMood'

export default function App() {
  return (
    <View style={styles.container}>
      <DestinationCard city="Tokyo" country="Japan"/>
      <PackingList/>
      <WeatherMood />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
