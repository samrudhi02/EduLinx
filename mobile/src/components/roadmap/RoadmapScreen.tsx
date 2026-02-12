import React, { useState, useEffect } from 'react';
import { View, BackHandler } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RoadmapDomain, RoadmapNode } from '../../types/roadmap';
import { ROADMAP_DATA } from '../../data/roadmapData';
import { RoadmapDomainList } from './RoadmapDomainList';
import { RoadmapTreeView } from './RoadmapTreeView';
import { RoadmapResourceView } from './RoadmapResourceView';
import { Theme } from '../../utils/theme';

// Duplicate type to avoid circular dependency with App.tsx
export type StudentScreen = 'login' | 'signup' | 'dashboard' | 'mentorship' | 'career' | 'opportunities' | 'profile' | 'resume' | 'gamification' | 'chat';

interface RoadmapScreenProps {
  navigateTo: (screen: StudentScreen) => void;
  theme: Theme;
  BottomNavComponent: React.ComponentType<any>;
}

export const RoadmapScreen: React.FC<RoadmapScreenProps> = ({ navigateTo, theme, BottomNavComponent }) => {
  const [currentView, setCurrentView] = useState<'list' | 'tree' | 'resource'>('list');
  const [domains, setDomains] = useState<RoadmapDomain[]>(ROADMAP_DATA);
  const [selectedDomainId, setSelectedDomainId] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load progress from storage
  useEffect(() => {
    const loadProgress = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem('roadmap_progress');
        if (jsonValue != null) {
          const storedDomains: RoadmapDomain[] = JSON.parse(jsonValue);
          
          // Merge stored progress with fresh ROADMAP_DATA structure
          const mergedDomains = ROADMAP_DATA.map(staticDomain => {
            const storedDomain = storedDomains.find(d => d.id === staticDomain.id);
            if (!storedDomain) return staticDomain;

            // Helper to get all completed node IDs from stored domain
            const completedNodeIds = new Set<string>();
            const traverseStored = (node: RoadmapNode) => {
              if (node.isCompleted) completedNodeIds.add(node.id);
              node.children?.forEach(traverseStored);
            };
            traverseStored(storedDomain.rootNode);

            // Helper to apply completion to static domain nodes
            const applyCompletion = (node: RoadmapNode): RoadmapNode => {
              const children = node.children?.map(applyCompletion);
              return {
                ...node,
                isCompleted: completedNodeIds.has(node.id),
                children
              };
            };

            const newRoot = applyCompletion(staticDomain.rootNode);

            return {
              ...staticDomain,
              status: storedDomain.status,
              progress: storedDomain.progress,
              completedModules: storedDomain.completedModules,
              rootNode: newRoot
            };
          });
          
          setDomains(mergedDomains);
        }
      } catch(e) {
        console.error("Failed to load roadmap progress", e);
      } finally {
        setIsLoaded(true);
      }
    };
    
    loadProgress();
  }, []);

  // Save progress to storage whenever domains change
  useEffect(() => {
    const saveProgress = async () => {
      if (!isLoaded) return; // Don't save initial state if not loaded
      try {
        const jsonValue = JSON.stringify(domains);
        await AsyncStorage.setItem('roadmap_progress', jsonValue);
      } catch (e) {
        console.error("Failed to save roadmap progress", e);
      }
    };

    saveProgress();
  }, [domains, isLoaded]);

  // Derived state
  const selectedDomain = domains.find(d => d.id === selectedDomainId) || null;
  
  // Find node in selected domain
  const findNode = (root: RoadmapNode, id: string): RoadmapNode | null => {
    if (root.id === id) return root;
    if (root.children) {
      for (const child of root.children) {
        const found = findNode(child, id);
        if (found) return found;
      }
    }
    return null;
  };

  const selectedNode = (selectedDomain && selectedNodeId) ? findNode(selectedDomain.rootNode, selectedNodeId) : null;

  const handleDomainSelect = (domain: RoadmapDomain) => {
    setSelectedDomainId(domain.id);
    setCurrentView('tree');
    
    // Auto-start if not started
    if (domain.status === 'not_started') {
        updateDomainStatus(domain.id, 'in_progress');
    }
  };

  const handleNodeSelect = (node: RoadmapNode) => {
    setSelectedNodeId(node.id);
    setCurrentView('resource');
  };

  const handleBackToDomains = () => {
    setSelectedDomainId(null);
    setCurrentView('list');
  };

  const handleBackToTree = () => {
    setSelectedNodeId(null);
    setCurrentView('tree');
  };

  // State Updates
  const updateDomainStatus = (domainId: string, status: 'not_started' | 'in_progress' | 'completed') => {
      setDomains(prev => prev.map(d => 
          d.id === domainId ? { ...d, status, progress: status === 'in_progress' && d.progress === 0 ? 1 : d.progress } : d
      ));
  };

  const handleCompleteNode = (nodeId: string) => {
      if (!selectedDomainId) return;

      setDomains(prev => prev.map(d => {
          if (d.id !== selectedDomainId) return d;

          // Recursive update node
          const updateNode = (n: RoadmapNode): RoadmapNode => {
              if (n.id === nodeId) return { ...n, isCompleted: true };
              if (n.children) {
                  return { ...n, children: n.children.map(updateNode) };
              }
              return n;
          };

          const newRoot = updateNode(d.rootNode);
          
          // Recalculate progress
          // Simple heuristic: count completed nodes vs total nodes
          let total = 0;
          let completed = 0;
          const count = (n: RoadmapNode) => {
              total++;
              if (n.isCompleted) completed++;
              n.children?.forEach(count);
          };
          count(newRoot);
          
          const newProgress = Math.round((completed / total) * 100);

          return {
              ...d,
              rootNode: newRoot,
              completedModules: completed,
              totalModules: total, // Update total in case it was static
              progress: newProgress,
              status: newProgress === 100 ? 'completed' : 'in_progress'
          };
      }));
      
      // Go back to tree after completing? Or stay?
      // User might want to see the checkmark.
      // Let's stay on resource view but it will show "Completed".
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        {currentView === 'list' && (
          <RoadmapDomainList 
            domains={domains} 
            onSelectDomain={handleDomainSelect} 
            theme={theme} 
          />
        )}
        
        {currentView === 'tree' && selectedDomain && (
          <RoadmapTreeView 
            domain={selectedDomain} 
            onNodeSelect={handleNodeSelect} 
            onBack={handleBackToDomains} 
            theme={theme} 
          />
        )}

        {currentView === 'resource' && selectedNode && (
          <RoadmapResourceView 
            node={selectedNode} 
            onBack={handleBackToTree} 
            theme={theme}
            onComplete={handleCompleteNode}
            isCompleted={selectedNode.isCompleted || false}
          />
        )}
      </View>
      
      <BottomNavComponent current="career" navigateTo={navigateTo} theme={theme} />
    </View>
  );
};
