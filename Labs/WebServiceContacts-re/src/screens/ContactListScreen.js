
import React, {
    useCallback, useEffect,
    useState
} from 'react';
  
  import {
    ActivityIndicator,
    FlatList, Pressable, StyleSheet,
    Text,
    View
} from 'react-native';
  
  import { getUsers } from '../api/usersApi';
import ContactRow from '../components/ContactRow';
  
  export default function ContactListScreen({ navigation }) {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
  
    const loadUsers = useCallback(async () => {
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
    }, []);
  
    useEffect(() => {
      loadUsers();
    }, [loadUsers]);
  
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
          <Text style={styles.error}>
            Error: {error}
          </Text>
  
          <Pressable
            style={styles.retryButton}
            onPress={loadUsers}
          >
            <Text style={styles.retryText}>
              Retry
            </Text>
          </Pressable>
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
  
    retryButton: {
      marginTop: 16,
      backgroundColor: '#6200ee',
      paddingHorizontal: 24,
      paddingVertical: 10,
      borderRadius: 6,
    },
  
    retryText: {
      color: '#ffffff',
      fontWeight: '600',
    },
  });
  