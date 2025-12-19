import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  // Main textbook sidebar - this matches the navbar configuration
  textbookSidebar: [
    'intro',
    'hardware-requirements',
    {
      type: 'category',
      label: 'Module 1: ROS 2 Fundamentals',
      items: [
        'module-1-ros2/week-1-2-intro-physical-ai',
        'module-1-ros2/week-3-5-ros2-fundamentals',
      ],
    },
    {
      type: 'category',
      label: 'Module 2: Simulation',
      items: [
        'module-2-simulation/week-6-7-gazebo',
      ],
    },
    {
      type: 'category',
      label: 'Module 3: NVIDIA Isaac',
      items: [
        'module-3-isaac/week-8-10-nvidia-isaac',
      ],
    },
    {
      type: 'category',
      label: 'Module 4: Vision-Language-Action',
      items: [
        'module-4-vla/week-11-12-humanoid-dev',
        'module-4-vla/week-13-conversational',
      ],
    },
    'assessments',
  ],
};

export default sidebars;