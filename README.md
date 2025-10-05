# L2Pulse 🚀

**Real-time pulse on Ethereum's Layer-2 ecosystem**

Track fees, speed, liquidity, and launches across Arbitrum, Optimism, Base, zkSync, Polygon zkEVM, and Ethereum mainnet in one comprehensive dashboard.

![L2Pulse Dashboard](https://via.placeholder.com/800x400/1a1b23/ffffff?text=L2Pulse+Dashboard)

## ✨ Features

### 🔥 Live Gas Fee Heatmap
- **Real-time gas cost comparison** across all major L2 networks
- **Color-coded visualization** with 10-second updates for Premium users
- **Custom gas alerts** with threshold notifications
- **Savings calculator** showing cost differences vs Ethereum mainnet
- **Smart recommendations** for optimal transaction timing

### ⚡ Transaction Speed & Reliability Monitor
- **Live confirmation times** and success rates
- **Network health scores** aggregating speed + reliability
- **Sequencer status monitoring** with uptime tracking
- **Performance comparisons** against network averages
- **Block time and finality metrics**

### 💰 L2 Capital Flow Tracker
- **Total Value Locked (TVL)** tracking across all networks
- **Capital flow visualization** with 7/30/90-day views (Premium)
- **Market share analysis** and trending indicators
- **Net inflow/outflow tracking** with visual flow bars
- **Top gainer identification** and movement alerts

### 🎯 New Protocol Launch Feed
- **Curated protocol discovery** with real-time updates
- **Advanced filtering** by chain, category, and traction level
- **Verification status** and smart contract validation
- **Social metrics** (Twitter followers, Discord members)
- **Launch tracking** with "New!" badges for recent protocols
- **Premium protocol tracking** and custom watchlists

### 🔐 User Authentication & Alerts
- **Email-based authentication** for personalized experience
- **Custom gas fee alerts** with threshold settings
- **Alert management** with enable/disable controls
- **Premium subscription** with enhanced features
- **Persistent user preferences** and alert history

### 🚀 Premium API Access
- **Real-time API endpoints** for all data feeds
- **Webhook notifications** for alerts and events
- **Historical data access** up to 90 days
- **Rate limiting**: 1000 requests/hour
- **Comprehensive documentation** and code examples

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom design system
- **Icons**: Lucide React
- **Charts**: Recharts (ready for integration)
- **State Management**: React Context + localStorage
- **Build Tool**: Vite with TypeScript compilation
- **Deployment**: Static build ready for any hosting platform

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/l2pulse.git
cd l2pulse

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Environment Setup

The application uses mock data services by default. To integrate with real APIs:

1. Update `src/services/mockData.ts` with actual API endpoints
2. Add environment variables for API keys
3. Configure CORS settings for your domain

## 📊 Data Sources

Currently uses realistic mock data. Production integration supports:

- **Gas Fees**: Ethereum mainnet + L2 RPC endpoints
- **TVL Data**: DefiLlama API integration
- **Protocol Data**: L2Beat API + social metrics
- **Transaction Metrics**: Network RPC monitoring

## 🎨 Design System

### Color Palette
- **Primary**: Purple gradient (`#8B5CF6`)
- **Accent**: Teal (`#14B8A6`) 
- **Success**: Green (`#22C55E`)
- **Warning**: Amber (`#F59E0B`)
- **Error**: Red (`#EF4444`)
- **Background**: Dark theme (`#0F0F23`)

### Typography
- **Headings**: Inter font family
- **Body**: System font stack
- **Code**: Monospace for addresses and values

### Components
- **Glass morphism cards** with backdrop blur
- **Animated loading states** with shimmer effects
- **Responsive grid layouts** for all screen sizes
- **Accessible color contrasts** and focus states

## 🔧 Configuration

### Supported Networks

```typescript
const L2_CHAINS = [
  { chainId: 1, name: 'Ethereum', shortName: 'ETH' },
  { chainId: 42161, name: 'Arbitrum One', shortName: 'ARB' },
  { chainId: 10, name: 'Optimism', shortName: 'OP' },
  { chainId: 8453, name: 'Base', shortName: 'BASE' },
  { chainId: 324, name: 'zkSync Era', shortName: 'zkSync' },
  { chainId: 1101, name: 'Polygon zkEVM', shortName: 'zkEVM' }
];
```

### Update Intervals
- **Free Tier**: 30-second gas updates, 2-minute protocol updates
- **Premium Tier**: 10-second gas updates, real-time alerts

## 🎯 User Flows

### First-Time Visitor
1. **Discover**: Browse live gas heatmap and network metrics
2. **Compare**: See savings opportunities vs Ethereum mainnet  
3. **Explore**: Filter protocols by chain, category, traction
4. **Engage**: Sign up for alerts and premium features

### Premium User Workflow  
1. **Monitor**: Real-time dashboard with 10-second updates
2. **Alert**: Custom gas thresholds with instant notifications
3. **Analyze**: Historical data and advanced timeframe views
4. **Integrate**: API access for trading bots and applications

## 🔌 API Reference

### Authentication
```bash
curl -H "Authorization: Bearer YOUR_API_KEY" \
     https://api.l2pulse.com/v1/gas-fees
```

### Endpoints

#### Gas Fees
```
GET /api/v1/gas-fees
```
Returns real-time gas prices across all networks.

#### Transaction Metrics  
```
GET /api/v1/tx-metrics
```
Network performance and reliability data.

#### TVL Data
```
GET /api/v1/tvl-data?timeframe=7d
```
Total Value Locked with historical flows.

#### Protocols
```
GET /api/v1/protocols?chain=base&category=defi
```
Protocol launches with filtering options.

### Rate Limits
- **Free**: Read-only access via dashboard
- **Premium**: 1000 requests/hour + webhooks

## 🚀 Deployment

### Static Hosting (Recommended)
```bash
npm run build
# Deploy dist/ folder to:
# - Vercel, Netlify, GitHub Pages
# - AWS S3 + CloudFront
# - Any static hosting provider
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Maintain responsive design principles  
- Add proper error handling
- Write meaningful commit messages
- Test across different screen sizes

## 📈 Roadmap

### Phase 1: Core Features ✅
- [x] Live gas fee heatmap
- [x] Transaction speed monitoring  
- [x] TVL capital flow tracking
- [x] Protocol launch feed
- [x] User authentication
- [x] Premium subscriptions

### Phase 2: Advanced Features 🚧
- [ ] Real API integrations
- [ ] Mobile app (React Native)
- [ ] Advanced charting with Recharts
- [ ] Portfolio tracking
- [ ] DeFi yield farming alerts
- [ ] NFT collection monitoring

### Phase 3: Enterprise 🔮
- [ ] Team collaboration features
- [ ] Custom dashboard builder
- [ ] Advanced analytics
- [ ] White-label solutions
- [ ] Enterprise API tiers

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Ethereum Foundation** for L2 ecosystem development
- **L2Beat** for inspiration on L2 analytics
- **DefiLlama** for TVL data standards
- **Tailwind CSS** for the design system
- **Lucide** for beautiful icons

## 📞 Support

- **Documentation**: [docs.l2pulse.com](https://docs.l2pulse.com)
- **Discord**: [Join our community](https://discord.gg/l2pulse)
- **Twitter**: [@L2Pulse](https://twitter.com/l2pulse)
- **Email**: support@l2pulse.com

---

**Built with ❤️ for the Ethereum L2 ecosystem**

*Track smarter, trade better, stay ahead of the curve.*