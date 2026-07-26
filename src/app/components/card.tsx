import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';

interface QuoteCardProps {
  quote: string;
  author: string;
}

export default function QuoteCard({ quote, author }: QuoteCardProps) {
  return (
    <View style={styles.card}>
      {/* Decorative Quote Icon */}
      <Ionicons name='qr-code-outline' size={28} color="#4f46e5" style={styles.icon} />
      
      {/* Quote Text */}
      <Text style={styles.quoteText}>"{quote}"</Text>
      
      {/* Author Text */}
      <Text style={styles.authorText}>— {author}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    marginVertical: 12,
    marginHorizontal: 16,
    // Subtle shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    // Elevation for Android
    elevation: 4,
    // Accent border on the left
    borderLeftWidth: 4,
    borderLeftColor: '#4f46e5',
  },
  icon: {
    marginBottom: 8,
    opacity: 0.8,
  },
  quoteText: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#1f2937',
    lineHeight: 24,
    marginBottom: 16,
  },
  authorText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4b5563',
    textAlign: 'right',
  },
});