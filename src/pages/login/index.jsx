import React from 'react';
import { useState } from 'react';
import { View, Text, Alert, TextInput, TouchableOpacity, ActivityIndicator, } from 'react-native';
import { TextInputMask } from 'react-native-masked-text';
import { MaterialIcons } from "@expo/vector-icons";
import { themas } from "../../global/themes";
import { style } from './style';

export function Cadastro() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [fone, setFone] = useState('');
    const [nascimento, setNascimento] = useState('');
    const [loading, setLoading] = useState(false);

    async function getCadastro() {
        try {
            setLoading(true);
            setTimeout(() => {
            if (!nome || !email || !fone || !nascimento) {
                Alert.alert('Atenção', 'Digite os campos obrigatórios');
                setLoading(false);
                return;
            }

                Alert.alert('Sucesso', 'Cadastro Realizado com Sucesso');
                setLoading(false);
            }, 3000);

        }
        catch (error) {
            Alert.alert('Erro', 'Erro ao Cadastrar');
        }
    }

    return (
        <View style={style.container}>
            <View style={style.boxTop}>
                <Text style={style.title}>Cadastro de Clientes</Text>
            </View>

            <View style={style.boxMid}>
                <Text style={style.titleInput}>Nome Completo</Text>
                <View style={style.boxInput}>
                    <TextInput
                        style={style.input}
                        value={nome}
                        onChangeText={setNome}
                    />

                    <MaterialIcons
                        name="person"
                        size={20}
                        color={themas.colors.gray}
                    />
                </View>

                <Text style={style.titleInput}>Email</Text>
                <View style={style.boxInput}>
                    <TextInput
                        style={style.input}
                        value={email}
                        onChangeText={setEmail}
                    />
                    <MaterialIcons
                        name="email"
                        size={20}
                        color={themas.colors.gray}
                    />
                </View>

                <Text style={style.titleInput}>Telefone</Text>
                <View style={style.boxInput}>
                    <TextInputMask
                        style={style.input}
                        value={fone}
                        onChangeText={setFone}
                        keyboardType='numeric'
                        type={'custom'}
                        options={{
                            mask: '(99) 99999-9999'
                        }}
                    />
                    <MaterialIcons
                        name="phone"
                        size={20}
                        color={themas.colors.gray}
                    />
                </View>

                <Text style={style.titleInput}>Data de Nascimento</Text>
                <View style={style.boxInput}>
                    <TextInputMask
                        style={style.input}
                        value={nascimento}
                        onChangeText={setNascimento}
                        keyboardType='numeric'
                        type={'datetime'}
                        options={{
                            format: 'DD/MM/YYYY'
                        }}
                    />
                    <MaterialIcons
                        name="date-range"
                        size={20}
                        color={themas.colors.gray}
                    />
                </View>
            </View>

            <View style={style.boxBottom}>
                <View>
                    <TouchableOpacity
                        style={style.button}
                        onPress={getCadastro}
                        disabled={loading}
                    >
                        {loading ? <ActivityIndicator color={'#ffff'} size={'small'} />
                        :
                        <Text style={style.textButton}>Cadastrar</Text>
                    }
                    </TouchableOpacity>
                </View>

            </View>
            
        </View>
    )
}