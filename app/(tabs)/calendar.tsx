import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Calendar as CalendarIcon, Clock } from 'lucide-react-native';

export default function Calendar() {
  const [selectedDate, setSelectedDate] = useState(15);

  const calendarDays = Array.from({ length: 31 }, (_, i) => i + 1);
  const activeDays = [8, 12, 15, 18, 22, 25, 29];

  const upcomingNews = [
    {
      time: '14:30',
      currency: 'USD',
      event: 'Federal Reserve Interest Rate Decision',
      impact: 'High',
      impactColor: '#ef4444',
    },
    {
      time: '15:00',
      currency: 'EUR',
      event: 'European Central Bank Press Conference',
      impact: 'High',
      impactColor: '#ef4444',
    },
    {
      time: '16:30',
      currency: 'GBP',
      event: 'Bank of England Monetary Policy',
      impact: 'Medium',
      impactColor: '#f59e0b',
    },
    {
      time: '18:00',
      currency: 'JPY',
      event: 'Japanese Trade Balance',
      impact: 'Low',
      impactColor: '#10b981',
    },
    {
      time: '20:15',
      currency: 'CAD',
      event: 'Canadian Employment Change',
      impact: 'Medium',
      impactColor: '#f59e0b',
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calendar</Text>
      
      {/* Calendar Grid */}
      <View style={styles.calendarContainer}>
        <View style={styles.calendarHeader}>
          <Text style={styles.monthYear}>December 2024</Text>
        </View>
        
        <View style={styles.weekdays}>
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
            <Text key={index} style={styles.weekday}>{day}</Text>
          ))}
        </View>
        
        <View style={styles.daysGrid}>
          {calendarDays.map((day) => (
            <TouchableOpacity
              key={day}
              style={[
                styles.dayCell,
                selectedDate === day && styles.selectedDay,
                activeDays.includes(day) && styles.activeDay,
              ]}
              onPress={() => setSelectedDate(day)}>
              <Text style={[
                styles.dayText,
                selectedDate === day && styles.selectedDayText,
                activeDays.includes(day) && styles.activeDayText,
              ]}>
                {day}
              </Text>
              {activeDays.includes(day) && <View style={styles.activeDot} />}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Upcoming News */}
      <View style={styles.newsSection}>
        <Text style={styles.sectionTitle}>Upcoming News Events</Text>
        <Text style={styles.selectedDateText}>December {selectedDate}, 2024</Text>
        
        <ScrollView showsVerticalScrollIndicator={false} style={styles.newsList}>
          {upcomingNews.map((news, index) => (
            <View key={index} style={styles.newsCard}>
              <View style={styles.newsTime}>
                <Clock size={16} color="#9ca3af" />
                <Text style={styles.timeText}>{news.time}</Text>
              </View>
              
              <View style={styles.newsContent}>
                <View style={styles.newsHeader}>
                  <View style={styles.currencyContainer}>
                    <Text style={styles.currency}>{news.currency}</Text>
                  </View>
                  <View style={[styles.impactTag, { backgroundColor: `${news.impactColor}20` }]}>
                    <Text style={[styles.impactText, { color: news.impactColor }]}>
                      {news.impact}
                    </Text>
                  </View>
                </View>
                
                <Text style={styles.eventText}>{news.event}</Text>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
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
  calendarContainer: {
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  calendarHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  monthYear: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  weekdays: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  weekday: {
    fontSize: 14,
    fontWeight: '600',
    color: '#9ca3af',
    textAlign: 'center',
    width: 32,
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  dayCell: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 4,
    position: 'relative',
  },
  activeDay: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
  },
  selectedDay: {
    backgroundColor: '#ef4444',
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
  },
  dayText: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: '500',
  },
  activeDayText: {
    color: '#ef4444',
    fontWeight: '600',
  },
  selectedDayText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  activeDot: {
    position: 'absolute',
    bottom: 2,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#ef4444',
  },
  newsSection: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  selectedDateText: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 16,
  },
  newsList: {
    flex: 1,
  },
  newsCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  newsTime: {
    alignItems: 'center',
    marginRight: 16,
    minWidth: 60,
  },
  timeText: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 4,
    fontWeight: '600',
  },
  newsContent: {
    flex: 1,
  },
  newsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  currencyContainer: {
    backgroundColor: '#374151',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 12,
  },
  currency: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  impactTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  impactText: {
    fontSize: 11,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  eventText: {
    fontSize: 14,
    color: '#ffffff',
    lineHeight: 20,
  },
});