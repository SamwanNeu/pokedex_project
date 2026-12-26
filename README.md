
# Pokédex Field Guide

## Project Overview
Pokédex Field Guide is an interactive web application developed using React, Vite and Tailwind CSS. The application allows users to explore Pokémon, view detailed information, build their own Pokémon team, compare statistics and test their knowledge through a guessing quiz.

The application retrieves live Pokémon data from PokéAPI and includes a bundled sample dataset as a fallback when live data is unavailable.

## Project Objectives
- Develop a functional multi-page React application.
- Retrieve and display data from an external API.
- Implement reusable components and custom React hooks.
- Manage shared application state using React Context.
- Store user preferences and team data using localStorage.
- Create a responsive and accessible user interface.
- Prepare the application for production deployment.

## Features
### 1. Field Guide
- Browse 1,025 Pokémon from the National Pokédex.
- Search Pokémon by name or Pokédex number.
- Filter Pokémon by type.
- Sort Pokémon by name or Pokédex number.
- Switch between grid and list views.
- Browse Pokémon.
- Expand Pokémon cards to view descriptions.
- Add and remove Pokémon from the team.
- Switch between live and sample data.

### 2. Pokémon Details
- Display Pokémon artwork and descriptions.
- View Pokémon height, weight and abilities.
- Display individual base statistics and Base Stat Total (BST).
- View type weaknesses, resistances and immunities.
- Display evolution chains and evolution requirements.
- View additional species information.
- Navigate between Pokémon.

### 3. Team Builder
- Build a team of up to six Pokémon.
- Search, add and remove team members.
- Prevent duplicate Pokémon from being selected.
- Calculate average team statistics and BST.
- Analyse offensive type coverage.
- Identify shared defensive weaknesses.
- Save team members across browser sessions.

### 4. Pokémon Comparison
- Select two Pokémon for side-by-side comparison.
- Compare individual base statistics.
- Highlight the higher statistic between both Pokémon.
- Compare Base Stat Totals.
- Display defensive type matchups.
- Swap selected Pokémon.
- Preserve selected Pokémon in the URL.

### 5. Pokémon Quiz
- Identify Pokémon using their silhouettes.
- Eight randomly generated rounds per session.
- Four answer choices per round.
- Reveal the Pokémon after answering.
- Track score, current streak and best streak.
- Display final results and accuracy.
- Save the personal best score using localStorage.
- Support keyboard shortcuts and replay functionality.

### 6. User Interface and Accessibility
- Responsive layouts for mobile and desktop.
- Light and dark mode.
- Persistent theme preferences.
- Keyboard navigation.
- Visible focus indicators.
- Accessible form labels.
- Reduced motion support.
- Loading, empty and error states.

## Technologies Used
| Technology    | Purpose |
| React         | Building reusable UI components |
| Vite          | Development server and production build |
| JavaScript    | Application logic and data processing |
| Tailwind CSS  | Styling and responsive design |
| React Router  | Page navigation and routing |
| React Context | Shared team state management |
| PokéAPI       | Retrieving Pokémon information |
| localStorage  | Saving user data and preferences |

## Application Routes
The application uses hash-based routing.
| Route             | Description |
| /#/               | Pokémon Field Guide |
| /#/pokemon/:id    | Individual Pokémon details |
| /#/team           | Team Builder |
| /#/compare        | Pokémon Comparison |
| /#/quiz           | Pokémon Quiz |
Invalid routes display a Not Found page.

## Installation and Setup
### Prerequisites
- Node.js
- npm

### Install Dependencies
Open the project directory in a terminal and run:

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

## Data Source
The application uses PokéAPI to retrieve Pokémon information.
API website: https://pokeapi.co/
The live dataset contains Pokémon from National Pokédex numbers 1 to 1025.
A bundled sample dataset containing 25 Pokémon is used when live roster data is unavailable. The sample dataset is also used for the Pokémon quiz.
Live roster data is cached locally to reduce repeated API requests.
Pokémon card descriptions are retrieved on demand to reduce initial loading time.

## Data Persistence
The application uses browser localStorage to store:
- Selected team members.
- Light and dark mode preferences.
- Quiz personal best score.
- Cached Pokémon roster data.

This allows users to retain their saved information after refreshing or reopening the application.

## Error Handling
The application includes error handling for:
- Failed API requests.
- Network timeouts.
- Invalid Pokémon IDs.
- Unknown application routes.
- Invalid localStorage data.
- Empty search results.
- Maximum team capacity.

## Challenges and Limitations
- Retrieving the full Pokémon roster may take time during the initial load.
- Pokémon detail pages and on-demand descriptions require internet access.
- Some special evolution requirements are not fully supported.
- The quiz currently uses the bundled dataset of 25 Pokémon.
- Loading progress is displayed instead of loading skeletons.

## Future Improvements
- Implement loading skeletons.
- Expand the quiz to include more Pokémon.
- Introduce quiz difficulty levels.
- Add a Pokémon favourites system.
- Provide team recommendations based on type coverage.
- Improve offline support.
- Implement automated component and functionality testing.

## Live Deployment
Platform: Vercel
Live URL: https://pokedexproject-j7ahs4bn4-arif-522f.vercel.app

## Author
Mohamad Arif Bin Abdul Raof

## Acknowledgements
- PokéAPI for providing Pokémon data.
- PokéAPI Sprites Repository for Pokémon artwork.
- React, Vite and Tailwind CSS for the development tools.

This application was developed as an educational project.

Pokémon and its associated characters belong to their respective copyright owners.
