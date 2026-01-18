export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string; // For a more detailed view if needed
  tags: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  category: 'Machine Learning' | 'Web Dev' | 'Research';
}

export const projects: Project[] = [
  {
    id: '1',
    title: "Emotion Aware AI System",
    description: "An implementation of Convolutional Neural Networks (CCNs) to detect human emotion with facial and audio features.",
    tags: ["PyTorch", "CNN", "OpenCV", "FER2013", "RAVDESS"],
    image: "/portfolio/public/Dynamic-FER-using-CNN-Model.png", 
    githubUrl: "https://github.com/Ankit-sharma-git/EmotionAwareAI",
    category: "Machine Learning"
  },
  {
    id: '2',
    title: "Comparative Analysis of ResNet Depth",
    description: "Performance vs. Depth Trade-offs: Benchmarking ResNet-18, 34, and 50 in Resource-Limited Settings. Empirical Study of Model Depth in CNNs. ",
    tags: ["TensorFlow", "Pandas", "ResNet", "CIFAR-10", "Neural Networks"],
    image: "/projects/style-transfer.jpg",
    githubUrl: "https://github.com/Ankit-sharma-git/ResNet_depth_study",
    liveUrl: "https://demo-nst.vercel.app",
    category: "Research"
  },
  {
    id: '3',
    title: "Portfolio Architecture",
    description: "The very site you are looking at—built for speed and SEO using Next.js 14 and Tailwind CSS.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    image: "/projects/portfolio.jpg",
    githubUrl: "https://github.com/Ankit-sharma-git?tab=repositories",
    category: "Web Dev"
  }
];