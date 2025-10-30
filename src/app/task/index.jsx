import { FlatList, StyleSheet, Text, View } from "react-native";
import { TaskItem } from "../../components/TaskItem";
import { FokusButton } from "../../components/FokusButton";
import { IconPlus } from "../../components/Icons";
import { router } from "expo-router";
import useTaskContext from "../../components/context/useTaskContext";

 
export default function Task() {
 
    const { tasks, deleteTask } = useTaskContext();
 
 
    return (
        <View style={styles.container}>
            <View style={styles.wrapper}>
                <View style={styles.inner}>
                    <FlatList
                        data={tasks}
                        renderItem={({ item }) => <TaskItem
                            completed={item.completed}
                            text={item.description}
                            onPressDelete={() => deleteTask(item.id)}
                        />}
                        keyExtractor={item => item.id}
                        ItemSeparatorComponent={() => <View style={{height:8}} />}
                        ListHeaderComponent={<Text style={styles.text}>
                                                Lista de Tarefas:
                                            </Text>
                        }
                        ListFooterComponent={
                        <View style={{marginTop: 16}}>
                            <FokusButton title={'Adicionar Nova Tarefa'}
                                icon={<IconPlus />}
                                outline
                                onPress={() => router.navigate('/add-task')}
                        />
                        </View>
                        }
                    />
                </View>
            </View>
        </View>
    )
}
 
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#021123',
        alignItems: 'center'
    },
    wrapper: {
        flex: 1,
        width: '90%',
        paddingVertical: 40
    },
    text: {
        textAlign: 'center',
        color: '#fff',
        fontSize: 26,
        fontWeight: 'bold',
        marginBottom: 16
    },
    inner: {
        flex: 1,
    }
})
 