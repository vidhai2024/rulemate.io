import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { CircleCheck as CheckCircle, TriangleAlert as AlertTriangle, TrendingUp, Users } from 'lucide-react-native';

export default function Dashboard() {
  const [selectedView, setSelectedView] = useState<'compliance' | 'overview'>('compliance');

  const complianceRules = [
    { name: 'Daily Loss Limit', status: 'compliant', description: '5% max daily loss' },
    { name: 'Maximum Drawdown', status: 'compliant', description: '10% max drawdown' },
    { name: 'News Trading', status: 'violation', description: 'No trading during high impact news' },
    { name: 'Weekend Holdings', status: 'violation', description: 'No positions over weekend' },
    { name: 'Overnight Trading', status: 'compliant', description: 'Positions can be held overnight' },
    { name: 'Minimum Trading Days', status: 'compliant', description: '5 days minimum' },
  ];

  const notifications = [
    { time: '14:30', message: 'High Impact USD news in 30 minutes', type: 'warning' },
    { time: '16:00', message: 'Trading session ends in 2 hours', type: 'info' },
    { time: '09:15', message: 'Daily loss limit: 2.3% used', type: 'info' },
  ];

  const stats = [
    { label: 'Active Accounts', value: '3', icon: Users },
    { label: 'Profit Today', value: '+$1,247', icon: TrendingUp },
    { label: 'Compliance Score', value: '85%', icon: CheckCircle },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      
      {/* View Toggle */}
      <View style={styles.toggleContainer}>
        <TouchableOpacity
          style={[styles.toggleButton, selectedView === 'compliance' && styles.toggleButtonActive]}
          onPress={() => setSelectedView('compliance')}>
          <Text style={[styles.toggleText, selectedView === 'compliance' && styles.toggleTextActive]}>
            Compliance
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleButton, selectedView === 'overview' && styles.toggleButtonActive]}
          onPress={() => setSelectedView('overview')}>
          <Text style={[styles.toggleText, selectedView === 'overview' && styles.toggleTextActive]}>
            Overview
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.content}>
        {selectedView === 'compliance' ? (
          <>
            {/* Compliance Status */}
            <Text style={styles.sectionTitle}>Compliance Status</Text>
            {complianceRules.map((rule, index) => (
              <View key={index} style={styles.ruleCard}>
                <View style={styles.ruleHeader}>
                  <View style={styles.ruleIconContainer}>
                    {rule.status === 'compliant' ? (
                      <CheckCircle size={20} color="#10b981" style={styles.glowGreen} />
                    ) : (
                      <AlertTriangle size={20} color="#ef4444" style={styles.glowRed} />
                    )}
                  </View>
                  <View style={styles.ruleContent}>
                    <Text style={styles.ruleName}>{rule.name}</Text>
                    <Text style={styles.ruleDescription}>{rule.description}</Text>
                  </View>
                  <View style={[
                    styles.statusIndicator,
                    rule.status === 'compliant' ? styles.statusCompliant : styles.statusViolation
                  ]}>
                    <Text style={[
                      styles.statusText,
                      rule.status === 'compliant' ? styles.statusTextCompliant : styles.statusTextViolation
                    ]}>
                      {rule.status === 'compliant' ? 'OK' : 'ALERT'}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </>
        ) : (
          <>
            {/* Overview Stats */}
            <Text style={styles.sectionTitle}>Account Overview</Text>
            <View style={styles.statsContainer}>
              {stats.map((stat, index) => (
                <View key={index} style={styles.statCard}>
                  <stat.icon size={24} color="#ef4444" />
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>
          </>
        )}

        {/* Notifications */}
        <Text style={styles.sectionTitle}>Recent Notifications</Text>
        {notifications.map((notification, index) => (
          <View key={index} style={styles.notificationCard}>
            <View style={[
              styles.notificationIndicator,
              notification.type === 'warning' ? styles.warningIndicator : styles.infoIndicator
            ]} />
            <View style={styles.notificationContent}>
              <Text style={styles.notificationTime}>{notification.time}</Text>
              <Text style={styles.notificationMessage}>{notification.message}</Text>
            </View>
          </View>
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
    marginBottom: 20,
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  toggleButtonActive: {
    backgroundColor: '#ef4444',
  },
  toggleText: {
    color: '#9ca3af',
    fontWeight: '600',
  },
  toggleTextActive: {
    color: '#ffffff',
  },
  content: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
    marginTop: 8,
  },
  ruleCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  ruleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ruleIconContainer: {
    marginRight: 12,
  },
  glowGreen: {
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },
  glowRed: {
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },
  ruleContent: {
    flex: 1,
  },
  ruleName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  ruleDescription: {
    fontSize: 14,
    color: '#9ca3af',
  },
  statusIndicator: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusCompliant: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
  },
  statusViolation: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  statusTextCompliant: {
    color: '#10b981',
  },
  statusTextViolation: {
    color: '#ef4444',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#9ca3af',
    textAlign: 'center',
  },
  notificationCard: {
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
  notificationIndicator: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: 16,
  },
  warningIndicator: {
    backgroundColor: '#ef4444',
  },
  infoIndicator: {
    backgroundColor: '#3b82f6',
  },
  notificationContent: {
    flex: 1,
  },
  notificationTime: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 4,
  },
  notificationMessage: {
    fontSize: 14,
    color: '#ffffff',
    lineHeight: 20,
  },
});