import { Service } from '@/lib/types';

export const services: Service[] = [
  {
    id: 'cbt',
    title: 'Cognitive Behavioral Therapy (CBT)',
    description:
      'Evidence-based approach to identify and change negative thought patterns and behaviors.',
    icon: 'brain',
    fullDescription:
      'Cognitive Behavioral Therapy is a highly effective, goal-oriented treatment that focuses on the connection between thoughts, feelings, and behaviors. Through CBT, we work together to identify unhelpful thinking patterns and develop practical strategies to overcome challenges.',
    duration: '50 minutes',
    price: '$150',
  },
  {
    id: 'anxiety',
    title: 'Anxiety Management',
    description:
      'Learn practical techniques to manage anxiety, reduce stress, and regain control of your life.',
    icon: 'heart',
    fullDescription:
      'Anxiety can feel overwhelming, but you don\'t have to face it alone. Using evidence-based techniques including mindfulness, breathing exercises, and cognitive restructuring, we\'ll develop a personalized plan to help you manage anxiety and build resilience.',
    duration: '50 minutes',
    price: '$150',
  },
  {
    id: 'couples',
    title: 'Couples Therapy',
    description:
      'Strengthen your relationship through improved communication and conflict resolution.',
    icon: 'users',
    fullDescription:
      'Whether you\'re facing communication challenges, trust issues, or simply want to deepen your connection, couples therapy provides a safe space to explore your relationship dynamics and develop healthier patterns together.',
    duration: '75 minutes',
    price: '$200',
  },
  {
    id: 'trauma',
    title: 'Trauma Recovery',
    description:
      'Compassionate, trauma-informed care to help you heal and move forward.',
    icon: 'shield',
    fullDescription:
      'Trauma can have lasting effects on your mental health and wellbeing. Using trauma-focused approaches like EMDR and somatic therapy, we create a safe, supportive environment for healing at your own pace.',
    duration: '60 minutes',
    price: '$175',
  },
  {
    id: 'depression',
    title: 'Depression Treatment',
    description:
      'Comprehensive support to help you overcome depression and rediscover joy.',
    icon: 'sun',
    fullDescription:
      'Depression affects every aspect of life, but recovery is possible. Through a combination of therapeutic approaches tailored to your needs, we\'ll work together to understand your depression and develop effective coping strategies.',
    duration: '50 minutes',
    price: '$150',
  },
  {
    id: 'mindfulness',
    title: 'Mindfulness-Based Therapy',
    description:
      'Develop present-moment awareness and reduce stress through mindfulness practices.',
    icon: 'leaf',
    fullDescription:
      'Mindfulness-Based Therapy combines traditional therapy with meditation and mindfulness practices to help you develop greater awareness, reduce stress, and improve emotional regulation.',
    duration: '50 minutes',
    price: '$150',
  },
];
