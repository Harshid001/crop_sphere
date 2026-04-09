# AgriMind AI — React Native App Build Task

## GOAL
Build a complete React Native Android app called "AgriMind AI" that mirrors 
the existing web UI exactly. Keep iterating until ALL completion criteria 
are met. Do not stop until you output <promise>COMPLETE</promise>.

## TECH STACK
- React Native (JavaScript)
- NativeWind (Tailwind CSS for React Native)
- React Navigation (Drawer + Stack)
- Axios for API calls
- lucide-react-native for icons
- Node.js + Express + Babel backend
- Babel config: @babel/preset-env + @babel/plugin-transform-modules-commonjs

## BRAND THEME
- Primary: green gradient #16a34a → #22c55e
- Sidebar bg: #0a1a0f (dark green)
- Cards: white, rounded-2xl (16px), soft shadow
- All colors must match the web version exactly

## SCREENS TO BUILD

### 1. Drawer Sidebar
- Logo: green gradient icon + "AgriMind AI" + "Crop Intelligence"
- Feature cards: Live Weather, Smart Scoring, 25 Crops DB, 
  Crop Rotation, Risk Analysis
- Recent Plans session history list (district, crop, score, time)
- Footer: "Built for Indian Farmers 🇮🇳"

### 2. Home Screen
- Sticky header: hamburger + title + "Generate Crop Recommendations" button
- Hero banner: green gradient card with badge + title + subtitle
- Form cards (2-column grid):
  - Farm Location: State + District dropdowns (dependent)
  - Land Area: slider 1–100 acres with live display
  - Budget: slider ₹5000–₹500000 with ₹ formatted display
  - Labour & History: Labour dropdown + Previous Crop dropdown

### 3. Results Screen
- "AI Recommendation" badge + "Top 3 Crops" title
- Farmer profile summary (district, budget, land area)
- Quick Filter row: High Profit | Low Water | Low Risk | Cheaper Options
- Live Weather card: Temperature + Rainfall + Humidity tiles
- 3 Crop Cards (vertical scroll):
  - Medal emoji + crop name + season/days
  - Circular SVG score ring (green/amber/red)
  - 4 stat tiles: Cost, Yield, Risk badge, Market Price
  - Info pills: temp, rainfall, water, labour
  - Expandable score breakdown: 6 animated progress bars
  - Rank 1 card: green top accent bar + green ring border

### 4. Loading State
- 3 bouncing dots animation
- "Analyzing your farm conditions..." text

### 5. Error State  
- Red card + warning emoji + error message text

## BACKEND API (Node.js + Express)
Base URL: http://10.0.2.2:5000/api/recommend-crop
(use 10.0.2.2 for Android emulator to reach localhost)

Endpoints:
  GET  /regions       → { StateName: [districts] }
  POST /farm-input    → sends formState, receives top_crops + 
                        weather_data + farmer_profile

## STATE MANAGEMENT
- useState + useEffect only (no Redux)
- All state lives in App.js
- Unidirectional props flow to child components
- Sessions stored in-memory array

## ANIMATIONS
- Score progress bars: Animated.timing from 0% on mount
- Circular score ring: animated strokeDasharray
- Loader dots: looping bounce scale animation
- Cards: fade-in + slide-up with staggered delay per rank
- Drawer: slide from left with dark overlay (React Navigation Drawer)

## FILE STRUCTURE TO CREATE
/AgriMindAI
  /android
  /src
    /components
      ChatInterface.jsx
      InputBox.jsx
      RecommendationCards.jsx
    /data
      options.js
    App.jsx
  /backend
    server.js
    cropData.js
    weatherService.js
    .babelrc
  babel.config.js
  tailwind.config.js
  index.js
  PROMPT.md

## ITERATION RULES
After each iteration you MUST:
1. Check which files are missing or incomplete
2. Check if all screens render without errors
3. Check if API integration works with backend
4. Check if all animations run correctly
5. Check if UI matches web version colors and layout
6. Fix whatever is broken or missing
7. Only output <promise>COMPLETE</promise> when ALL of the 
   below criteria pass

## COMPLETION CRITERIA (ALL must pass before stopping)
- [ ] All files created in correct structure
- [ ] Drawer sidebar opens/closes with animation
- [ ] Home screen form works: all dropdowns + sliders functional
- [ ] State → District dependency works correctly
- [ ] Budget and land area sliders show live formatted values
- [ ] "Generate Crop Recommendations" button calls the API
- [ ] Loading animation shows during API call
- [ ] Error state shows on API failure
- [ ] Results screen shows weather card + 3 crop cards
- [ ] Quick filters sort crop cards correctly
- [ ] Score breakdown expands/collapses per card
- [ ] Score ring animates on mount
- [ ] Progress bars animate from 0 on expand
- [ ] Session history saves and shows in sidebar
- [ ] Clicking a session restores that result
- [ ] Colors match web version (green brand, dark sidebar)
- [ ] NativeWind Tailwind classes applied correctly
- [ ] Backend server.js runs with Babel (npm run dev works)
- [ ] App runs on Android emulator without crash
- [ ] No TypeErrors or undefined prop errors in console




