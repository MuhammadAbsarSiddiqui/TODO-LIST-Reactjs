# TODO APP — PHASE 1 & 2 PRODUCTION PLAN
## Next.js + TypeScript + Tailwind CSS

---

## EXECUTIVE SUMMARY

Migrate the existing React Todo app to **Next.js 14+ (App Router)** with full TypeScript coverage, production-grade state management, persistent storage, and a completely redesigned responsive UI. This plan covers Phase 1 (Foundation) and Phase 2 (Premium UX) deliverables.

**Current State:** Basic React todo with Add/Edit/Delete/Search + Priority dropdown. Data lost on reload. Desktop-only table layout.
**Target State:** Next.js PWA with offline persistence, multiple views, drag-and-drop, keyboard shortcuts, and fully responsive design.

---

## PHASE 1: FOUNDATION (Weeks 1-2)

### 1.1 Tech Stack Migration

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Framework | Next.js 14+ (App Router) | SSR, API routes, file-based routing |
| Language | TypeScript 5.3+ | Type safety, IntelliSense, fewer bugs |
| Styling | Tailwind CSS 3.4+ | Utility-first, responsive, consistent |
| UI Components | shadcn/ui | Accessible, customizable primitives |
| Icons | Lucide React | Consistent, lightweight icon set |
| Animation | Framer Motion | Smooth transitions, layout animations |
| State (Client) | Zustand | Lightweight, no boilerplate |
| State (Server) | TanStack Query v5 | Caching, background sync, optimistic updates |
| Forms | React Hook Form + Zod | Validation, performance, type safety |
| Storage | IndexedDB (Dexie.js) | Offline-first, handles large datasets |
| Date Handling | date-fns | Lightweight, tree-shakeable |
| UUID | uuid | Unique identifiers |

### 1.2 Project Structure (Feature-Based)

```
my-todo-app/
├── app/
│   ├── layout.tsx              # Root layout with providers
│   ├── page.tsx                # Main dashboard
│   ├── globals.css
│   ├── providers.tsx           # QueryClient, ThemeProvider
│   ├── api/
│   │   └── tasks/
│   │       └── route.ts        # REST API endpoints (Phase 2 prep)
│   ├── (dashboard)/
│   │   ├── layout.tsx          # Dashboard shell with sidebar
│   │   ├── page.tsx            # Default list view
│   │   ├── board/
│   │   │   └── page.tsx        # Kanban board view
│   │   └── calendar/
│   │       └── page.tsx        # Calendar view
│   └── login/
│       └── page.tsx            # Auth page (Phase 2)
├── components/
│   ├── ui/                     # shadcn/ui components (button, input, dialog, etc.)
│   ├── layout/
│   │   ├── sidebar.tsx         # Collapsible navigation
│   │   ├── top-bar.tsx         # Search + user menu
│   │   ├── mobile-nav.tsx      # Bottom nav for mobile
│   │   └── view-switcher.tsx   # List | Board | Calendar toggle
│   └── tasks/
│       ├── task-card.tsx       # Individual task display
│       ├── task-list.tsx       # Virtualized list container
│       ├── task-form.tsx       # Add/Edit task form
│       ├── task-filters.tsx    # Filter + sort controls
│       ├── priority-badge.tsx  # Priority indicator
│       ├── empty-state.tsx     # Zero tasks illustration
│       └── task-skeleton.tsx   # Loading placeholder
├── lib/
│   ├── db.ts                   # IndexedDB/Dexie configuration
│   ├── api.ts                  # API client functions
│   ├── utils.ts                # cn() helper, formatters
│   └── constants.ts            # Priority colors, app config
├── hooks/
│   ├── use-tasks.ts            # CRUD operations + queries
│   ├── use-task-mutations.ts   # Create/Update/Delete mutations
│   ├── use-offline.ts          # Online/offline detection
│   └── use-keyboard.ts         # Keyboard shortcut handler
├── stores/
│   └── task-store.ts           # Zustand: UI state, filters, view mode
├── types/
│   └── index.ts                # All TypeScript interfaces
├── public/
│   ├── manifest.json           # PWA manifest
│   └── icons/                  # App icons
└── next.config.js
```

### 1.3 TypeScript Schema

```typescript
// types/index.ts

export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type Status = 'todo' | 'in-progress' | 'done' | 'archived';
export type ViewMode = 'list' | 'board' | 'calendar';
export type SortField = 'createdAt' | 'dueDate' | 'priority' | 'title';
export type SortOrder = 'asc' | 'desc';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  status: Status;
  dueDate?: Date;
  tags: string[];
  subtasks: Subtask[];
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}

export interface TaskFilter {
  search: string;
  priorities: Priority[];
  statuses: Status[];
  tags: string[];
  dateRange?: { from: Date; to: Date };
}

export interface TaskSort {
  field: SortField;
  order: SortOrder;
}
```

