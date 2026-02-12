export interface RoadmapResource {
  id: string;
  title: string;
  url: string;
  type: 'video' | 'article' | 'course';
  platform: string;
  duration?: string;
}

export interface RoadmapNode {
  id: string;
  title: string;
  description?: string;
  children?: RoadmapNode[];
  resources?: RoadmapResource[];
  isCompleted?: boolean; // Track completion status
  status?: 'locked' | 'available' | 'in_progress' | 'completed'; // More granular status for nodes
}

export interface RoadmapDomain {
  id: string;
  title: string;
  description: string;
  icon: any; // Ionicons name
  color: string;
  rootNode: RoadmapNode;
  
  // Progress tracking fields
  progress: number; // 0-100
  totalModules: number;
  completedModules: number;
  estimatedTime: string;
  status: 'not_started' | 'in_progress' | 'completed';
  type: 'role' | 'skill'; // New field for categorization
}
