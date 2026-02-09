# Notes App 📝

A Notion-inspired, minimal notes application built with Next.js App Router, Tailwind CSS, Mongoose, and Zod.

## Overview

A modern, distraction-free note-taking application with a clean Notion-like UI. Features real-time autosave, keyboard-friendly navigation, and a responsive two-column layout that works seamlessly on desktop and mobile devices.

## ✨ Features

- **Persistent Sidebar** - Always visible note list with active state highlighting
- **Autosave** - Changes saved automatically on blur (no submit buttons)
- **Real-time Updates** - Create, edit, and delete notes with instant UI updates
- **Responsive Design** - Desktop sidebar + mobile-optimized layout
- **Clean Notion UI** - Minimal, distraction-free interface with system fonts
- **Keyboard Friendly** - Tab navigation, enter to create, escape-friendly
- **MongoDB Integration** - Persistent data storage with Mongoose
- **Input Validation** - Zod schemas ensure data integrity
- **Server Actions** - Type-safe server mutations with real-time cache revalidation

## 🏗️ Architecture

This project follows a strict separation of concerns:

### **Pages Layer** (`app/`)
- Never talk to Mongoose directly
- Always call Server Actions for mutations
- Server Components for data fetching
- Client Components only for interactivity

### **Server Actions** (`app/actions/`)
- `createNoteAction` - Create a new note
- `updateNoteAction` - Update note title/content (autosave)
- `deleteNoteAction` - Delete a note
- Validate input using Zod schemas
- Revalidate paths for real-time updates

### **Services Layer** (`services/`)
- `createNote` - Database write
- `getAllNotes` - Fetch all notes (uses `.lean()` for reads)
- `getNoteById` - Fetch single note
- `updateNote` - Database update
- `deleteNote` - Database delete
- All logic lives here, pages don't touch DB

### **Models** (`models/`)
- `note.model.ts` - Mongoose schema and model
- Defines: `title`, `content`, `createdAt`, `updatedAt`

### **Validation** (`schemas/`)
- `note.schema.ts` - Zod schemas
- `createNoteSchema` - Validates new notes
- `updateNoteSchema` - Validates updates
- Ensures title (required), content (optional), min/max lengths

## 🛠️ Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **Styling**: Tailwind CSS + Custom CSS
- **Database**: MongoDB + Mongoose
- **Validation**: Zod
- **Runtime**: Node.js
- **Package Manager**: npm

## 📦 Installation

```bash
# Clone and install
git clone <repo-url>
cd notes-app
npm install

# Set up environment variables
echo "MONGODB_URI=mongodb://localhost:27017/notes-app" > .env.local

# Start dev server
npm run dev

# Build Server
npm run start:notes #visit: http://localhost:9090
```

Visit `http://localhost:3000`

## 📖 Usage

### Create a Note
1. Click the **"+"** button in the sidebar
2. A blank "Untitled" note is created
3. Auto-redirects to the edit view
4. Start typing to edit title and content

### Edit a Note
1. Click any note in the sidebar
2. Edit title and content directly
3. Changes save **automatically on blur** (when you click away)
4. Last updated timestamp shows at bottom

### Delete a Note
1. Open a note
2. Click **"Delete"** button (bottom right)
3. Confirm deletion
4. Auto-redirects to home page
5. Sidebar updates instantly

### Navigate
- Sidebar is always visible
- Click notes to open in main area
- Active note is highlighted in sidebar
- Home page shown when no note selected

## 📂 Project Structure

```
notes-app/
├── app/
│   ├── layout.tsx              # Root layout with AppLayout wrapper
│   ├── page.tsx                # Home page (welcome screen)
│   ├── global.css              # Notion-inspired styles
│   ├── actions/
│   │   └── note.action.ts      # Server actions (create, update, delete)
│   ├── api/
│   │   └── notes/
│   │       └── route.ts
│   └── notes/
│       ├── [id]/
│       │   └── page.tsx        # Edit note page
│       └── new/
│           └── page.tsx        # Create note placeholder
├── components/
│   ├── notes/
│   │   ├── NoteForm.tsx        # Editor form (title + content)
│   │   ├── NoteCard.tsx        # Note list item
│   │   ├── DeleteNoteButton.tsx# Delete button with confirmation
│   │   └── (other note components)
│   └── layout/
│       ├── AppLayout.tsx       # Root layout container
│       └── Sidebar.tsx         # Note list sidebar
├── services/
│   └── note.service.ts         # Database operations
├── models/
│   └── note.model.ts           # Mongoose schema
├── schemas/
│   └── note.schema.ts          # Zod validation schemas
├── lib/
│   ├── mongodb.ts              # MongoDB connection helper
│   ├── env.ts                  # Environment config
│   └── utils.ts                # Utility functions (cn, etc)
├── public/
├── .env.local                  # Environment variables
├── next.config.ts
├── tailwind.config.mjs
├── postcss.config.mjs
└── README.md
```

## 🔄 Real-time Updates (How It Works)

