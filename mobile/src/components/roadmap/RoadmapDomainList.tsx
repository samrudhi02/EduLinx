import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RoadmapDomain, RoadmapNode } from '../../types/roadmap';
import { Theme, getStudentTheme } from '../../utils/theme';

interface RoadmapDomainListProps {
  domains: RoadmapDomain[];
  onSelectDomain: (domain: RoadmapDomain) => void;
  theme: Theme;
}

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2; // 2 columns with padding

export const RoadmapDomainList: React.FC<RoadmapDomainListProps> = ({ domains, onSelectDomain, theme }) => {
  const tc = getStudentTheme(theme);

  // Identify "Current Tracks" - Find all that are In Progress or have progress > 0
  const currentTracks = domains.filter(d => d.status === 'in_progress' || d.progress > 0);
  
  // Split domains into sections
  const roleDomains = domains.filter(d => d.type === 'role');
  const skillDomains = domains.filter(d => d.type === 'skill' || !d.type); // Fallback for legacy data

  // Helper to find current and last completed topics
  const findTopics = (node: RoadmapNode) => {
    let lastCompleted: string | null = null;
    let currentTopic: string | null = null;
    
    const traverse = (n: RoadmapNode): boolean => {
      if (n.isCompleted) {
        lastCompleted = n.title;
      } else if (!currentTopic && (!n.children || n.children.length === 0)) {
        currentTopic = n.title;
        return true; // Found current topic, stop traversal for current
      }
      
      if (n.children) {
        for (const child of n.children) {
           if (traverse(child)) return true;
        }
      }
      return false;
    };
    
    traverse(node);
    return { lastCompleted, currentTopic };
  };

  return (
    <View style={[styles.container, { backgroundColor: theme === 'dark' ? '#0f172a' : '#f8fafc' }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: tc.text }]}>Career Roadmap Track</Text>
      </View>

      <ScrollView contentContainerStyle={styles.listContainer} showsVerticalScrollIndicator={false}>
        {/* Current Track Section - Horizontal Scroll for multiple tracks */}
        {currentTracks.length > 0 && (
          <View style={styles.currentTrackSection}>
             <View style={styles.sectionHeaderRow}>
                <Text style={[styles.sectionTitle, { color: tc.text, marginBottom: 12 }]}>Current Track</Text>
                <Text style={[styles.viewAll, { color: tc.accent }]}>View All</Text>
             </View>
             
             <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 16 }}>
               {currentTracks.map((track) => {
                 const { lastCompleted, currentTopic } = findTopics(track.rootNode);
                 return (
                  <TouchableOpacity 
                    key={track.id}
                    style={[styles.currentTrackCard, { backgroundColor: tc.cardBg, borderColor: tc.cardBorder }]}
                    onPress={() => onSelectDomain(track)}
                  >
                    <View style={styles.currentTrackHeader}>
                      <View style={styles.trackIconTitle}>
                        <Ionicons name="scan-circle" size={24} color={track.color} style={{ marginRight: 8 }} />
                        <Text style={[styles.sectionLabel, { color: tc.textMuted }]}>Ongoing</Text>
                      </View>
                      <Ionicons name="arrow-forward-circle-outline" size={20} color={tc.accent} />
                    </View>

                    <Text style={[styles.currentTrackTitle, { color: tc.text }]} numberOfLines={1}>{track.title}</Text>
                    
                    <View style={styles.topicsContainer}>
                      {lastCompleted && (
                        <View style={styles.topicRow}>
                          <Ionicons name="checkmark-circle" size={16} color="#4caf50" style={{ marginRight: 6 }} />
                          <Text style={[styles.topicLabel, { color: tc.textMuted }]}>Done: </Text>
                          <Text style={[styles.topicValue, { color: tc.text }]} numberOfLines={1}>{lastCompleted}</Text>
                        </View>
                      )}
                      {currentTopic && (
                        <View style={styles.topicRow}>
                          <Ionicons name="play-circle" size={16} color={tc.accent} style={{ marginRight: 6 }} />
                          <Text style={[styles.topicLabel, { color: tc.textMuted }]}>Now: </Text>
                          <Text style={[styles.topicValue, { color: tc.text }]} numberOfLines={1}>{currentTopic}</Text>
                        </View>
                      )}
                    </View>
                    
                    <View style={styles.progressInfo}>
                      <Text style={[styles.moduleCount, { color: tc.textMuted }]}>
                        {track.completedModules}/{track.totalModules} modules
                      </Text>
                      <Text style={[styles.percentage, { color: tc.text }]}>{track.progress}%</Text>
                    </View>

                    <View style={styles.progressBarBg}>
                      <View style={[styles.progressBarFill, { width: `${track.progress}%`, backgroundColor: track.color }]} />
                    </View>
                  </TouchableOpacity>
                 );
               })}
             </ScrollView>
          </View>
        )}

        {/* Role Based Roadmaps Section */}
        {roleDomains.length > 0 && (
          <View>
             <Text style={[styles.sectionTitle, { color: tc.text }]}>Role Based Roadmaps</Text>
             <Text style={[styles.sectionSubtitle, { color: tc.textMuted }]}>Step-by-step guides for different roles</Text>
             
             <View style={styles.gridContainer}>
              {roleDomains.map((domain) => (
                <TouchableOpacity
                  key={domain.id}
                  style={[styles.gridCard, { backgroundColor: tc.cardBg, borderColor: tc.cardBorder }]}
                  onPress={() => onSelectDomain(domain)}
                >
                  <View style={[styles.gridIconContainer, { backgroundColor: domain.color + '15' }]}>
                    <Ionicons name={domain.icon} size={28} color={domain.color} />
                  </View>
                  <Text style={[styles.gridTitle, { color: tc.text }]} numberOfLines={2}>
                    {domain.title}
                  </Text>
                  <View style={styles.bookmarkIcon}>
                     <Ionicons name="bookmark-outline" size={16} color={tc.textMuted} />
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Skill Based Roadmaps Section */}
        {skillDomains.length > 0 && (
          <View style={{ marginTop: 8 }}>
             <Text style={[styles.sectionTitle, { color: tc.text }]}>Skill Based Roadmaps</Text>
             <Text style={[styles.sectionSubtitle, { color: tc.textMuted }]}>Master individual technologies</Text>
             
             <View style={styles.gridContainer}>
              {skillDomains.map((domain) => (
                <TouchableOpacity
                  key={domain.id}
                  style={[styles.gridCard, { backgroundColor: tc.cardBg, borderColor: tc.cardBorder }]}
                  onPress={() => onSelectDomain(domain)}
                >
                  <View style={[styles.gridIconContainer, { backgroundColor: domain.color + '15' }]}>
                    <Ionicons name={domain.icon} size={28} color={domain.color} />
                  </View>
                  <Text style={[styles.gridTitle, { color: tc.text }]} numberOfLines={2}>
                    {domain.title}
                  </Text>
                  <View style={styles.bookmarkIcon}>
                     <Ionicons name="bookmark-outline" size={16} color={tc.textMuted} />
                  </View>
                </TouchableOpacity>
              ))}
            </View>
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
    padding: 24,
    paddingBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  listContainer: {
    padding: 16,
    paddingTop: 0,
    paddingBottom: 100, // Ensure last item is visible above bottom nav
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
    marginTop: 8,
  },
  sectionSubtitle: {
    fontSize: 13,
    marginBottom: 16,
  },
  currentTrackSection: {
    marginBottom: 24,
  },
  // Current Track Card Styles (Horizontal)
  currentTrackCard: {
    width: width * 0.75, // 75% of screen width
    borderRadius: 20,
    padding: 16,
    marginRight: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  currentTrackHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  trackIconTitle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  viewAll: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 12,
  },
  currentTrackTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  topicsContainer: {
    marginBottom: 16,
    backgroundColor: 'rgba(0,0,0,0.02)',
    padding: 10,
    borderRadius: 12,
  },
  topicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  topicLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  topicValue: {
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  moduleCount: {
    fontSize: 12,
  },
  percentage: {
    fontSize: 12,
    fontWeight: '700',
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
    marginBottom: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  
  // Grid Styles
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridCard: {
    width: CARD_WIDTH,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 16,
    alignItems: 'flex-start',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
    height: 140, // Fixed height for uniformity
  },
  gridIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  gridTitle: {
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 20,
  },
  bookmarkIcon: {
    position: 'absolute',
    top: 16,
    right: 16,
  }
});
