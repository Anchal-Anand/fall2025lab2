// ToDoList.jsx
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ToDoList({ tasks }) {
  return (
    <ScrollView style={styles.listContainer}>
      {tasks.map((item, index) => (
        <View key={index} style={styles.taskItem}>
          <Text style={styles.taskText}>{item}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  listContainer: {
    marginBottom: 20,
  },
  taskItem: {
    backgroundColor: '#fff',
    padding: 10,
    marginBottom: 8,
    borderRadius: 5,
  },
  taskText: {
    fontSize: 16,
  },
});
