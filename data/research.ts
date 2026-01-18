export interface Publication {
  id: string;
  title: string;
  authors: string; // List yourself and collaborators
  venue: string;   // Conference name (e.g., CVPR, NeurIPS) or "Pre-print"
  year: string;
  abstract: string;
  tags: string[];
  links: {
    paper?: string;
    code?: string;
    video?: string;
  };
}

export const publications: Publication[] = [
   {
    id: "1",
    title: "Rethinking Graph Attention on Small Datasets: When Attentionless Models Outperform GNNs ",
    authors: "Ankit S., et al.",
    venue: "",
    year: "2026",
    abstract: "Most GNN research focuses on massive datasets. However, in real-world scenarios with limited data (like bioinformatics), complex Message Passing and Attention often lead to overfitting and high inference latency. I decided to strip away the complexity to see what actually drives performance.",
    tags: ["Model Pruning","Inference Optimization", "Graph ML", "Architecture Simplification"],
    links: {
      paper: "https://arxiv.org/abs/example-2"
    }
  },
  {
    id: "2",
    title: "LightTopoGAT: Enhancing Graph Attention Networks with Topological Features for Efficient Graph Classification",
    authors: "Ankit S., et al.",
    venue: "arXiv Pre-print, December 2025, DOI: 10.48550/arXiv.2512.13617",
    year: "2025",
    abstract: "We propose a novel GNN architecture that leverages topological features to enhance graph attention networks for efficient graph classification. We engineered a method to boost node features by injecting structural metadata (Node Degree and Local Clustering Coefficients) directly into the learning process.",
    tags: ["GNN", "Topological", "Efficiency","MUTAG", "Graph Classification"],
    links: {
      paper: "https://doi.org/10.48550/arXiv.2512.13617",
      code: "https://github.com/Ankit-sharma-git/LightTopoGAT-GNN-"
    }
  },
 {
    id: "3",
    title: "An Empirical Study of Model Depth, Generalization, and Computational Efficiency in Residual Networks under Limited Data Settings",
    authors: "Ankit S., et al.",
    venue: "ResearchGate Pre-print, November 2025, DOI: 10.13140/RG.2.2.27923.54563",
    year: "2025",
    abstract: "The Computer Vision community often defaults to deep architectures like ResNet-50. However, these are designed for massive datasets (like ImageNet). In real-world scenarios—where data is scarce and hardware is limited—applying these deep models can be detrimental due to overfitting and computational waste.",
    tags: ["ResNet-18", "ResNet-34", "ResNet-50","CIFAR-10", "Computer Vision"],
    links: {
      paper: "https://www.researchgate.net/publication/399723574_An_Empirical_Study_of_Model_Depth_Generaliza-_tion_and_Computational_Efficiency_in_Residual_Networks_under_Limited_Data_Settings?channel=doi&linkId=696682cb5cc49c35ce7cf06e&showFulltext=true",
      code: "#"
    }
  },
];