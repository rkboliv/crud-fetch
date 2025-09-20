import {useState} from "react";
import {View, TextInput, Button, StyleSheet} from "react-native";

export default function UserForm({onUserAdded}){
    const [name, setname] = useState("");
    const [email, setEmail] = useState("");


    //Função de aadicionar usuário (POST)
    const addUser = async () => {
        if (!name || !email) return; // Se um dos campos vazio sai
        try {
            await fetch("http:TROCAR_POR_IP_LOCAL:300/users",{
                method: "POST", //Inserir novo registro
                headers: {"Content-Type":"application/json"},
                body: JSON.stringify({name,email}) //CONVERTE OBJETO json
            });
            setname(""); //Limpo campo Name
            setEmail(""); //Limpo campo Email
            onUserAdded(); //Recaregar lista de usuário

        } catch (error){
            console.error("eRROR POST:", error.message);

        }
    };
    return(
        <View style={StyleSheet.form}>
            <TextInput
            style={styles.input} placeholder="Nome"
            value={name}onChangeText={setEmail}/>
            <Button title= "Adiciona usuário" onPress={addUser} />
                    </View>
    );
}

const styles = StyleSheet.create({
    form: {marginBottom: 20},
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        marginBottom: 10,
        borderRadius: 5,

    }
});