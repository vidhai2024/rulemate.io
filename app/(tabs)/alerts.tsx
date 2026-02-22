import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { ChevronRight, Clock } from 'lucide-react-native';

export default function Alerts() {
  const getTimeDisplay = (hoursAgo: number) => {
    if (hoursAgo < 24) {
      return `${hoursAgo}h ago`;
    } else if (hoursAgo < 48) {
      return 'Yesterday';
    } else {
      const daysAgo = Math.floor(hoursAgo / 24);
      const date = new Date();
      date.setDate(date.getDate() - daysAgo);
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const accountAlerts = [
    {
      id: 1,
      accountName: 'FTMO Challenge',
      accountType: '2 Step',
      messageCount: 5,
      lastUpdate: getTimeDisplay(2),
      logo: 'F',
      logoColor: '#ef4444',
      messages: [
        { time: getTimeDisplay(2), message: 'Daily loss limit warning: 4.2% used', type: 'warning' },
        { time: getTimeDisplay(4), message: 'Phase 1 progress: 85% complete', type: 'info' },
        { time: getTimeDisplay(6), message: 'News trading violation detected', type: 'violation' },
        { time: getTimeDisplay(8), message: 'Minimum trading days requirement met', type: 'success' },
        { time: getTimeDisplay(12), message: 'Account activated successfully', type: 'success' },
      ]
    },
    {
      id: 2,
      accountName: 'MyForexFunds',
      accountType: 'Instant',
      messageCount: 3,
      lastUpdate: getTimeDisplay(6),
      logo: 'M',
      logoColor: '#10b981',
      messages: [
        { time: getTimeDisplay(6), message: 'Profit target achieved: 8.5%', type: 'success' },
        { time: getTimeDisplay(18), message: 'Weekend position warning', type: 'warning' },
        { time: getTimeDisplay(36), message: 'Account funded successfully', type: 'success' },
      ]
    },
    {
      id: 3,
      accountName: 'The Funded Trader',
      accountType: '1 Step',
      messageCount: 7,
      lastUpdate: getTimeDisplay(1),
      logo: 'T',
      logoColor: '#f59e0b',
      messages: [
        { time: getTimeDisplay(1), message: 'Maximum drawdown alert: 8.2%', type: 'violation' },
        { time: getTimeDisplay(3), message: 'Consistency rule check passed', type: 'success' },
        { time: getTimeDisplay(5), message: 'Trading session extended', type: 'info' },
        { time: getTimeDisplay(12), message: 'Risk management violation', type: 'violation' },
        { time: getTimeDisplay(24), message: 'Phase completion: 92%', type: 'info' },
        { time: getTimeDisplay(48), message: 'Account verification complete', type: 'success' },
        { time: getTimeDisplay(72), message: 'Challenge started', type: 'info' },
      ]
    },
    {
      id: 4,
      accountName: 'Apex Trader',
      accountType: '2 Step',
      messageCount: 2,
      lastUpdate: getTimeDisplay(24),
      logo: 'A',
      logoColor: '#8b5cf6',
      messages: [
        { time: getTimeDisplay(24), message: 'Phase 2 requirements met', type: 'success' },
        { time: getTimeDisplay(48), message: 'Initial deposit processed', type: 'info' },
      ]
    },
    {
      id: 5,
      accountName: 'Topstep Futures',
      accountType: '1 Step',
      messageCount: 1,
      lastUpdate: getTimeDisplay(72),
      logo: 'TS',
      logoColor: '#06b6d4',
      messages: [
        { time: getTimeDisplay(72), message: 'Account setup completed', type: 'success' },
      ]
    },
  ];

  const getMessageTypeColor = (type: string) => {
    switch (type) {
      case 'violation': return '#ef4444';
      case 'warning': return '#f59e0b';
      case 'success': return '#10b981';
      case 'info': return '#3b82f6';
      default: return '#9ca3af';
    }
  };

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case '1 Step': return '#10b981';
      case '2 Step': return '#3b82f6';
      case 'Instant': return '#f59e0b';
      default: return '#9ca3af';
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Account Alerts</Text>
      <Text style={styles.subtitle}>Monitor all your trading accounts</Text>
      
      <ScrollView showsVerticalScrollIndicator={false} style={styles.content}>
        {accountAlerts.map((account) => (
          <TouchableOpacity key={account.id} style={styles.accountCard}>
            <View style={styles.accountHeader}>
              <View style={styles.accountInfo}>
                <View style={[styles.accountLogo, { backgroundColor: account.logoColor }]}>
                  <Text style={styles.accountLogoText}>{account.logo}</Text>
                </View>
                
                <View style={styles.accountDetails}>
                  <Text style={styles.accountName}>{account.accountName}</Text>
                  <View style={styles.accountMeta}>
                    <View style={[styles.accountTypeBadge, { backgroundColor: `${getAccountTypeColor(account.accountType)}20` }]}>
                      <Text style={[styles.accountTypeText, { color: getAccountTypeColor(account.accountType) }]}>
                        {account.accountType}
                      </Text>
                    </View>
                    <View style={styles.timeContainer}>
                      <Clock size={12} color="#9ca3af" />
                      <Text style={styles.lastUpdateText}>{account.lastUpdate}</Text>
                    </View>
                  </View>
                </View>
              </View>
              
              <View style={styles.accountActions}>
                <View style={styles.messageCounter}>
                  <Text style={styles.messageCountText}>{account.messageCount}</Text>
                </View>
                <ChevronRight size={20} color="#9ca3af" />
              </View>
            </View>
            
            {/* Recent Messages Preview */}
            <View style={styles.messagesPreview}>
              {account.messages.slice(0, 2).map((message, index) => (
                <View key={index} style={styles.messagePreview}>
                  <View style={[styles.messageIndicator, { backgroundColor: getMessageTypeColor(message.type) }]} />
                  <View style={styles.messageContent}>
                    <Text style={styles.messageText} numberOfLines={1}>{message.message}</Text>
                    <Text style={styles.messageTime}>{message.time}</Text>
                  </View>
                </View>
              ))}
              {account.messageCount > 2 && (
                <Text style={styles.moreMessagesText}>
                  +{account.messageCount - 2} more messages
                </Text>
              )}
            </View>
          </TouchableOpacity>
        ))}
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
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#9ca3af',
    marginBottom: 24,
  },
  content: {
    flex: 1,
  },
  accountCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  accountHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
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
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  accountLogoText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  accountDetails: {
    flex: 1,
  },
  accountName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
  },
  accountMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  accountTypeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 12,
  },
  accountTypeText: {
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lastUpdateText: {
    fontSize: 12,
    color: '#9ca3af',
    marginLeft: 4,
  },
  accountActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  messageCounter: {
    backgroundColor: '#ef4444',
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },
  messageCountText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  messagesPreview: {
    borderTopWidth: 1,
    borderTopColor: '#374151',
    paddingTop: 16,
  },
  messagePreview: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  messageIndicator: {
    width: 4,
    height: 32,
    borderRadius: 2,
    marginRight: 12,
  },
  messageContent: {
    flex: 1,
  },
  messageText: {
    fontSize: 14,
    color: '#ffffff',
    marginBottom: 4,
  },
  messageTime: {
    fontSize: 12,
    color: '#9ca3af',
  },
  moreMessagesText: {
    fontSize: 12,
    color: '#ef4444',
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 8,
  },
});