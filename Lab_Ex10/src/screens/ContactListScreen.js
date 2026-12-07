
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import ContactRow from '../components/ContactRow';
import { getUsers } from '../api/usersApi';

export default function ContactListScreen({ navigation }) {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadUsers();
    }, []);

    async function loadUsers() {
        try {
            setLoading(true);
            setError(null);

            const data = await getUsers();
            setUsers(data);
        } catch (err) {
            setError(err.message || 'Unable to load contacts.');
        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" />
                <Text style={styles.message}>
                    Loading contacts...
                </Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.center}>
                <Text style={styles.error}>Error: {error}</Text>
            </View>
        );
    }

    return (
        <FlatList
            data={users}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
                <ContactRow
                    user={item}
                    onPress={() =>
                        navigation.navigate('Details', {
                            userId: item.id,
                        })
                    }
                />
            )}
        />
    );
}

const styles = StyleSheet.create({
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },
    message: {
        marginTop: 12,
    },
    error: {
        color: '#b00020',
        textAlign: 'center',
    },
});
