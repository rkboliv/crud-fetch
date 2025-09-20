import { View, Text, Button, StyleSheet } from "react-native";

export default function UserList({ users, onUserChanged }) {

    // Função para atualizar usuário (PUT)
    const updateUser = async (id) => {
        try {
            const response = await fetch(`http://TROCAR_POR_IP_LOCAL:3000/users/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: "Nome Atualizado",
                    email: "atualizado@gmail.com"
                })
            });
            
            await response.json(); // Converte a resposta
            onUserChanged();
        } catch (error) {
            console.error("Erro no PUT: ", error.message);
        }
    };

    // Função para remoção do usuário (DELETE)
    const deleteUser = async (id) => {
        try {
            await fetch(`http://TROCAR_POR_IP_LOCAL:3000/users/${id}`, {
                method: "DELETE"
            });
            onUserChanged(); // Recarregar a lista
        } catch (error) {
            console.error("Erro no DELETE: ", error.message);
        }
    };

    return (
        <View>
            {users.map(u => (
                <View key={u.id} style={styles.card}>
                    <Text style={styles.text}>{u.name} - {u.email}</Text>
                    
                    <View style={styles.buttonContainer}>
                        <Button 
                            title="Editar" 
                            onPress={() => updateUser(u.id)} 
                        />
                        <Button 
                            title="Excluir" 
                            onPress={() => deleteUser(u.id)} 
                            color="red"
                        />
                    </View>
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        padding: 15,
        margin: 10,
        backgroundColor: '#f9f9f9',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd'
    },
    text: {
        fontSize: 16,
        marginBottom: 10
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    }
});