Build a React Native Android app called "AgriMind AI" — an AI-powered crop 
recommendation system for Indian farmers. The app must mirror the existing 
web UI exactly in layout, colors, and components.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TECH STACK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Framework: React Native (JavaScript)
- Styling: NativeWind (Tailwind CSS for React Native)
- Navigation: React Navigation (Drawer + Stack)
- HTTP Client: Axios
- Icons: lucide-react-native
- Backend: Node.js + Express + Babel (ES module support)
- Transpiler: Babel with @babel/preset-env and @babel/preset-react

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
BRAND / THEME (match web app exactly)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Primary brand color: green (#16a34a to #22c55e gradient)
Background: white (#ffffff) and light gray (#f9fafb)
Sidebar background: deep dark green (#0a1a0f / brand-950)
Font: System font with bold display weights
Border radius: rounded-2xl (16px) on all cards
Shadow: soft drop shadows on cards

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SCREENS & COMPONENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. DRAWER SIDEBAR (left slide-in)
   - App logo: green gradient square icon + "AgriMind AI" title + 
     "Crop Intelligence" subtitle
   - Feature mini-cards (icon + label + desc):
       • Live Weather — Open-Meteo API
       • Smart Scoring — 6-factor algorithm
       • 25 Crops DB — Cost & yield data
       • Crop Rotation — Rotation rules
       • Risk Analysis — Weather + market
   - Recent Plans section: list of past sessions showing 
     district, state, top crop name, score badge, timestamp
   - Footer: "Built for Indian Farmers 🇮🇳" + 
     "Powered by Open-Meteo Weather API"

2. MAIN SCREEN (HomeScreen)
   - Sticky top header:
       • Hamburger menu button (opens drawer)
       • AgriMind AI title + subtitle
       • "Generate Crop Recommendations" button 
         (green gradient, rounded-full, with Bot icon)
   
   - Hero Banner Card:
       • Green gradient background (brand-600 to brand-700)
       • Badge: "AgriMind AI — Decision Engine"
       • Title: "Grow smarter, harvest better"
       • Subtitle description text

   - Form Cards (2-column grid where possible):
       Card 1 — Farm Location (MapPin icon, amber accent)
         • State dropdown (ScrollPicker or modal select)
         • District dropdown (dependent on state)
       
       Card 2 — Land Area (Landmark icon, amber accent)
         • Slider: 1–100 acres with live value display
       
       Card 3 — Budget (IndianRupee icon, emerald accent)
         • Slider: ₹5,000–₹5,00,000 with ₹ formatted display
       
       Card 4 — Labour & History (Users icon, violet accent)
         • Labour dropdown: Low / Medium / High
         • Previous Crop dropdown: list of 25 crops + None

3. RESULTS SCREEN (shown after API response)
   - Results header:
       • "AI Recommendation" badge (green pill)
       • "Top 3 Crops for Your Farm" title
       • Subtitle: district, state, budget, land area
       • Quick Filter buttons (scrollable row):
           High Profit | Low Water | Low Risk | Cheaper Options
   
   - Live Weather Card:
       • Blue/cyan gradient background
       • 3 metric tiles: Temperature, Rainfall (24h), Humidity
       • Location badge top-right
   
   - Crop Cards (vertical scroll, 1 per row on mobile):
       Each card contains:
       • Rank medal emoji (🥇🥈🥉) + crop name + season/days
       • Circular SVG score ring (green/amber/red based on score)
       • 4 stat tiles: Est. Cost, Exp. Yield, Risk badge, Market Price
       • Info pills: temp range, rainfall, water need, labour need
       • Expandable Score Breakdown section with 6 animated 
         progress bars:
           Weather Fit (30%), Budget Match (20%), Labour Match (15%),
           Water Match (15%), Crop Rotation (10%), Profitability (10%)
       • Rank 1 card has green top accent bar + green ring border

   - Loading state: 3 bouncing dots + "Analyzing your farm 
     conditions..." text

   - Error state: red card with warning emoji + error message

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
BACKEND API (Node.js + Express + Babel)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Base URL: http://localhost:5000/api/recommend-crop

Endpoints:
  GET  /regions          → returns { StateName: [districts] }
  POST /farm-input       → accepts JSON body:
    {
      state: string,
      district: string,
      landArea: number,
      budget: number,
      labour: "low" | "medium" | "high",
      previousCrop: string
    }
  Returns:
    {
      top_crops: [{
        crop, suitability_score, estimated_cost, expected_yield,
        risk_level, crop_info: { season, growing_days, market_price,
        ideal_temp, rainfall_range, water_requirement, labour_need,
        cost_per_acre, yield_per_acre },
        details: { weather_score, budget_score, labour_score,
        water_score, rotation_score, profitability_score }
      }],
      weather_data: { temperature, precipitation, humidity,
        location: { district, state } },
      farmer_profile: { district, state, budget, land_area }
    }

Babel config (.babelrc):
  {
    "presets": ["@babel/preset-env"],
    "plugins": ["@babel/plugin-transform-modules-commonjs"]
  }

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STATE MANAGEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Use React useState and useEffect hooks only (no Redux).
Global state lives in App.js:
  - formState: { state, district, landArea, budget, labour, previousCrop }
  - result, loading, errorMessage
  - sessions[] (history of past API calls)
  - activeFilter (profit | water | risk | cheap | null)
  - drawerOpen (boolean)

Pass state and callbacks as props (unidirectional data flow).
Session history persists in-memory only (no AsyncStorage needed).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ANIMATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Score progress bars: animate width from 0% on mount 
  (use Animated.timing or react-native-reanimated)
- Circular score ring: animate strokeDasharray on mount
- Loader dots: bouncing scale animation (looping)
- Cards: fade-in + slide-up with staggered delay per rank
- Drawer: slide-in from left with dark overlay

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FILE STRUCTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
/AgriMindAI
  /android               ← Android Studio project files
  /src
    /components
      ChatInterface.jsx
      InputBox.jsx
      RecommendationCards.jsx
    /data
      options.js         ← regionOptions, previousCropOptions
    App.jsx
  /backend
    server.js            ← Express API
    cropData.js          ← 25 crops database
    weatherService.js    ← Open-Meteo API integration
    .babelrc
  babel.config.js
  tailwind.config.js     ← NativeWind config
  index.js