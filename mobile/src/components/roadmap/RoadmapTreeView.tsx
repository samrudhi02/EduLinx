import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, LayoutAnimation, Platform, UIManager, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RoadmapDomain, RoadmapNode } from '../../types/roadmap';
import { Theme, getStudentTheme } from '../../utils/theme';

if (Platform.OS === 'android') {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

interface RoadmapTreeViewProps {
  domain: RoadmapDomain;
  onNodeSelect: (node: RoadmapNode) => void;
  onBack: () => void;
  theme: Theme;
}

const { width } = Dimensions.get('window');

export const RoadmapTreeView: React.FC<RoadmapTreeViewProps> = ({ domain, onNodeSelect, onBack, theme }) => {
  const tc = getStudentTheme(theme);
  // Expand all by default or just root? User wants "expand or collapse nodes".
  // Let's expand root by default.
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set([domain.rootNode.id]));

  const toggleNode = (nodeId: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId);
    } else {
      newExpanded.add(nodeId);
    }
    setExpandedNodes(newExpanded);
  };

  const renderNode = (node: RoadmapNode, depth: number = 0, isLast: boolean = false, parentId?: string) => {
    const isExpanded = expandedNodes.has(node.id);
    const hasChildren = node.children && node.children.length > 0;
    
    // Node Styling based on depth and status
    const isRoot = depth === 0;
    const isMainTopic = depth === 1;
    
    let nodeBgColor = '#fff';
    let borderColor = '#e2e8f0';
    let textColor = '#0f172a';
    
    if (node.isCompleted) {
      nodeBgColor = '#22c55e'; // Green
      borderColor = '#16a34a';
      textColor = '#ffffff';
    } else if (node.status === 'in_progress') {
      nodeBgColor = '#3b82f6'; // Blue
      borderColor = '#2563eb';
      textColor = '#ffffff';
    } else if (hasChildren) {
       nodeBgColor = theme === 'dark' ? '#1e293b' : '#f1f5f9';
       borderColor = theme === 'dark' ? '#334155' : '#cbd5e1';
       textColor = theme === 'dark' ? '#f8fafc' : '#0f172a';
    } else {
       nodeBgColor = theme === 'dark' ? '#0f172a' : '#ffffff';
       borderColor = theme === 'dark' ? '#334155' : '#e2e8f0';
       textColor = theme === 'dark' ? '#f8fafc' : '#0f172a';
    }

    return (
      <View key={node.id} style={[styles.nodeWrapper, { alignItems: 'center' }]}>
        {/* Connection Line from Parent */}
        {!isRoot && (
           <View style={[styles.verticalLine, { height: 20, backgroundColor: '#94a3b8' }]} />
        )}

        <TouchableOpacity 
          style={[
            styles.roadmapNode,
            { 
              backgroundColor: nodeBgColor,
              borderColor: borderColor,
              width: isRoot ? width - 60 : (isMainTopic ? width - 80 : width - 100),
              paddingVertical: isRoot ? 20 : 16,
              borderRadius: isRoot ? 24 : 16,
              borderWidth: isRoot || isMainTopic ? 2 : 1,
            }
          ]}
          onPress={() => {
            if (hasChildren) {
              toggleNode(node.id);
            } else {
              onNodeSelect(node);
            }
          }}
          activeOpacity={0.8}
        >
          <View style={styles.nodeContent}>
             <Text style={[
               styles.nodeText, 
               { 
                 color: textColor,
                 fontSize: isRoot ? 20 : (isMainTopic ? 18 : 16),
                 fontWeight: isRoot ? '800' : (isMainTopic ? '700' : '500'),
               }
             ]}>
               {node.title}
             </Text>
             {node.description && isMainTopic && (
                <Text style={[styles.nodeDescription, { color: textColor, opacity: 0.8 }]}>{node.description}</Text>
             )}
          </View>
          
          {/* Status Badge or Expand Icon */}
          <View style={styles.nodeIcons}>
             {node.isCompleted && (
                <Ionicons name="checkmark-circle" size={24} color={nodeBgColor === '#fff' ? '#22c55e' : '#fff'} />
             )}
             {!node.isCompleted && hasChildren && (
                <Ionicons 
                  name={isExpanded ? "chevron-up-circle" : "chevron-down-circle"} 
                  size={24} 
                  color={textColor} 
                  style={{ opacity: 0.7 }}
                />
             )}
          </View>
        </TouchableOpacity>

        {/* Children Recursion */}
        {hasChildren && isExpanded && (
          <View style={styles.childrenContainer}>
            {/* Vertical Line connecting children */}
            <View style={[styles.verticalLine, { position: 'absolute', top: 0, bottom: 0, left: '50%', width: 2, backgroundColor: '#e2e8f0', marginLeft: -1 }]} />
            
            {node.children!.map((child, idx) => 
              renderNode(child, depth + 1, idx === node.children!.length - 1, node.id)
            )}
          </View>
        )}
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
        <Text style={[styles.headerTitle, { color: tc.text }]}>{domain.title}</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.treeContainer}>
           <Text style={[styles.rootLabel, { color: tc.textMuted }]}>Start</Text>
           {renderNode(domain.rootNode)}
           <View style={[styles.verticalLine, { height: 40, backgroundColor: '#94a3b8' }]} />
           <View style={[styles.endMarker, { borderColor: '#94a3b8' }]}>
              <Ionicons name="trophy" size={20} color="#94a3b8" />
           </View>
        </View>
        
        {/* Footer padding */}
        <View style={{ height: 100 }} />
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
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: 20,
    borderBottomWidth: 1,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  scrollContent: {
    padding: 16,
    paddingTop: 32,
    alignItems: 'center',
  },
  treeContainer: {
    width: '100%',
    alignItems: 'center',
  },
  rootLabel: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  nodeWrapper: {
    alignItems: 'center',
    width: '100%',
  },
  verticalLine: {
    width: 2,
    backgroundColor: '#cbd5e1',
  },
  roadmapNode: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    zIndex: 10,
  },
  nodeContent: {
    flex: 1,
    marginRight: 12,
  },
  nodeText: {
    textAlign: 'left',
  },
  nodeDescription: {
    fontSize: 12,
    marginTop: 4,
  },
  nodeIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  childrenContainer: {
    width: '100%',
    alignItems: 'center',
    paddingTop: 0,
    position: 'relative', // For the background line
  },
  endMarker: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    zIndex: 5,
  }
});