### Creating a Note
1. User clicks **"+"** in sidebar
2. `NewNotePage` triggers `createNoteAction` on mount  
3. Server creates blank note in MongoDB  
4. Server serializes note (removes Mongoose objects)  
5. Client receives `{ _id, title, content }`  
6. Router redirects to `/notes/[id]`  
7. **Sidebar rerenders with new note**  
8. **Note appears in list immediately**  

### Updating a Note
1. User edits title or content  
2. **On blur, `updateNoteAction` is called**  
3. Server validates with Zod  
4. Server updates MongoDB  
5. **Server revalidates `/` and `/notes/[id]`**  
6. **Page refreshes automatically**  
7. **Sidebar note list updates**  
8. **UI stays responsive (no full page reload)**  

### Deleting a Note
1. User clicks "Delete", confirms  
2. `deleteNoteAction` removes from MongoDB  
3. **Server revalidates `/`**  
4. Router redirects to `/`  
5. **Sidebar updates with remaining notes**  
6. Home page shown  

## 🎨 Styling

### Notion Color Palette
```css
--bg-primary: #ffffff
--bg-secondary: #fafbfc
--bg-tertiary: #f5f5f5
--border-light: #e0e0e0
--text-primary: #37352f
--text-secondary: #626262
--text-tertiary: #9b9a97
```

### Key Classes
- `.notion-sidebar` - Left sidebar
- `.notion-sidebar-card` - Note list item
- `.notion-editor` - Main editor area
- `.notion-title` - Large title input
- `.notion-content` - Note content textarea
- `.notion-muted` - Muted text (timestamps)

### Responsive Features
- Desktop: 260px fixed sidebar + full editor
- Tablet: Sidebar adapts
- Mobile: Sidebar wraps, responsive layout

## 🔐 Data Flow

### Request Flow (Server to Client)
```
Server Component (page.tsx)
  ↓
Server Action (validateInput, updateDB)
  ↓
Service Layer (MongoDB operations)
  ↓
Mongoose Model (DB query)
  ↓
Serialize (JSON.stringify to plain objects)
  ↓
Client Component (receives plain data)
```

### Update Flow (The Magic!)
```
User edits → onBlur → updateNoteAction
  ↓
Zod validates → updateNote() service
  ↓
MongoDB updates → revalidatePath()
  ↓
Next.js fetches fresh data
  ↓
UI rerenders with new content
  ↓
Sidebar updates immediately
```

## ⚡ Dynamic Updates Explained

This app achieves real-time-feeling updates through **Next.js Server Action** mutations combined with **cache revalidation**:

### Why It Feels Instant
1. **No page refresh** - Router pushes new state
2. **Sidebar always updates** - AppLayout is a Server Component that refetches
3. **Autosave on blur** - User doesn't need to click save
4. **Optimistic UI** - Changes show immediately

### Cache Revalidation
When you edit a note:
1. `updateNoteAction` saves to MongoDB
2. Calls `revalidatePath('/')` - updates home page cache
3. Calls `revalidatePath('/notes/[id]')` - updates edit page cache
4. Next.js invalidates ISR cache
5. Next time page is visited/rerendered, fresh data is fetched

When you delete a note:
1. `deleteNoteAction` removes from MongoDB
2. Calls `revalidatePath('/')` - refreshes sidebar
3. Router navigates to `/`
4. Sidebar rerenders with updated list

### Zero-JS Benefits
- No unnecessary re-renders
- No polling or WebSockets needed
- Truly incremental updates
- SEO-friendly
- Server-driven state
- Type-safe (TypeScript everywhere)

## 🚀 Performance

- **Lean Queries**: `.lean()` on read operations (25% faster)
- **Autosave**: Blur-triggered, not keystroke-triggered
- **Server Revalidation**: Only affected paths revalidated
- **No Heavy Animations**: Clean, minimal motion
- **Optimized CSS**: Notion-inspired, efficient styling
- **No Unnecessary JS**: Most logic server-side

## 🛡️ Validation

All inputs validated with Zod:
- **Title**: Required, 1-100 characters
- **Content**: Optional, 0-5000 characters

## 🌐 Deployment

Works with any Next.js hosting:
- Vercel (recommended, free tier for hobby projects)
- Netlify
- Self-hosted Node.js
- Docker

## 📝 Environment Variables

```env
MONGODB_URI=mongodb://user:pass@host:port/notes-app
```

## 🤝 Contributing

1. Follow the architecture (pages → actions → services → models)
2. Always validate with Zod before DB operations
3. Serialize Mongoose objects before sending to Client Components
4. Revalidate relevant paths after mutations
5. Use plain CSS or Tailwind, no external UI libraries

## 📄 License

MIT

## 🎯 Future Enhancements

- Rich text editor (Markdown support)
- Note sharing / collaboration
- Tags and search
- Dark mode toggle
- Keyboard shortcuts
- Export to PDF/Markdown
- Image uploads
- Rich formatting toolbar
- Real-time collaboration (WebSockets)

---

**Built with ❤️ using Next.js, Tailwind, Mongoose, and Zod**

*Last updated: February 9, 2026*
