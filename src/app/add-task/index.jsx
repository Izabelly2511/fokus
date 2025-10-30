import { Text, View, TextInput, Pressable, StyleSheet, KeyboardAvoidingView,
Platform, TouchableWithoutFeedback, Keyboard } from "react-native";
import { IconSave } from "../../components/Icons";
import useTaskContext from "../../components/context/useTaskContext";
import { useState } from "react";
import { router } from "expo-router";
 
export default function AddTask(){
 
    const { addTasks } = useTaskContext();
    const [description, setDescription] = useState();
 
    const submitTask = () => {
        if (!description){
            return
        }
        addTasks(description);
        setDescription('');
        router.navigate('/task')
    }
 
    return(
        <KeyboardAvoidingView  
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={styles.inner}>
                <Text style={styles.text}>
                    Adicionar tarefa:
                </Text>
                <Text style={styles.label}>
                    Em que você está trabalhando?
                </Text>
                <TextInput
                    style={styles.input}
                    numberOfLines={5}
                    multiline={true}
                    value={description}
                    onChangeText={setDescription}
                />
                <View style={styles.action}>
                <Pressable style={styles.button} onPress={submitTask}>
                    <IconSave />
                    <Text>
                        Salvar
                    </Text>
                </Pressable>
                </View>
            </View>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    )
}
 
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#021123',
        alignItems: 'center',
        gap: 25,
        justifyContent: 'center'
    },
    text: {
        color: '#fff',
        fontSize: 26,
        textAlign: 'center'
    },
    inner: {
        backgroundColor: '#98a0a8',
        borderRadius: 8,
        width: '90%',
        padding: 16,
        gap: 32
    },
    label:{
        fontSize: 18,
        fontWeight: 600,
        textAlign: 'center'
 
    },
    input:{
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 16,
        height: 150
    },
    action:{
        justifyContent:'flex-end',
        flexDirection:'row',
    },
    button:{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    }
   
})

