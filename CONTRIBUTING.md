# Contributing to PantryChef 🍳

Thank you for your interest in contributing to PantryChef! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### Reporting Bugs

1. **Check existing issues** - Search the issues to see if the bug has already been reported
2. **Create a new issue** - Use the bug report template and provide:
   - Clear description of the problem
   - Steps to reproduce
   - Expected vs actual behavior
   - Browser/OS information
   - Screenshots if applicable

### Suggesting Features

1. **Check existing issues** - Search to see if the feature has already been suggested
2. **Create a new issue** - Use the feature request template and provide:
   - Clear description of the feature
   - Use cases and benefits
   - Mockups or examples if possible

### Code Contributions

#### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn
- Git

#### Setup

1. **Fork the repository**
2. **Clone your fork**
   ```bash
   git clone https://github.com/your-username/PantryChef.git
   cd PantryChef
   ```
3. **Install dependencies**
   ```bash
   npm install
   ```
4. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

#### Development

1. **Start the development server**
   ```bash
   npm start
   ```
2. **Make your changes**
   - Follow the coding standards below
   - Write tests for new features
   - Update documentation as needed
3. **Test your changes**
   ```bash
   npm test
   npm run build
   ```

#### Submitting Changes

1. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add new feature description"
   ```
2. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```
3. **Create a Pull Request**
   - Use the PR template
   - Provide clear description of changes
   - Link related issues
   - Request reviews from maintainers

## 📋 Coding Standards

### JavaScript/React

- Use functional components with hooks
- Follow ESLint configuration
- Use meaningful variable and function names
- Add JSDoc comments for complex functions
- Keep components small and focused

### CSS/Styling

- Use Tailwind CSS classes
- Follow the existing design system
- Ensure responsive design
- Maintain accessibility standards

### Git Commit Messages

Use conventional commit format:
- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation changes
- `style:` for formatting changes
- `refactor:` for code refactoring
- `test:` for adding tests
- `chore:` for maintenance tasks

### File Naming

- Use PascalCase for React components: `RecipeCard.js`
- Use camelCase for utilities: `api.js`
- Use kebab-case for CSS files: `recipe-card.css`

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

### Writing Tests

- Test component rendering and interactions
- Test utility functions
- Test API service functions
- Aim for good test coverage

## 📚 Documentation

### Code Documentation

- Add JSDoc comments for functions
- Include examples for complex components
- Document API endpoints and data structures

### User Documentation

- Update README.md for new features
- Add usage examples
- Update screenshots if UI changes

## 🔍 Review Process

1. **Automated Checks**
   - Tests must pass
   - Code must pass linting
   - Build must succeed

2. **Code Review**
   - At least one maintainer must approve
   - Address all review comments
   - Ensure code quality and standards

3. **Merge**
   - Squash commits if needed
   - Update documentation
   - Close related issues

## 🎯 Project Goals

When contributing, keep in mind:

- **User Experience**: Make the app intuitive and accessible
- **Performance**: Keep the app fast and responsive
- **Maintainability**: Write clean, well-documented code
- **Accessibility**: Ensure the app works for all users

## 🆘 Getting Help

- **Discussions**: Use GitHub Discussions for questions
- **Issues**: Create issues for bugs or feature requests
- **Documentation**: Check the README and code comments

## 📄 License

By contributing to PantryChef, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to PantryChef! 🍳
