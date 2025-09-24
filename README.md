# Daily AI Challenge

A 30-day journey through AI-powered mini-projects. Build your skills one challenge at a time with this modern React application.

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18
- npm or yarn

### Local Development

1. **Clone and install dependencies**
   ```bash
   git clone <your-repo-url>
   cd daily-ai-challenge-starter-repo
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run cf:dev` - Run with Cloudflare Pages dev (requires build first)

## 🏗️ Project Structure

```
├── src/
│   ├── components/          # Reusable UI components
│   ├── data/               # Data layer (days configuration)
│   ├── days/               # Individual day implementations
│   ├── lib/                # Utility functions
│   ├── pages/              # Main pages (Home, Locked)
│   └── routes/             # Routing configuration
├── functions/              # Cloudflare Pages Functions
├── public/                 # Static assets
└── .cursor/                # Cursor AI rules
```

## 🤖 OpenAI Integration Setup

The project includes ready-to-use OpenAI integration that can be easily enabled for any challenge.

### Setup Steps

1. **Get OpenAI API Key**
   - Visit [OpenAI Platform](https://platform.openai.com/api-keys)
   - Create a new API key

2. **Configure Environment**
   ```bash
   # Copy the example file
   cp .env.example .env
   
   # Edit .env and add your API key
   VITE_OPENAI_API_KEY=your_actual_api_key_here
   ```

3. **Deploy to Cloudflare Pages**
   - Add `OPENAI_API_KEY` to your Cloudflare Pages environment variables
   - The `/api/openai` endpoint will be available automatically

### Usage Examples

**Simple text completion:**
```typescript
import { textCompletion } from '../lib/api';

const response = await textCompletion("Write a haiku about coding");
```

**Chat with system role:**
```typescript
import { generateWithRole } from '../lib/api';

const advice = await generateWithRole(
  "I want to learn React",
  "You are a helpful coding mentor",
  { temperature: 0.7 }
);
```

**Full chat conversation:**
```typescript
import { chatCompletion } from '../lib/api';

const response = await chatCompletion([
  { role: 'user', content: 'Hello!' },
  { role: 'assistant', content: 'Hi there!' },
  { role: 'user', content: 'Tell me a joke' }
]);
```

### Security Notes

- ✅ API keys are stored securely in Cloudflare Pages environment variables
- ✅ Frontend never exposes API keys directly
- ✅ All requests go through the secure `/api/openai` endpoint
- ✅ CORS is properly configured

## 🔓 How Daily Unlocks Work

**Important**: Days unlock by editing code, not through localStorage or URL parameters.

### To unlock a day:

1. **Edit `src/data/days.ts`**
   ```typescript
   {
     id: 2,
     slug: "day-02",
     title: "Your Challenge Title",  // Add this
     description: "Challenge description",
     unlocked: true,                // Change to true
     difficulty: "Beginner"
   }
   ```

2. **Replace the placeholder component**
   - Edit `src/days/day-02/index.tsx`
   - Replace the locked placeholder with your implementation

3. **Add challenge prompt (optional)**
   - Create or update `src/days/day-02/prompt.md`
   - Add detailed instructions for the challenge

## 🎨 Styling & Theme

The app uses a custom dark theme with TailwindCSS. Key design tokens are defined in `src/index.css`:

- **Background**: Dark navy (`#0B0F1A`) with elevated surfaces (`#121827`)
- **Text**: High contrast white (`rgba(255,255,255,0.92)`) with muted secondary text
- **Brand**: Purple gradient (`#8B5CF6` to `#7C3AED`)
- **Borders**: Subtle white borders (`rgba(255,255,255,0.06)`)

## 📱 Responsive Design

- **Desktop**: Fixed sidebar (280px) with main content area
- **Mobile**: Collapsible drawer navigation
- **Tablet**: Responsive grid layouts

## 🚀 Deployment to Cloudflare Pages

### Method 1: GitHub Integration (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Cloudflare Pages**
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
   - Navigate to Pages
   - Click "Create a project"
   - Connect your GitHub repository

3. **Configure Build Settings**
   - **Framework preset**: Vite
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: `/` (leave empty)

4. **Deploy**
   - Click "Save and Deploy"
   - Your site will be available at `https://your-project.pages.dev`

### Method 2: Wrangler CLI

1. **Install Wrangler**
   ```bash
   npm install -g wrangler
   ```

2. **Login to Cloudflare**
   ```bash
   wrangler login
   ```

3. **Build and deploy**
   ```bash
   npm run build
   wrangler pages deploy dist
   ```

## 🔧 Cloudflare Pages Functions

The project includes a sample Pages Function at `/api/hello` that returns JSON data.

### Adding New Functions

1. Create a new file in `functions/`
2. Export an `onRequest` function
3. Deploy to see it at `/api/your-function-name`

Example:
```typescript
// functions/my-api.ts
export async function onRequest(): Promise<Response> {
  return new Response(JSON.stringify({ message: "Hello!" }), {
    headers: { 'Content-Type': 'application/json' }
  });
}
```

## 🎯 Building Your Own Challenges

### Project Canvas Components

Use these components to build consistent interfaces:

```typescript
import { ProjectCanvas, InputSection, OutputSection } from '../components/ProjectCanvas';

<ProjectCanvas>
  <div className="grid md:grid-cols-2 gap-6">
    <InputSection>
      {/* Your input controls */}
    </InputSection>
    <OutputSection>
      {/* Your output/preview */}
    </OutputSection>
  </div>
</ProjectCanvas>
```

### Prompt Panel

Add a collapsible prompt panel:

```typescript
import { PromptPanel } from '../components/PromptPanel';

<PromptPanel slug="day-01" />
```

This will automatically load `src/days/day-01/prompt.md` when expanded.

## 🛠️ Development Tips

- **Hot Reload**: Changes to components update instantly
- **TypeScript**: Full type safety with React components
- **Tailwind**: Use the custom CSS variables for consistent theming
- **Accessibility**: Built-in focus management and ARIA labels
- **Mobile**: Test on different screen sizes

## 📚 Resources

- [React 18 Documentation](https://react.dev/)
- [TailwindCSS](https://tailwindcss.com/)
- [Cloudflare Pages](https://pages.cloudflare.com/)
- [Vite](https://vitejs.dev/)

## 🤝 Contributing

This is a starter template. Feel free to:
- Add new challenges
- Improve the UI/UX
- Add new features
- Fix bugs

## 📄 License

MIT License - feel free to use this template for your own projects!