### 1.4 Core Features (Phase 1)

#### A. Persistent Storage (IndexedDB)
- **Dexie.js** wrapper for IndexedDB
- All CRUD operations persist locally
- Data survives browser restarts
- Export/Import JSON backup

#### B. Zustand State Store
```typescript
interface TaskStore {
  // UI State
  viewMode: ViewMode;
  sidebarOpen: boolean;
  selectedTaskIds: string[];

  // Filters
  filter: TaskFilter;
  sort: TaskSort;

  // Actions
  setViewMode: (mode: ViewMode) => void;
  toggleSidebar: () => void;
  setFilter: (filter: Partial<TaskFilter>) => void;
  setSort: (sort: TaskSort) => void;
  selectTask: (id: string) => void;
  selectAll: (ids: string[]) => void;
  clearSelection: () => void;
}
```

#### C. Task Operations
- **Create**: Form with title, description, priority, due date, tags
- **Read**: Virtualized list (react-window) for performance
- **Update**: Inline editing (click title to edit), full edit modal
- **Delete**: Soft delete (move to archived), hard delete option
- **Complete**: Toggle status with animation, auto-set completedAt
- **Bulk Actions**: Select multiple, delete/complete/archive together

#### D. Search & Filter
- Real-time search across title + description + tags
- Filter by: Priority, Status, Tags, Due Date range
- Sort by: Created date, Due date, Priority, Title
- Save filter combinations as "Smart Lists"

### 1.5 Responsive UI Foundation

#### Breakpoints
- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md/lg)
- **Desktop**: > 1024px (xl)

#### Layout Strategy
- **Desktop**: Fixed sidebar (240px) + scrollable main content
- **Tablet**: Collapsible sidebar (icon-only when collapsed)
- **Mobile**: Bottom navigation bar + full-screen modals

#### Component Behavior
| Component | Desktop | Tablet | Mobile |
|-----------|---------|--------|--------|
| Sidebar | Fixed, expanded | Collapsible | Hidden, hamburger menu |
| Task List | Full table | Card grid | Card stack |
| Task Actions | Inline buttons | Dropdown menu | Swipe actions |
| Search | Top bar, always visible | Top bar | Hidden, tap to expand |
| Filters | Sidebar panel | Drawer | Bottom sheet |
| Add Task | Inline form | Floating button | Full-screen modal |

### 1.6 Deliverables (Phase 1)
- [ ] Next.js project scaffold with TypeScript
- [ ] Tailwind + shadcn/ui setup
- [ ] Dexie.js IndexedDB integration
- [ ] Zustand store with all UI state
- [ ] Task CRUD with persistent storage
- [ ] Search, filter, sort functionality
- [ ] Responsive layout (sidebar, mobile nav)
- [ ] Task list view (desktop table, mobile cards)
- [ ] Empty states and loading skeletons
- [ ] Basic animations (Framer Motion)

---

## PHASE 2: PREMIUM UX (Weeks 3-4)

### 2.1 Multiple Views

#### A. List View (Enhanced)
- Virtualized scrolling (10,000+ tasks)
- Sticky headers
- Column resizing (desktop)
- Row hover actions
- Expandable rows for subtasks

#### B. Kanban Board
- Columns: Todo → In Progress → Done → Archived
- Drag-and-drop between columns (@dnd-kit/core)
- Column limits (WIP limits)
- Swimlanes by priority or tag

#### C. Calendar View
- Month/Week/Day views
- Drag tasks to reschedule
- Color-coded by priority
- Agenda sidebar

### 2.2 Drag & Drop
- **Library**: @dnd-kit/core + @dnd-kit/sortable
- Reorder tasks within list
- Move tasks between Kanban columns
- Drag to calendar dates
- Touch-optimized for mobile

### 2.3 Keyboard Shortcuts
| Shortcut | Action |
|----------|--------|
| `Cmd/Ctrl + K` | Command palette |
| `N` | New task |
| `E` | Edit selected task |
| `Space` | Toggle complete |
| `D` | Delete selected |
| `1-4` | Set priority |
| `Esc` | Close modal/cancel |
| `?` | Show shortcuts help |
| `Cmd/Ctrl + /` | Focus search |

### 2.4 Smart Features

