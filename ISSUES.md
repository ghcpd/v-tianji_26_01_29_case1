# Open Issues

## Issue #1: Invite Member button does nothing
The "Invite Member" button on the Team Members page doesn't have any functionality. Clicking it should open a modal to invite new team members via email.

**File:** `src/pages/TeamMembers.tsx`

---

## Issue #2: Search functionality not implemented
The search input in the header only logs to console. It should actually filter and display search results for tasks and projects across the application.

**File:** `src/components/Layout/Header.tsx`

---

## Issue #3: Inconsistent optimistic update patterns across stores
`taskStore` implements optimistic updates with rollback on error, but `projectStore` and `userStore` don't follow the same pattern. When `updateProject` fails, the UI state becomes inconsistent with the server state.

**Files:** `src/store/taskStore.ts`, `src/store/projectStore.ts`, `src/store/userStore.ts`

---

## Issue #4: Mock API returns direct references instead of clones
`projectApi.ts` returns direct array references (`return [...projects]`) while `taskApi.ts` uses `cloneData()` for deep copying. This inconsistency can cause unintended state mutations when components modify the returned data.

**Files:** `src/api/taskApi.ts`, `src/api/projectApi.ts`

---

## Issue #5: Unused showProject prop in TaskCard component
The `TaskCard` component accepts a `showProject` prop but never uses it. Either implement the feature to display project info on the card, or remove the unused prop.

**File:** `src/components/TaskCard/index.tsx`

---

## Issue #6: Dropdown menu doesn't close when clicking outside
The `Dropdown` component stays open when users click outside of it. It should close automatically. There's already a `useOnClickOutside` hook available in the codebase that could be used.

**Files:** `src/components/Dropdown/index.tsx`, `src/hooks/index.ts`

---

## Issue #7: Theme setting saved but not applied
Users can change the theme in Settings (light/dark/system), and it saves to localStorage, but the actual UI theme never changes. Need to implement theme application logic.

**File:** `src/pages/Settings.tsx`

---

## Issue #8: Activity metadata type is too loose
The `Activity` interface uses `Record<string, any>` for the `metadata` field. This should be properly typed based on activity types to ensure type safety.

**File:** `src/types/index.ts`

---

## Issue #9: Form validation functions exist but are not used
`validation.ts` contains `validateTaskForm` and `validateProjectForm` functions, but `TaskModal` and the project creation form don't use them. Forms can be submitted with invalid data.

**Files:** `src/utils/validation.ts`, `src/components/TaskModal/index.tsx`, `src/pages/Projects.tsx`

---

## Issue #10: Missing JSDoc documentation for utility functions
The utility functions in `helpers.ts`, `dateUtils.ts`, and `stringUtils.ts` lack documentation comments. Adding JSDoc would improve developer experience and IDE support.

**Files:** `src/utils/helpers.ts`, `src/utils/dateUtils.ts`, `src/utils/stringUtils.ts`

---

## Issue #11: Notification system is not connected to any events
The `notificationStore` has `addNotification` method but it's never called anywhere. Task completions, assignments, and other events should trigger notifications.

**Files:** `src/store/notificationStore.ts`, `src/store/taskStore.ts`

---

## Issue #12: Duplicate data fetching across pages
`Dashboard`, `ProjectDetail`, `TeamMembers`, and `Settings` pages each call `fetchUsers()` independently in their `useEffect`. Need a centralized data loading strategy or context provider.

**Files:** `src/pages/Dashboard.tsx`, `src/pages/ProjectDetail.tsx`, `src/pages/TeamMembers.tsx`

---

## Issue #13: simulateError function defined but never used
`apiUtils.ts` exports a `simulateError` function for testing error scenarios, but none of the API functions use it. Error handling paths are untested.

**File:** `src/api/apiUtils.ts`

---

## Issue #14: Dead code - unused utility functions
Several utility functions are exported but never imported anywhere: `slugify`, `highlightText`, `chunk`, `uniqueBy` in stringUtils and helpers. Should either be used or removed.

**Files:** `src/utils/stringUtils.ts`, `src/utils/helpers.ts`

---

## Issue #15: CommentList and ActivityFeed components not integrated
The `CommentList` and `ActivityFeed` components are fully implemented but not used in any page. They should be integrated into the task detail view or dashboard.

**Files:** `src/components/CommentList/index.tsx`, `src/components/ActivityFeed/index.tsx`, `src/pages/Dashboard.tsx`
