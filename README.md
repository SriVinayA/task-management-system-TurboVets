# 🚀 Secure Task Management System

A comprehensive full-stack task management application built with NX monorepo architecture, featuring secure role-based access control (RBAC), modern UI, and scalable backend infrastructure.

## 📋 Overview

The Secure Task Management System is a modern web application that enables organizations to manage tasks efficiently with granular permission controls. Built using an NX monorepo architecture, it provides a scalable foundation for enterprise-level task management.

### Key Features

- **Role-Based Access Control**: Three-tier role system (Admin, Manager, User)
- **Secure Authentication**: JWT-based authentication with automatic token refresh
- **Real-time Updates**: Live task status updates across the organization
- **Responsive Design**: Mobile-first design with Material Design components
- **Scalable Architecture**: Microservices-ready with clear separation of concerns

## 🏗️ Architecture

### Technology Stack

#### Frontend
- **Framework**: Angular 19 with standalone components
- **State Management**: NgRx with Entity Adapter
- **UI Library**: Angular Material 19
- **Styling**: SCSS with responsive design
- **HTTP Client**: Angular HTTP client with interceptors

#### Backend
- **Framework**: NestJS 10
- **Database**: SQLite (development) / PostgreSQL (production ready)
- **ORM**: TypeORM with decorators
- **Authentication**: JWT with Passport.js
- **Validation**: Class-validator and class-transformer

#### DevOps & Tooling
- **Monorepo**: NX 21 with distributed task execution
- **Package Manager**: npm with workspaces
- **Code Quality**: ESLint + Prettier

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd task-management-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the backend server**
   ```bash
   npm run serve:backend
   ```

4. **Start the frontend application**
   ```bash
   # In a new terminal
   npm run serve:frontend
   ```

5. **Access the application**
   - Frontend: http://localhost:4200
   - Backend API: http://localhost:3000

### Demo Accounts

The system comes pre-configured with demo accounts:

| Role | Email | Password | Capabilities |
|------|--------|----------|--------------|
| Admin | admin@taskmanager.com | admin123 | Full system access, user management |
| Manager | manager@taskmanager.com | manager123 | Task management, team oversight |
| User | user@taskmanager.com | user123 | Create and manage own tasks |

## 📚 Additional Documentation

- **[API Documentation](./API.md)** - Complete API endpoint reference
- **[Data Models & Access Control](./DATA_MODELS.md)** - Database schemas and RBAC design

## 🔐 Access Control Summary

### Role Capabilities
- **Admin**: Full system access, user management, all tasks
- **Manager**: Team management, task assignment, reports
- **User**: Personal task management, basic dashboard

### Security Features
- JWT-based authentication with role-based claims
- Frontend and backend route protection
- Component-level permission controls
- Soft delete for data integrity
- Input validation and sanitization

## 🛠️ Development Commands

```bash
# Start backend
npm run serve:backend

# Start frontend  
npm run serve:frontend

# Run tests
npm run test

# Build for production
npm run build

# Lint code
npm run lint
```

## 🚀 Future Enhancements

### Immediate (Next Sprint)
- [ ] Drag & Drop Kanban Board
- [ ] Dark Mode Theme
- [ ] Real-time Task Updates
- [ ] File Attachments
- [ ] Task Comments & Collaboration

### Medium Term
- [ ] Advanced Filtering & Search
- [ ] Time Tracking
- [ ] Email Notifications
- [ ] Mobile App
- [ ] Advanced Analytics

### Long Term
- [ ] Microservices Architecture
- [ ] Multi-tenant Support
- [ ] Third-party Integrations
- [ ] Machine Learning Insights

---

**Built with ❤️ using NX, Angular, and NestJS**