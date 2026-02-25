# 🔥 Activate My Bitcoin - DeFi Meme App

A fully functional Bitcoin activation DeFi meme app with OP_NET Wallet integration on Bitcoin Layer 1.

## 🚀 Features

- **OP_NET Wallet Integration** - Connect your Bitcoin wallet seamlessly
- **Bitcoin Activation System** - Click to activate and earn points
- **Real-time Stats** - Track personal and global activation counts
- **Leaderboard** - Compete with other Bitcoin activators
- **Smooth Animations** - Engaging visual feedback and effects
- **Sound Effects** - Audio feedback for all interactions
- **Responsive Design** - Works on desktop and mobile

## 📁 Project Structure

```
activate-my-bitcoin/
├── assets/
│   ├── images/
│   │   ├── logo.png              # Bitcoin logo
│   │   ├── background.png        # Background image
│   │   ├── btc_icon.png         # Bitcoin icon
│   │   ├── wallet_icon.png      # Wallet icon
│   │   ├── flame_icon.png       # Flame animation icon
│   │   └── activate_button.png  # Button graphic
│   └── sounds/
│       ├── activate.mp3         # Activation sound
│       ├── connect.mp3          # Wallet connect sound
│       └── error.mp3            # Error sound
├── contracts/
│   ├── BitcoinActivation.sol    # Smart contract
│   └── deploy.js                # Deployment script
├── src/
│   ├── main.js                  # Main application logic
│   ├── wallet.js                # Wallet management
│   ├── contract.js              # Contract interactions
│   ├── ui.js                    # UI management
│   └── sound.js                 # Sound management
├── styles/
│   └── main.css                 # Styling
├── index.html                   # Main HTML file
├── vite.config.js              # Vite configuration
└── package.json                # Dependencies

```

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd activate-my-bitcoin
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

The app will open at `http://localhost:3000`

## 🔧 Prerequisites

- **OP_NET Wallet** - Install the OP_NET Wallet Chrome extension from [GitHub](https://github.com/btc-vision/opwallet)
- **Node.js** - Version 16 or higher
- **npm** - Package manager

## 📖 How to Use

1. **Open the app** in your browser
2. **Click "Connect OP_NET Wallet"** button
3. **Approve the connection** in the wallet popup
4. **Click "ACTIVATE MY BITCOIN"** to activate
5. **Watch your stats grow** and climb the leaderboard!

## 🎨 Customization

### Replace Placeholder Assets

All assets are located in the `/assets` folder and can be easily replaced:

**Images** (`/assets/images/`):
- `logo.png` - Your custom logo (recommended: 200x200px)
- `background.png` - Background image (recommended: 1920x1080px)
- `btc_icon.png` - Bitcoin icon (64x64px)
- `wallet_icon.png` - Wallet icon (64x64px)
- `flame_icon.png` - Flame animation (64x64px)

**Sounds** (`/assets/sounds/`):
- `activate.mp3` - Activation sound effect
- `connect.mp3` - Wallet connection sound
- `error.mp3` - Error notification sound

### Modify Colors

Edit `/styles/main.css` and change the CSS variables:

```css
:root {
    --bitcoin-orange: #f7931a;
    --bitcoin-yellow: #ffb800;
    --bitcoin-white: #ffffff;
    --dark-bg: #1a1a1a;
}
```

## 🔗 Smart Contract

The smart contract is located at `/contracts/BitcoinActivation.sol`

### Key Functions:

- `activate()` - Activate Bitcoin and increment counters
- `getActivationCount(address)` - Get user's activation count
- `getTotalActivations()` - Get global activation count
- `getTotalUsers()` - Get total number of users
- `getLeaderboard(uint256)` - Get top activators

### Deploy Contract

```javascript
import { deployContract } from './contracts/deploy.js';

const contractAddress = await deployContract();
```

## 🌐 Integration with OP_NET

This app is designed to work with:
- **OP_NET Wallet** v1.8.1+
- **Bitcoin Layer 1** via OP_NET
- **OP_NET Testnet** for testing

### Live Data Sources:
- Wallet: [OP_NET Wallet GitHub](https://github.com/btc-vision/opwallet)
- Explorer: [OPScan](https://opscan.org/transactions?network=op_testnet)
- Reference: [Frontend Example](https://frontend-nine-beige-72.vercel.app/)

## 📊 Features Breakdown

### Landing Page
- Large logo with glow animation
- Background image with overlay
- Connect wallet button with Bitcoin theme
- Responsive design

### Activation Interface
- Large animated activation button
- Flame icons with flicker animation
- Visual feedback on activation
- Sound effects

### Stats Display
- **User Stats**: Personal activation count and status badge
- **Global Stats**: Total activations and active wallets
- **Leaderboard**: Top 10 activators with medals

### Status Badges
- Bitcoin Activator (default)
- Bitcoin Enthusiast 🚀 (10+ activations)
- Bitcoin Pro 💎 (20+ activations)
- Bitcoin Master ⚡ (50+ activations)
- Bitcoin Legend 🔥 (100+ activations)

## 🎯 Technical Stack

- **Frontend**: Vanilla JavaScript (ES6+)
- **Build Tool**: Vite
- **Styling**: Pure CSS with animations
- **Blockchain**: Bitcoin Layer 1 via OP_NET
- **Wallet**: OP_NET Wallet integration
- **Smart Contract**: Solidity

## 🔐 Security

- No private keys are stored
- All transactions require wallet approval
- Read-only contract calls for stats
- Secure wallet connection via OP_NET

## 🚀 Deployment

### Build for production:
```bash
npm run build
```

### Preview production build:
```bash
npm run preview
```

The build output will be in the `/dist` folder, ready for deployment to any static hosting service.

## 📝 Development Notes

- The app uses localStorage for temporary data storage
- Mock data is used when contract is not deployed
- All wallet interactions require user approval
- Stats update every 10 seconds automatically

## 🤝 Contributing

Feel free to customize and extend this app:
1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for your own Bitcoin activation adventures!

## 🎉 Credits

Built with ❤️ for the Bitcoin community

Powered by:
- Bitcoin Layer 1
- OP_NET Protocol
- Vite
- Pure CSS Animations

---

**Ready to activate your Bitcoin? Let's go! 🔥🚀**
