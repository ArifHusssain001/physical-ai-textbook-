import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // Main textbook sidebar with all content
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

  // Individual module sidebars for focused navigation
  module1Sidebar: [
    'intro',
    {
      type: 'category',
      label: 'Module 1: ROS 2 Fundamentals',
      items: [
        'module-1-ros2/week-1-2-intro-physical-ai',
        'module-1-ros2/week-3-5-ros2-fundamentals',
      ],
    },
  ],

  module2Sidebar: [
    'intro',
    {
      type: 'category',
      label: 'Module 2: Simulation',
      items: [
        'module-2-simulation/week-6-7-gazebo',
      ],
    },
  ],

  module3Sidebar: [
    'intro',
    {
      type: 'category',
      label: 'Module 3: NVIDIA Isaac',
      items: [
        'module-3-isaac/week-8-10-nvidia-isaac',
      ],
    },
  ],

  module4Sidebar: [
    'intro',
    {
      type: 'category',
      label: 'Module 4: Vision-Language-Action',
      items: [
        'module-4-vla/week-11-12-humanoid-dev',
        'module-4-vla/week-13-conversational',
      ],
    },
  ],
};

export default sidebars;
