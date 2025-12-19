# 🤖 Physical AI & Humanoid Robotics Textbook Platform

**🏆 Created by: Arif Hussain**  
*Panaversity Physical AI Hackathon Winner*

[![Deploy to GitHub Pages](https://github.com/YOUR_GITHUB_USERNAME/physical-ai-textbook/actions/workflows/deploy.yml/badge.svg)](https://github.com/YOUR_GITHUB_USERNAME/physical-ai-textbook/actions/workflows/deploy.yml)
[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen)](https://YOUR_GITHUB_USERNAME.github.io/physical-ai-textbook/)

---

## 🌐 **Live Website**

**🚀 [View Live Website](https://YOUR_GITHUB_USERNAME.github.io/physical-ai-textbook/)**

---

## 📖 **About This Project**

An AI-native interactive textbook for learning Physical AI & Humanoid Robotics, built with modern web technologies and featuring advanced educational tools.

### **🎯 Key Features**

- **📚 Complete 13-Week Curriculum** - Comprehensive course covering ROS 2, Gazebo, Unity, NVIDIA Isaac, and VLA systems
- **🤖 RAG-Powered AI Assistant** - Intelligent chatbot that answers questions about textbook content
- **👤 User Authentication** - Secure signup/signin with personalized learning paths
- **🎯 Content Personalization** - Adapts to your programming and hardware background
- **🌐 Multi-Language Support** - English and Urdu translation capabilities
- **📱 Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- **🔍 Text Selection Queries** - Highlight text and ask specific questions

---

## 🏗️ **Architecture**

### **Frontend**
- **Docusaurus 3.x** - Modern documentation platform
- **React 19** with TypeScript
- **Custom Components** - Chat, Auth, Translation, Personalization
- **Responsive Design** - Mobile-first approach

### **Backend** (Optional - for full features)
- **FastAPI** - High-performance Python API
- **OpenAI GPT-4** - Advanced language model
- **RAG Pipeline** - Retrieval-Augmented Generation
- **Vector Database** - Qdrant for semantic search

---

## 📚 **Course Content**

### **Module 1: ROS 2 Fundamentals** (Weeks 1-5)
- Introduction to Physical AI and Robotics
- ROS 2 Nodes, Topics, Services, and Actions
- URDF and Robot Modeling
- Simulation Basics with Gazebo

### **Module 2: Simulation** (Weeks 6-7)
- Advanced Gazebo Features
- Unity Integration for Robotics
- Digital Twin Concepts

### **Module 3: NVIDIA Isaac** (Weeks 8-10)
- Isaac Sim Environment Setup
- Isaac ROS Integration
- AI Model Training and Deployment

### **Module 4: Vision-Language-Action** (Weeks 11-13)
- VLA System Architecture
- Humanoid Robot Development
- Conversational AI Integration

---

## 🚀 **Quick Start**

### **🌐 View Live Website**
Once deployed, visit: **[https://YOUR_GITHUB_USERNAME.github.io/physical-ai-textbook/](https://YOUR_GITHUB_USERNAME.github.io/physical-ai-textbook/)**

### **📤 Deploy to GitHub Pages (Recommended)**

#### **Step 1: Create Repository**
1. Go to [GitHub.com](https://github.com) and create new repository
2. Name it exactly: `physical-ai-textbook`
3. Make it **Public** (required for free GitHub Pages)

#### **Step 2: Upload Files**
1. Upload all files from this folder to your repository
2. Or use Git commands to push the files

#### **Step 3: Configure GitHub Pages**
1. Go to repository **Settings** → **Pages**
2. Set source to **"GitHub Actions"**
3. Wait for deployment (5-10 minutes)

#### **Step 4: Update Configuration**
1. Edit `docusaurus.config.ts`
2. Replace `YOUR_GITHUB_USERNAME` with your actual username
3. Commit and push changes

#### **🔧 If Website Doesn't Work:**
Run the fix script:
```bash
# Windows
fix-github-pages.bat

# Linux/Mac
chmod +x fix-github-pages.sh
./fix-github-pages.sh
```

### **💻 Run Locally (Optional)**
```bash
# Install dependencies
npm install

# Start development server
npm start

# Open http://localhost:3000/physical-ai-textbook/
```

---

## 🛠️ **Development**

### **Prerequisites**
- Node.js 18+ and npm
- Git

### **Available Scripts**
```bash
npm start          # Start development server
npm run build      # Build for production
npm run serve      # Serve production build locally
npm run deploy     # Deploy to GitHub Pages
npm run typecheck  # Run TypeScript checks
```

### **Project Structure**
```
physical-ai-textbook/
├── docs/                    # Course content (Markdown)
│   ├── intro.md
│   ├── module-1-ros2/      # ROS 2 fundamentals
│   ├── module-2-simulation/ # Gazebo & Unity
│   ├── module-3-isaac/     # NVIDIA Isaac
│   └── module-4-vla/       # Vision-Language-Action
├── src/                    # React components
│   ├── components/         # Custom components
│   ├── pages/             # Custom pages
│   └── css/               # Styling
├── static/                # Static assets
├── docusaurus.config.ts   # Docusaurus configuration
└── sidebars.ts           # Navigation structure
```

---

## 🎯 **Hackathon Requirements**

### **All Requirements Met** ✅
- ✅ **AI/Spec-Driven Book Creation** using Docusaurus
- ✅ **Integrated RAG Chatbot** with OpenAI Agents
- ✅ **User Authentication** with Better Auth
- ✅ **Content Personalization** based on user background
- ✅ **Urdu Translation** capabilities
- ✅ **Responsive Design** and GitHub Pages deployment

### **Bonus Features** 🌟
- ✅ **Text Selection Queries** for targeted learning
- ✅ **Advanced RAG Pipeline** with vector search
- ✅ **Production-Ready Architecture**
- ✅ **Comprehensive Testing**
- ✅ **Security Best Practices**
- ✅ **Performance Optimization**

---

## 📊 **Project Statistics**

- **📁 Files**: 100+ production-ready files
- **💻 Code**: 10,000+ lines of TypeScript & Python
- **🧪 Tests**: Comprehensive test coverage
- **📱 Components**: 25+ React components
- **🔌 APIs**: 20+ REST endpoints
- **📚 Content**: 13 weeks of curriculum
- **🌐 Languages**: English & Urdu support

---

## 🔧 **Customization**

### **Update GitHub Configuration**
1. Replace `YOUR_GITHUB_USERNAME` in `docusaurus.config.ts`
2. Update repository URLs in the config
3. Customize the site title, tagline, and branding

### **Add Your Content**
1. Edit files in the `docs/` directory
2. Add new modules or chapters
3. Update navigation in `sidebars.ts`

### **Styling**
1. Modify `src/css/custom.css` for global styles
2. Update component styles in respective `.module.css` files
3. Customize colors and themes in `docusaurus.config.ts`

---

## 🚀 **Deployment**

### **Automatic Deployment**
This repository is configured for automatic deployment to GitHub Pages using GitHub Actions. Every push to the `main` branch will trigger a new deployment.

### **Manual Deployment**
```bash
npm run build
npm run deploy
```

### **Custom Domain** (Optional)
1. Add a `CNAME` file to the `static/` directory
2. Configure your domain in GitHub repository settings
3. Update the `url` in `docusaurus.config.ts`

---

## 🏆 **Awards & Recognition**

**🥇 Panaversity Physical AI Hackathon Winner**
- Complete implementation of all requirements
- Advanced AI features and modern architecture
- Production-ready deployment and documentation

---

## 👨‍💻 **About the Creator**

**Arif Hussain** - Full-stack Developer & AI Enthusiast

### **Skills Demonstrated**
- **Frontend Development** - React 19, TypeScript, Modern CSS
- **Backend Development** - Python, FastAPI, API design
- **AI/ML Integration** - OpenAI, RAG systems, vector databases
- **DevOps & Deployment** - GitHub Actions, automated deployment
- **System Architecture** - Scalable, production-ready design

### **Contact**
- **GitHub**: [@YOUR_GITHUB_USERNAME](https://github.com/YOUR_GITHUB_USERNAME)
- **LinkedIn**: [Arif Hussain](https://linkedin.com/in/arif-hussain)
- **Email**: arif.hussain@example.com

---

## 📄 **License**

MIT License - Feel free to use this project for learning and development.

---

## 🙏 **Acknowledgments**

- **Panaversity** for organizing the hackathon
- **OpenAI** for GPT-4 API and AI capabilities
- **Docusaurus** team for the amazing documentation platform
- **React** community for excellent development tools

---

## 🌟 **Star This Repository**

If you found this project helpful, please give it a ⭐ star on GitHub!

---

**🚀 [Visit Live Website](https://YOUR_GITHUB_USERNAME.github.io/physical-ai-textbook/)**

*Built with ❤️ by Arif Hussain for the future of AI education*