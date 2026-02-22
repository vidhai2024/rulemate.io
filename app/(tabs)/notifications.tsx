// app/(tabs)/notifications.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../providers/AuthProvider';

type Notification = { id: string; title: string; body: string; read: boolean; created_at: string };

export default function Notifications() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<Notification[]>([]);

  useEffect(() => {
    let mounted = true;
    if (!user) {
      setLoading(false);
      return;
    }
    (async () => {
      setLoading(true);
      const { data } = await supabase
        .from('notifications')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      if (mounted) setItems(data || []);
      setLoading(false);
    })();

    return () => {
      mounted = false;
    };
  }, [user]);

  const dismiss = async (id: string) => {
    // mark as read locally and on server for quick UX
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, read: true } : p)));
    await supabase.from('notifications').update({ read: true }).eq('id', id);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
        <Text style={{ marginTop: 8 }}>Loading notifications...</Text>
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.center}>
        <Text>Please sign in to see notifications.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.row, item.read ? styles.read : null]}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: item.read ? '400' : '700' }}>{item.title}</Text>
              <Text style={{ color: '#666', marginTop: 4 }}>{item.body}</Text>
            </View>
            <TouchableOpacity onPress={() => dismiss(item.id)} style={styles.dismissBtn} accessibilityRole="button">
              <Text style={{ color: '#0a84ff' }}>{item.read ? 'Dismissed' : 'Dismiss'}</Text>
            </TouchableOpacity>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: '#eee' }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  container: { flex: 1, padding: 12 },
  row: { paddingVertical: 12, flexDirection: 'row', alignItems: 'center' },
  read: { opacity: 0.6 },
  dismissBtn: { marginLeft: 12, padding: 8 },
});
