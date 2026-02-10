# ⚡ Aura - Gamified Fitness Intelligence Platform

Aura je moderna Single Page Aplikacija (SPA) koja transformira praćenje fitness napretka u RPG iskustvo. Umjesto suhoparnih tablica, korisnici grade svog "digitalnog avatara" kroz treninge. Svaki set, ponavljanje i kilaža direktno utječu na RPG atribute (Strength, Stamina, Agility), pružajući trenutni vizualni feedback i motivaciju.

Projekt demonstrira Enterprise-grade Angular arhitekturu s fokusom na performanse, skalabilnost i moderan UX.

## 🎮 Features

### Core Gamification
- **RPG Avatar System**: Kreirajte svoj digitalni avatar sa tri glavna atributa
  - 💪 **Strength** (Snaga) - raste kroz vježbe otpora
  - ❤️ **Stamina** (Izdržljivost) - raste kroz kardio vježbe
  - ⚡ **Agility** (Agilnost) - raste kroz vježbe brzine i fleksibilnosti

- **XP & Level System**: 
  - Svaki trening donosi XP bodove
  - Atributi napreduju kroz level sistem
  - Progresivno povećanje XP zahtjeva za svaki level
  - Vizualni progress barovi sa real-time updateima

### Workout Tracking
- **Aktivno praćenje treninga**:
  - Započnite trening sesiju
  - Odaberite vježbe iz unaprijed definisanih opcija
  - Dodajte setove sa brojem ponavljanja i težinom
  - Real-time XP prikaz tokom treninga

- **Exercise Library**:
  - 10+ predefinisanih vježbi
  - Kategorije: Strength, Cardio, Flexibility, Mixed
  - Svaka vježba utiče na primarne i sekundarne atribute

- **Workout History**:
  - Pregled poslednjih 50 treninga
  - Statistike o XP zasluženom
  - Prikaz distribucije atributa po treningu

### Data & Analytics
- **Dashboard Overview**:
  - Pregled avatara sa trenutnim atributima
  - Brze statistike (ukupno treninga, XP, level)
  - Recent workouts pregled

- **Persistence**:
  - LocalStorage za čuvanje podataka
  - Avatar progress
  - Workout history
  - Exercise library

## 🏗️ Architecture

### Technology Stack
- **Framework**: Angular 21+ (Standalone Components)
- **Language**: TypeScript 5.9+
- **Styling**: SCSS
- **State Management**: Angular Signals
- **Storage**: Browser LocalStorage
- **Build Tool**: Angular CLI

### Project Structure
```
src/app/
├── models/               # Data models & interfaces
│   ├── avatar.model.ts
│   ├── rpg-attributes.model.ts
│   ├── exercise.model.ts
│   └── workout.model.ts
├── services/            # Business logic & state
│   ├── avatar.service.ts
│   └── workout.service.ts
├── components/          # UI components
│   ├── dashboard/
│   ├── avatar-display/
│   └── workout-tracker/
├── app.ts              # Root component
├── app.config.ts       # App configuration
└── app.routes.ts       # Routing configuration
```

### Design Patterns
- **Service-oriented architecture**: Odvojeni servisi za avatar i workout logiku
- **Reactive programming**: Korištenje Angular signals za reaktivno state management
- **Component composition**: Modularna struktura sa reusable komponentama
- **Separation of concerns**: Jasna podjela između modela, servisa i UI-a

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ i npm
- Angular CLI 21+

### Installation

1. **Clone repository**:
```bash
git clone https://github.com/amarjanovicc/Aura.git
cd Aura
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start development server**:
```bash
npm start
```

4. **Open browser**:
Aplikacija će biti dostupna na `http://localhost:4200`

### Build for Production
```bash
npm run build
```

Production build će biti u `dist/` folderu.

## 📱 Usage Guide

### 1. Kreiranje Avatara
- Pri prvom pokretanju, unesite ime vašeg avatara
- Avatar počinje sa Level 1 u sva tri atributa

### 2. Započinjanje Treninga
- Kliknite "Start Workout"
- Opcionalno imenujte trening sesiju
- Birate vježbe iz dostupne liste

### 3. Dodavanje Setova
- Odaberite vježbu
- Unesite broj ponavljanja
- Unesite težinu (kg)
- Kliknite "Add Set"
- Videćete real-time XP gain

### 4. Završetak Treninga
- Kliknite "Complete Workout"
- XP se automatski dodaje vašem avataru
- Trening se čuva u istoriji

### 5. Praćenje Napretka
- Dashboard prikazuje trenutni level i atribute
- Progress barovi pokazuju napredak do sledećeg levela
- History sekcija prikazuje sve vaše treninge

## 🎯 XP Calculation System

### XP Formula
```
Base XP = Reps × Weight
Final XP = Base XP × Exercise Type Multiplier
```

### Exercise Type Multipliers
- **Strength**: 1.2x
- **Cardio**: 1.0x
- **Mixed**: 1.1x
- **Flexibility**: 0.8x

### XP Distribution
- **Primary Attribute**: 60% XP
- **Secondary Attribute**: 30% XP (if exists)
- **Remaining**: Equally distributed across all attributes

### Leveling System
- **Base XP Required**: 100 XP
- **Level Formula**: `100 × (1.5 ^ (level - 1))`
- Progressive difficulty curve

## 🎨 UI/UX Features

- **Responsive Design**: Radi na svim uređajima
- **Gradient Themes**: Modern purple-blue gradients
- **Smooth Animations**: XP gains, level ups, hover effects
- **Visual Feedback**: Real-time progress bars
- **Intuitive Navigation**: Jednostavno i jasno

## 🔒 Data Management

### LocalStorage Keys
- `aura_avatar`: Avatar data
- `aura_workouts`: Workout history (last 50)
- `aura_exercises`: Exercise library

### Reset Functionality
- "Reset All Progress" button u dashboard-u
- Briše sve podatke i vraća na početno stanje

## 🛠️ Development

### Available Scripts
- `npm start` - Development server
- `npm run build` - Production build
- `npm run watch` - Build with watch mode
- `npm test` - Run tests

### Code Quality
- TypeScript strict mode enabled
- Component-based architecture
- Reactive state management
- Clean code principles

## 📈 Future Enhancements

Potencijalna proširenja:
- Backend integration (Node.js/Express)
- User authentication
- Social features (challenges, leaderboards)
- Advanced analytics & charts
- Custom exercise creation
- Workout templates
- Achievement system
- Mobile app (Ionic/Capacitor)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**amarjanovicc**

---

⚡ **Transform your fitness journey into an epic RPG adventure with Aura!**
