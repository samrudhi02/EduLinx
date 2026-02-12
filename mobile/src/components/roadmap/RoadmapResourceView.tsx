import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Linking, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { RoadmapNode, RoadmapResource } from '../../types/roadmap';
import { Theme, getStudentTheme } from '../../utils/theme';

interface RoadmapResourceViewProps {
  node: RoadmapNode;
  onBack: () => void;
  theme: Theme;
}

export const RoadmapResourceView: React.FC<RoadmapResourceViewProps> = ({ node, onBack, theme }) => {
  const tc = getStudentTheme(theme);

  const handleOpenLink = async (url: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    }
  };

  const renderResourceIcon = (type: RoadmapResource['type']) => {
    switch (type) {
      case 'video': return 'play-circle';
      case 'article': return 'document-text';
      case 'course': return 'school';
      default: return 'link';
    }
  };

  const renderResourceSection = (type: RoadmapResource['type'], title: string) => {
    const resources = node.resources?.filter(r => r.type === type) || [];
    if (resources.length === 0) return null;

    return (
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: tc.text }]}>{title}</Text>
        {resources.map((resource, idx) => (
          <TouchableOpacity
            key={resource.id}
            style={[styles.resourceCard, { backgroundColor: tc.cardBg, borderColor: tc.cardBorder }]}
            onPress={() => handleOpenLink(resource.url)}
          >
            <View style={[styles.iconContainer, { backgroundColor: tc.neutralBg }]}>
              <Ionicons name={renderResourceIcon(resource.type)} size={24} color={tc.accent} />
            </View>
            <View style={styles.resourceInfo}>
              <Text style={[styles.resourceTitle, { color: tc.text }]}>{resource.title}</Text>
              <View style={styles.metaContainer}>
                <Text style={[styles.metaText, { color: tc.textMuted }]}>{resource.platform}</Text>
                {resource.duration && (
                  <>
                    <Text style={[styles.metaText, { color: tc.textMuted }]}> • </Text>
                    <Ionicons name="time-outline" size={12} color={tc.textMuted} />
                    <Text style={[styles.metaText, { color: tc.textMuted }]}> {resource.duration}</Text>
                  </>
                )}
              </View>
            </View>
            <Ionicons name="open-outline" size={20} color={tc.textMuted} />
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: tc.cardBorder }]}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={tc.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: tc.text }]} numberOfLines={1}>{node.title}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.introCard, { backgroundColor: tc.cardBg, borderColor: tc.cardBorder }]}>
          <Text style={[styles.nodeTitle, { color: tc.text }]}>{node.title}</Text>
          <Text style={[styles.nodeDescription, { color: tc.textMuted }]}>
            {node.description || 'Master this concept with the curated resources below.'}
          </Text>
        </View>

        {renderResourceSection('video', 'Video Tutorials')}
        {renderResourceSection('article', 'Articles & Documentation')}
        {renderResourceSection('course', 'Free Courses')}

        {(!node.resources || node.resources.length === 0) && (
          <View style={styles.emptyState}>
            <Ionicons name="library-outline" size={48} color={tc.textMuted} />
            <Text style={[styles.emptyText, { color: tc.textMuted }]}>No resources available for this topic yet.</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  backButton: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  introCard: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 24,
  },
  nodeTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
  },
  nodeDescription: {
    fontSize: 14,
    lineHeight: 22,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    marginLeft: 4,
  },
  resourceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  resourceInfo: {
    flex: 1,
    marginRight: 12,
  },
  resourceTitle: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 12,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyText: {
    marginTop: 12,
    fontSize: 14,
    textAlign: 'center',
  },
});
