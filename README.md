# 🔐 Crypto Utility Dashboard

A modern, responsive React application that provides essential cryptographic tools and utilities for developers and security enthusiasts.

## ✨ Features

### 🔒 **Caesar Cipher**
- Encrypt and decrypt text using the classic Caesar cipher algorithm
- Adjustable shift value (1-25)
- Swap input/output functionality
- Copy results to clipboard
- Save to favorites

### 📝 **Base64 Encoder/Decoder**
- Encode text to Base64 format
- Decode Base64 strings back to text
- Error handling for invalid inputs
- Swap and copy functionality
- Favorite system integration

### 🛡️ **Hash Generator**
- Generate cryptographic hashes using multiple algorithms:
  - MD5 (128-bit)
  - SHA-1 (160-bit)
  - SHA-256 (256-bit)
  - SHA-512 (512-bit)
  - SHA-3 (Variable)
- Real-time hash information display
- Copy and save functionality

### 🔍 **Password Security Checker**
- Comprehensive password strength analysis
- 6 security criteria evaluation:
  - Minimum 8 characters
  - Uppercase letters
  - Lowercase letters
  - Numbers
  - Special characters
  - Not common passwords
- Visual strength indicator
- Improvement suggestions
- Color-coded status chips

### ⭐ **Favorites System**
- Save encryption results and hashes
- Local storage persistence
- Manage saved items (view, copy, delete)
- Clear all favorites option
- Organized by tool type

### 🎨 **Modern UI/UX**
- Material-UI (MUI) design system
- Dark/Light theme toggle
- Responsive design for all devices
- Tab-based navigation
- Professional icons and animations
- Intuitive user interface

## 🚀 Technologies Used

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Material-UI (MUI)** - React component library
- **CryptoJS** - Cryptographic algorithms
- **localStorage** - Client-side data persistence
- **JavaScript ES6+** - Modern JavaScript features

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/crypto-utility-dashboard.git
cd crypto-utility-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📱 Usage

1. **Caesar Cipher**: Enter text, adjust shift value, and encrypt/decrypt
2. **Base64**: Encode text to Base64 or decode Base64 strings
3. **Hash Generator**: Select algorithm and generate hashes
4. **Password Checker**: Analyze password strength and get suggestions
5. **Favorites**: View and manage your saved results

## 🔧 Features in Detail

### Caesar Cipher
- Classic substitution cipher implementation
- Supports both encryption and decryption
- Handles both uppercase and lowercase letters
- Preserves non-alphabetic characters

### Base64 Encoding
- Standard Base64 encoding/decoding
- UTF-8 character support
- Error handling for invalid Base64 strings
- Browser-native implementation

### Hash Generation
- Multiple cryptographic hash algorithms
- Real-time algorithm information
- Secure hash generation using CryptoJS
- Support for various input types

### Password Security
- Multi-criteria password analysis
- Visual strength indicators
- Actionable improvement suggestions
- Common password detection

## 🎯 Project Goals

This project demonstrates:
- Modern React development practices
- Cryptographic algorithm implementation
- Material Design principles
- Responsive web design
- Client-side data management
- User experience optimization

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or suggestions, please open an issue on GitHub.

---

**Built with ❤️ using React, Material-UI, and modern web technologies**