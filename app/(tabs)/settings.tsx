import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Plus, ChevronRight, User, Building2, Trash2 } from 'lucide-react-native';

export default function Settings() {
  const [accounts, setAccounts] = useState([
    {
      id: 1,
      name: 'Account 1: FTMO',
      type: '2 Step Challenge',
      balance: '$100,000',
      status: 'Active',
      logo: 'F',
    },
    {
      id: 2,
      name: 'Account 2: MyForexFunds',
      type: 'Instant Funding',
      balance: '$50,000',
      status: 'Active',
      logo: 'M',
    },
    {
      id: 3,
      name: 'Account 3: The Funded Trader',
      type: '1 Step Challenge',
      balance: '$25,000',
      status: 'Pending',
      logo: 'T',
    },
  ]);

  const menuItems = [
    { icon: User, title: 'Profile Settings', subtitle: 'Manage your personal information' },
    { icon: Building2, title: 'Trading Preferences', subtitle: 'Configure your trading rules' },
    { icon: User, title: 'Notifications', subtitle: 'Customize alert preferences' },
    { icon: User, title: 'Security', subtitle: 'Password and authentication' },
    { icon: User, title: 'Support', subtitle: 'Help and contact information' },
  ];

  const removeAccount = (accountId: number) => {
    setAccounts(accounts.filter(account => account.id !== accountId));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      
      <ScrollView showsVerticalScrollIndicator={false} style={styles.content}>
        {/* Account Management Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Management</Text>
          
          {accounts.map((account) => (
            <View key={account.id} style={styles.accountCard}>
              <View style={styles.accountInfo}>
                <View style={styles.accountLogo}>
                  <Text style={styles.accountLogoText}>{account.logo}</Text>
                </View>
                
                <View style={styles.accountDetails}>
                  <Text style={styles.accountName}>{account.name}</Text>
                  <Text style={styles.accountType}>{account.type}</Text>
                  <View style={styles.accountMeta}>
                    <Text style={styles.accountBalance}>{account.balance}</Text>
                    <View style={[
                      styles.statusBadge,
                      account.status === 'Active' ? styles.statusActive : styles.statusPending
                    ]}>
                      <Text style={[
                        styles.statusText,
                        account.status === 'Active' ? styles.statusTextActive : styles.statusTextPending
                      ]}>
                        {account.status}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
              
              <View style={styles.accountActions}>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => removeAccount(account.id)}>
                  <Trash2 size={16} color="#ef4444" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.chevronButton}>
                  <ChevronRight size={20} color="#9ca3af" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
          
          {/* Add Account Button */}
          <TouchableOpacity style={styles.addAccountButton}>
            <Plus size={24} color="#ef4444" />
            <Text style={styles.addAccountText}>Add Account</Text>
          </TouchableOpacity>
        </View>

        {/* Menu Items Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>General Settings</Text>
          
          {menuItems.map((item, index) => (
            <TouchableOpacity key={index} style={styles.menuItem}>
              <View style={styles.menuItemIcon}>
                <item.icon size={20} color="#ef4444" />
              </View>
              
              <View style={styles.menuItemContent}>
                <Text style={styles.menuItemTitle}>{item.title}</Text>
                <Text style={styles.menuItemSubtitle}>{item.subtitle}</Text>
              </View>
              
              <ChevronRight size={20} color="#9ca3af" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 20,
  },
  content: {
    flex: 1,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  accountCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  accountInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  accountLogo: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#ef4444',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  accountLogoText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  accountDetails: {
    flex: 1,
  },
  accountName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  accountType: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 8,
  },
  accountMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  accountBalance: {
    fontSize: 14,
    fontWeight: '600',
    color: '#10b981',
    marginRight: 12,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusActive: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
  },
  statusPending: {
    backgroundColor: 'rgba(249, 158, 11, 0.2)',
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  statusTextActive: {
    color: '#10b981',
  },
  statusTextPending: {
    color: '#f59e0b',
  },
  accountActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deleteButton: {
    padding: 8,
    marginRight: 8,
  },
  chevronButton: {
    padding: 4,
  },
  addAccountButton: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#ef4444',
    borderStyle: 'dashed',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  addAccountText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ef4444',
    marginLeft: 8,
  },
  menuItem: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  menuItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  menuItemSubtitle: {
    fontSize: 14,
    color: '#9ca3af',
  },
});