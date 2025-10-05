import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export function DrawerInstructions() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.iconContainer}>
        <IconSymbol size={32} name="hand.draw" color={colors.tint} />
      </View>
      <Text style={[styles.title, { color: colors.text }]}>
        Drawer Navigation
      </Text>
      <Text style={[styles.subtitle, { color: colors.text }]}>
        Try these gestures:
      </Text>
      <View style={styles.instructions}>
        <View style={styles.instruction}>
          <IconSymbol size={20} name="arrow.left" color={colors.tint} />
          <Text style={[styles.instructionText, { color: colors.text }]}>
            Swipe right from left edge to open drawer
          </Text>
        </View>
        <View style={styles.instruction}>
          <IconSymbol size={20} name="arrow.right" color={colors.tint} />
          <Text style={[styles.instructionText, { color: colors.text }]}>
            Swipe left or tap overlay to close drawer
          </Text>
        </View>
        <View style={styles.instruction}>
          <IconSymbol size={20} name="line.3.horizontal" color={colors.tint} />
          <Text style={[styles.instructionText, { color: colors.text }]}>
            Tap menu button in header to open drawer
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    borderRadius: 12,
    margin: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 16,
    opacity: 0.8,
  },
  instructions: {
    gap: 12,
  },
  instruction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  instructionText: {
    fontSize: 14,
    flex: 1,
  },
});
