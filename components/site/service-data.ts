import type { LucideIcon } from 'lucide-react';
import { Bot, BrainCircuit, CircuitBoard, Code2, Factory, Radio } from 'lucide-react';

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  icon: LucideIcon;
  capabilities: string[];
  applications: string[];
  technologies: string[];
};

export const services: Service[] = [
  {
    slug: 'humanoid-robotics', title: 'Humanoid Robotics Development', shortTitle: 'Humanoid Robotics', icon: Bot,
    summary: 'Explore intelligent humanoid systems through robotics software, embedded intelligence, motion control, and human-robot interaction.',
    description: 'We explore and develop humanoid robotic technologies combining mechanical engineering, embedded systems, robotics software, artificial intelligence, and intelligent control systems. Development is capability-focused and shaped around the application and validation needs.',
    capabilities: ['Humanoid robot architecture', 'Robotics software engineering', 'Motion and control systems', 'Embedded systems development', 'Sensor integration', 'Computer vision and perception', 'Human-robot interaction', 'AI and intelligent robotics', 'Hardware and software integration'],
    applications: ['Research and development', 'Human–robot interaction', 'Inspection and assistance concepts', 'Robotics education and prototyping'],
    technologies: ['ROS 2', 'C++', 'Python', 'Computer vision', 'Real-time control', 'Simulation'],
  },
  {
    slug: 'embedded-systems', title: 'Embedded Systems', shortTitle: 'Embedded', icon: CircuitBoard,
    summary: 'Reliable firmware and connected hardware, engineered from the microcontroller up.',
    description: 'From early prototypes to production-ready firmware, we build embedded systems that bring sensors, actuators, and compute together with predictable behavior.',
    capabilities: ['Embedded C/C++ development', 'Microcontroller programming', 'Firmware architecture and updates', 'RTOS-based applications', 'PCB and board bring-up support', 'Hardware–software integration'],
    applications: ['Connected products', 'Industrial sensing', 'Control units', 'Edge devices and gateways'],
    technologies: ['C / C++', 'STM32', 'ESP32', 'FreeRTOS', 'I²C / SPI / UART', 'CAN / BLE'],
  },
  {
    slug: 'ai-intelligent-systems', title: 'AI & Intelligent Systems', shortTitle: 'AI systems', icon: BrainCircuit,
    summary: 'Practical machine learning and perception that make connected systems more capable.',
    description: 'We design AI features for real products, from data and model workflows to computer vision and integration with the systems around them.',
    capabilities: ['Machine-learning application development', 'Computer vision', 'Edge inference integration', 'Intelligent workflow automation', 'Model evaluation and monitoring', 'AI product prototyping'],
    applications: ['Visual inspection', 'Anomaly detection', 'Decision support', 'Intelligent devices'],
    technologies: ['Python', 'PyTorch', 'OpenCV', 'ONNX', 'Edge AI', 'Model APIs'],
  },
  {
    slug: 'software-development', title: 'Advanced Software Development', shortTitle: 'Software Development', icon: Code2,
    summary: 'Powerful, scalable software platforms and custom digital products for businesses ready to innovate, automate, and grow.',
    description: 'We engineer advanced software across web and mobile applications, enterprise platforms, backend and API systems, AI-powered products, and cloud architecture. Our work includes ongoing maintenance and support so solutions can evolve with the people and operations they serve.',
    capabilities: ['Full-stack application development', 'Custom software platforms', 'Web application development', 'Mobile application development', 'Enterprise software', 'AI-powered applications', 'Backend and API engineering', 'Cloud and real-time systems', 'Software maintenance and support'],
    applications: ['Operations platforms', 'Customer applications', 'Engineering tools', 'Connected product dashboards'],
    technologies: ['TypeScript', 'React', 'Next.js', 'Node.js', 'MongoDB', 'Cloud platforms'],
  },
  {
    slug: 'iot-solutions', title: 'IoT Solutions', shortTitle: 'IoT', icon: Radio,
    summary: 'Connected devices and data platforms for visibility across products and operations.',
    description: 'We connect devices, communication layers, and cloud software into maintainable IoT systems, from edge data capture through management interfaces.',
    capabilities: ['Device and gateway integration', 'Telemetry and event pipelines', 'Remote monitoring dashboards', 'Device provisioning and management', 'Cloud-connected hardware', 'Security-conscious IoT architecture'],
    applications: ['Asset monitoring', 'Smart infrastructure', 'Connected equipment', 'Remote operations'],
    technologies: ['MQTT', 'HTTP / REST', 'BLE', 'Wi-Fi', 'Node.js', 'Cloud IoT services'],
  },
  {
    slug: 'industrial-automation', title: 'Industrial Automation', shortTitle: 'Automation', icon: Factory,
    summary: 'Control, sensing, and software integration for smarter industrial workflows.',
    description: 'We help engineering teams connect controls, sensors, machines, and software to make industrial processes more observable and easier to improve.',
    capabilities: ['Automation system integration', 'Industrial control software', 'Sensor and actuator integration', 'Machine data acquisition', 'Monitoring and operator interfaces', 'Process automation support'],
    applications: ['Smart manufacturing', 'Equipment monitoring', 'Material handling', 'Industrial process visibility'],
    technologies: ['PLC integration', 'Modbus', 'OPC UA', 'Industrial Ethernet', 'SCADA interfaces', 'Edge gateways'],
  },
];

export const industries = ['Manufacturing', 'Healthcare', 'Automotive', 'Smart infrastructure', 'Logistics', 'Agriculture', 'Education & research', 'Industrial engineering'];

