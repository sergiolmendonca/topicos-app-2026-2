import { StyleSheet, View } from 'react-native';

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from '@/constants/theme';

export default function testeScreen() {
    return (
        <View style={styles.container}>
            <ThemedView style={styles.titleContainer}>
                <ThemedText type="subtitle">Teste</ThemedText>
                <ThemedText style={styles.centerText} themeColor="textSecondary">
                Pagina de teste com texto teste
                </ThemedText>
            </ThemedView>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
  },
  titleContainer: {
    gap: Spacing.three,
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.six,
  },
  centerText: {
    textAlign: 'center',
  },
});