# ProFolio - Personal Portfolio

A professional, responsive, and fully customizable personal portfolio website. Built with a focus on performance, aesthetics, and ease of management through an integrated admin dashboard.

## Features

- **Responsive Design**: Fully optimized for mobile, tablet, and desktop viewing.
- **Dark/Light Mode**: Seamless transition between themes with system preference detection.
- **Admin Dashboard**: A secure, client-side interface to manage all portfolio content without touching code.
- **Dynamic Content**:
  - Professional Hero section with personalized taglines.
  - Detailed "About Me" and Skills sections.
  - Interactive Education timeline.
  - Projects showcase with technology badges.
  - Achievements and Certifications grid.
  - Community Contributions and Open Source tracking.
- **Contact Integration**: Easy-to-reach contact information and social media links.
- **CV/Resume Management**: Direct links or file uploads for professional resumes.

## Technology Stack

- **Frontend**: React 19, TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Font Awesome
- **Fonts**: Inter (via Google Fonts)
- **State Management**: React Context API
- **Persistence**: LocalStorage (for client-side content management)

## Getting Started

### Prerequisites

- A modern web browser.
- Node.js (if running in a local development environment).

### Installation & Usage

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   ```

2. **Navigate to the project root**:
   ```bash
   cd profolio
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Access the Admin Dashboard**:
   Navigate to `/#admin` in your browser URL to modify your portfolio content. Changes are saved instantly to your local storage.

## Folder Structure

- `/components`: Reusable UI components and page sections.
- `/context`: Theme and Data context providers.
- `/services`: External API and utility services.
- `/types`: TypeScript interfaces and enums.
- `constants.ts`: Initial portfolio data and configuration.

## License

This project is open-source and available under the [MIT License](LICENSE).