#### A. Natural Language Input
Parse: `"Meeting with John tomorrow at 3pm #work !high"`
→ Auto-sets: dueDate, tags, priority

#### B. Recurring Tasks
- "Every Monday", "Every 3 days", "Monthly on 1st"
- Next occurrence auto-generated on completion

#### C. Subtasks
- Nested task lists
- Progress bar on parent task
- Independent completion tracking

#### D. Tags & Projects
- Color-coded tags
- Tag management page
- Project grouping

### 2.5 PWA & Offline
- Service worker with Workbox
- Offline task creation/editing
- Sync queue for pending changes
- Install prompt
- Push notifications for due tasks

### 2.6 Production Polish
- Error boundaries (react-error-boundary)
- Analytics integration (Vercel Analytics)
- SEO optimization (Next.js metadata API)
- Performance monitoring (Web Vitals)
- Accessibility audit (axe-core)
- Dark mode support (next-themes)

### 2.7 Deliverables (Phase 2)
- [ ] Kanban board with drag-and-drop
- [ ] Calendar view
- [ ] View switcher component
- [ ] Keyboard shortcuts system
- [ ] Natural language input parser
- [ ] Subtasks with progress tracking
- [ ] Tags and project organization
- [ ] Recurring tasks
- [ ] PWA configuration
- [ ] Offline sync queue
- [ ] Dark mode
- [ ] Command palette (Cmd+K)
- [ ] Bulk selection + actions
- [ ] Swipe actions (mobile)
- [ ] Push notifications

---

## UI/UX DESIGN SPECIFICATION

### Color Palette (Refined from Current)

| Token | Hex | Usage |
|-------|-----|-------|
| Primary | `#F87171` | Buttons, active states, accents |
| Primary Hover | `#EF4444` | Hover states |
| Primary Light | `#FECACA` | Backgrounds, badges |
| Background | `#FEF2F2` | Page background (soft pink tint) |
| Surface | `#FFFFFF` | Cards, modals |
| Surface Elevated | `#FFFFFF` | Elevated cards (shadow) |
| Border | `#E5E7EB` | Dividers, borders |
| Text Primary | `#111827` | Headings, primary text |
| Text Secondary | `#6B7280` | Descriptions, meta |
| Text Muted | `#9CA3AF` | Placeholders, disabled |

**Priority Colors:**
| Priority | Background | Text | Border |
|----------|-----------|------|--------|
| Low | `#F3F4F6` | `#4B5563` | `#D1D5DB` |
| Medium | `#FEF3C7` | `#92400E` | `#FCD34D` |
| High | `#FEE2E2` | `#991B1B` | `#FCA5A5` |
| Urgent | `#F87171` | `#FFFFFF` | `#EF4444` |

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: 600 weight, tight tracking
- **Body**: 400 weight, comfortable line height (1.6)
- **Mono**: JetBrains Mono for dates/IDs

### Spacing System (Tailwind)
Use consistent spacing: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64px

### Shadows
```
Card: 0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)
Elevated: 0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)
Modal: 0 25px 50px rgba(0,0,0,0.25)
```

### Border Radius
- Cards: 12px (rounded-xl)
- Buttons: 8px (rounded-lg)
- Inputs: 8px (rounded-lg)
- Badges: 9999px (rounded-full)
- Modals: 16px (rounded-2xl)

### Animations
- **Page transitions**: 200ms ease-out
- **Card hover**: translateY(-2px) + shadow increase, 150ms
- **Task completion**: Strikethrough + fade + check animation
- **Modal**: Scale 0.95 → 1 + fade in, 200ms spring
- **Toast notifications**: Slide in from bottom-right
- **Drag placeholder**: Opacity 0.5 + scale 1.02

---

## COMPONENT SPECIFICATIONS

### TaskCard (Mobile-First)
```
Mobile Layout:
┌─────────────────────────────────┐
│ [Checkbox] Task Title           │
│ #tag1 #tag2          [Priority] │
│ Due: Tomorrow    [Swipe actions]│
└─────────────────────────────────┘

Desktop Layout (Table Row):
┌────┬──────────────┬──────────┬──────────┬─────────────┐
│ ✓  │ Task Title   │ Priority │ Due Date │ [Edit][Del] │
└────┴──────────────┴──────────┴──────────┴─────────────┘
```

### TaskForm Modal
```
┌─────────────────────────────────┐
│  New Task                    [X]│
├─────────────────────────────────┤
│  Title *                        │
│  [________________________]     │
│                                 │
│  Description                    │
│  [                        ]     │
│  [                        ]     │
│                                 │
│  Priority    Due Date           │
│  [Low ▼]    [📅 2024-06-20]     │
│                                 │
│  Tags                           │
│  [#work #urgent          ]      │
│                                 │
│  [Cancel]          [Add Task]   │
└─────────────────────────────────┘
```

