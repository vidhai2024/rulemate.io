// app/account-type-selection.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { supabase } from '../lib/supabase';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useAuth } from './providers/AuthProvider';

type AccountType = { id: string; firm_id: string; name: string; description?: string };

export default function AccountTypeSelection() {
  const params = useLocalSearchParams<{ firmId: string }>();
  const { firmId } = params;
  const router = useRouter();
  const { user } = useAuth();

  const [types, setTypes] = useState<AccountType[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<string | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      setFetchError(null);
      if (!firmId) {
        // no firm chosen, redirect back
        router.replace('/prop-firm-selection' as any);
        return;
      }
      const { data, error } = await supabase
        .from('account_types')
        .select('*')
        .eq('firm_id', firmId)
        .order('name');
      if (error) {
        console.error('fetch account types error', error);
        if (mounted) {
          setFetchError('Failed to load account types. Please go back and try again.');
        }
      } else if (mounted) {
        setTypes(data || []);
      }
      setLoading(false);
    })();
    return () => {
      mounted = false;
    };
  }, [firmId]);

  const handleContinue = async () => {
    if (!user) {
      Alert.alert('Sign in required', 'Please sign in to save preferences.');
      router.replace('/login' as any);
      return;
    }
    try {
      // upsert the profile (creates or updates the profile row)
      const updates = {
        id: user.id,
        preferred_firm: firmId ?? null,
        preferred_account_type: selected ?? null,
      };
      const { error } = await supabase.from('profiles').upsert(updates);
      if (error) throw error;
      router.replace('/' as any); // go to main tabs
    } catch (err: any) {
      console.error('save profile error', err);
      Alert.alert('Error', err.message || String(err));
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={{ marginTop: 12 }}>Loading account types...</Text>
      </View>
    );
  }

  if (fetchError) {
    return (
      <View style={styles.center}>
        <Text style={{ color: 'red', textAlign: 'center', padding: 20 }}>{fetchError}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Pick an account type</Text>
      <FlatList
        data={types}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const active = item.id === selected;
          return (
            <TouchableOpacity
              style={[styles.row, active && styles.rowActive]}
              onPress={() => setSelected(item.id)}
              accessibilityLabel={`Select account type ${item.name}`}
              accessibilityRole="button"
            >
              <View style={{ flex: 1 }}>
                <Text style={[styles.name, active && { color: '#0a84ff' }]}>{item.name}</Text>
                <Text style={styles.desc}>{item.description}</Text>
              </View>
              {active && <Text style={{ color: '#0a84ff' }}>✓</Text>}
            </TouchableOpacity>
          );
        }}
      />
      <TouchableOpacity
        style={[styles.continue, !selected && styles.continueDisabled]}
        onPress={handleContinue}
        accessibilityRole="button"
        disabled={!selected}
      >
        <Text style={{ color: '#fff', fontWeight: '700' }}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  heading: { fontSize: 20, fontWeight: '700', marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  rowActive: { backgroundColor: '#f0f8ff' },
  name: { fontSize: 16, fontWeight: '600' },
  desc: { color: '#666', marginTop: 4 },
  continue: { marginTop: 12, backgroundColor: '#0a84ff', padding: 14, alignItems: 'center', borderRadius: 8 },
  continueDisabled: { backgroundColor: '#ccc' },
});
