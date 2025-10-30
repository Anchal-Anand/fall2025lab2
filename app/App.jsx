// App.jsx
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ToDoForm from './ToDoForm';
import ToDoList from './ToDoList';

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState(['Buy groceries', 'Walk the dog', 'Read a book']);

  const addTask = () => {
    if (task.trim() !== '') {
      setTasks([...tasks, task]);
      setTask('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My To-Do List</Text>
      <ToDoList tasks={tasks} />
      <ToDoForm task={task} setTask={setTask} addTask={addTask} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});