### TopBar
```
Desktop:
┌──────────────────────────────────────────────────────┐
│ ≡  Todo App    [🔍 Search tasks...]    [+]  [👤 ▼]  │
└──────────────────────────────────────────────────────┘

Mobile:
┌──────────────────────────┐
│ ≡  Todo App         [+]  │
│ [🔍 Search...          ] │
└──────────────────────────┘
```

### Sidebar (Desktop)
```
┌──────────────┐
│  🏠 Dashboard │
│  📋 List     │
│  📊 Board    │
│  📅 Calendar │
├──────────────┤
│  SMART LISTS │
│  ⚡ Today    │
│  📌 Priority │
│  📁 Projects │
│  🏷️ Tags     │
├──────────────┤
│  [⚙️ Settings]│
└──────────────┘
```

---

## RESPONSIVE BREAKPOINT BEHAVIOR

### Mobile (< 640px)
- Bottom navigation (4 tabs: List, Board, Calendar, Menu)
- Full-screen modals for forms
- Swipe left on task: Reveal Edit/Delete
- Pull-to-refresh
- Floating action button (FAB) for new task
- Cards stack vertically
- Search collapses to icon

### Tablet (640px - 1024px)
- Collapsible sidebar (icons + labels when expanded)
- Grid layout for tasks (2 columns)
- Modal dialogs (not full-screen)
- Persistent search bar
- Touch-optimized buttons (min 44px)

### Desktop (> 1024px)
- Fixed expanded sidebar
- Full table layout with sortable columns
- Inline editing
- Keyboard shortcuts active
- Multi-select with checkboxes
- Hover-reveal actions
- Resizable panels

---

## PERFORMANCE TARGETS

| Metric | Target |
|--------|--------|
| First Contentful Paint | < 1.5s |
| Largest Contentful Paint | < 2.5s |
| Time to Interactive | < 3.5s |
| Cumulative Layout Shift | < 0.1 |
| Bundle Size (initial) | < 200KB gzipped |
| Task List (1000 items) | 60fps scrolling |
| Search Response | < 50ms |

---

## TESTING STRATEGY

### Unit Tests (Vitest)
- Task store logic
- Filter/sort functions
- Utility functions
- Component rendering

### Integration Tests (React Testing Library)
- Task CRUD flows
- Search and filter
- Form validation
- Modal interactions

### E2E Tests (Playwright)
- Full user journeys
- Cross-browser testing
- Mobile viewport testing
- Offline behavior

### Accessibility Tests
- axe-core automated checks
- Keyboard navigation
- Screen reader testing
- Color contrast validation

---

## DEPLOYMENT

### Vercel Configuration
```javascript
// next.config.js
const nextConfig = {
  output: 'export', // For static hosting, or remove for SSR
  images: {
    unoptimized: true, // Required for static export
  },
  experimental: {
    ppr: true, // Partial Prerendering
  },
}
```

### Environment Variables
```
NEXT_PUBLIC_APP_NAME=Todo App
NEXT_PUBLIC_APP_URL=https://todo.yourdomain.com
```

---

## ESTIMATED TIMELINE

| Week | Phase | Focus |
|------|-------|-------|
| 1 | Phase 1 | Setup, types, storage, basic CRUD, responsive layout |
| 2 | Phase 1 | Filters, search, sort, animations, polish |
| 3 | Phase 2 | Kanban, calendar, drag-and-drop, keyboard shortcuts |
| 4 | Phase 2 | PWA, offline sync, smart features, testing |

---

## NOTES FOR EDITOR

1. **Preserve the pink/red aesthetic** from the current design — it's distinctive and on-brand. Use it as the primary accent color.
2. **Mobile-first approach**: Design every component for mobile first, then enhance for desktop.
3. **Accessibility is non-negotiable**: All interactive elements must be keyboard accessible and screen-reader friendly.
4. **Performance matters**: Use virtualization for lists, lazy load views, and keep bundle size minimal.
5. **The current "table" layout must be replaced** with a responsive card-based design that adapts to screen size.
6. **Animations should feel premium, not flashy**: Subtle, purposeful motion that guides the user.
7. **Test on real devices**: iOS Safari and Android Chrome have different behaviors for PWA, touch, and scroll.

---

*Document Version: 1.0*
*Date: 2026-06-18*
*Status: Ready for Development*
