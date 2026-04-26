import {useState} from 'react';
import {View, Text, Pressable, StyleSheet } from 'react-native';

export default function DestinationCard({city, country}){
    const [saved, setSaved] = useState(false);

    return(
        <View style={styles.card}>
            <Text style={styles.title}>Destination Card</Text>
            <Text style={styles.location}>{city}</Text>
            <Text style={styles.location}>{country}</Text>

            <Pressable style={styles.button} onPress={()=> setSaved(!saved)}>
                <Text style={styles.buttonText}>
                    {saved ? 'Saved ✓' : 'Save Destination'}
                </Text>
            </Pressable>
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
  location: {
    fontSize: 18,
    marginBottom: 4,
  },
  button: {
    backgroundColor: '#2563eb',
    padding: 10,
    borderRadius: 8,
    marginTop: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});