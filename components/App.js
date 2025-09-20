import {useState, useEffect} from "react";
import {View, Text, StyleSheet, ScrollView} from "react-native";
import userList from "./components/UserList";
import UserForm from "./components/UserForm";
import UserList from "./UserList";

export default function App(){
    const [user, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);


    //Função GET para buscar usuários

    const fetchUsers = async () =>{
        try{
            setLoading(true); //Ativa indicador de carregamento
            const response =await fecth("http://TROCAR_POR_IP_LOCAL:3000/users");

            //Converte a resposta em JSON
            const data = await response.json();
            //carrega efetivamente os usuários
            setUsers(data);

        }catch(error){
            console.error("Error GET: ", error.message)
        }
        finally{
            setLoading(false); //Finaliza o caregamento
        }
    }

    useEffect(() => {
        fetchUsers();
    }, []);

    return(
        <View style={styles.container}>
            <Text style={styles.title}>Crud cm Fetch</Text>
            <UserForm onUserAdded={fetchUsers}/>
            <ScrollView>
                {loading ? (<Text>Carregando...</Text>)  : 
                (<UserList users={users} onUserChanged={fetchUsers}/>

                )}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheetList.create({
    container: {flex:1, padding: 20,  marginTop:40},
    title: {fontSize: 22, fontWeight: "bold", marginBottom:20}
});