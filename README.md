# CSE343 – Lab 6: Udemy Landing Page (React)

**Student:** Mahmoud Mohamed Abdelsadek – 2400669

A React clone of the Udemy home page (logged-out view) for the Lab 6 assignment, up to the "trusted companies" section. This is a student exercise and is not affiliated with Udemy.

## Sections
1. Header: logo, Explore, search bar, links, cart, Log in / Sign up
2. Category bar
3. Hero banner with a call to action
4. "All the skills you need in one place": category tabs, topic chips and course cards
5. Trusted companies

## React concepts used
- Components split by section (`Header`, `CategoryBar`, `Hero`, `SkillsSection`, `CourseCard`, `TrustedCompanies`)
- All dummy data kept in JavaScript objects/arrays in `src/data.js`
- `useState` for the active tab, active topic and search input
- Resetting related state when the tab changes
- Rendering lists with `map` and `key`, conditional rendering for badges

## Run
```bash
npm install
npm run dev
```
