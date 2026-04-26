import {useState} from 'react';
import {View, Text, Pressable, StyleSheet} from 'react-native';

export default function PackingList(){
    const [packedItems, setPackedItems] = useState({
        shirts: false,
        shoes: false,
        toothbrush: false,
        camera: false,
        map: false,
    });

    function toggleItem(item){
        setPackedItems({
            ...packedItems,
            [item]: !packedItems[item],
        });
    }

    return (
        <View style={styles.card}>
            <Text style={styles.title}>Packing List</Text>
            <Pressable onPress={() => toggleItem('shirts')}>
                <Text style={styles.item}>
                    👕 T-Shirts {packedItems.shirts ? '✓' : ''}
                </Text>
            </Pressable>

            <Pressable onPress={() => toggleItem('shoes')}>
                <Text style={styles.item}>
                    👟 Shoes {packedItems.shoes ? '✓' : ''}
                </Text>
            </Pressable>

            <Pressable onPress={() => toggleItem('toothbrush')}>
                <Text style={styles.item}>
                    🪥 Toothbrush {packedItems.toothbrush ? '✓' : ''}
                </Text>
            </Pressable>

            <Pressable onPress={() => toggleItem('camera')}>
                <Text style={styles.item}>
                    📷 Camera {packedItems.camera ? '✓' : ''}
                </Text>
            </Pressable>

            <Pressable onPress={() => toggleItem('map')}>
                <Text style={styles.item}>
                    🗺️ Map {packedItems.map ? '✓' : ''}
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
  item: {
    fontSize: 18,
    marginBottom: 10,
  },
});