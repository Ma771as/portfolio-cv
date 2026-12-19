# Dual-Mode Portfolio & CV Automation
[![Python](https://img.shields.io/badge/Python-3-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![Jinja2](https://img.shields.io/badge/Jinja2-Template%20Engine-B41717?logo=jinja&logoColor=white)](https://jinja.palletsprojects.com/)

A static site generator built with Python and Jinja2 that automates the creation of a dual-mode portfolio website from a single source of truth (cv_data.json).
Updating one JSON file automatically compiles both:

- GUI-CV: A modern, interactive web portfolio with a dynamic timeline, project grid, and an interactive world map for language reach.
- CLI-CV: A retro, browser-based terminal interface with custom command-parsing logic, history navigation, and switchable themes.



| GUI Portfolio | CLI Terminal CV |
| :---: | :---: |
| ![GUI Portfolio Preview](assets/gui-preview.png) | ![CLI Terminal CV Preview](assets/cli-preview.png) |


## Project Architecture

```text
.
├── assets                        # Preview Images for the README.md preview CLI & GUI
│   ├── *.png
├── build.py                      # Main Python build script
├── cv_data.json                  # Single source of truth for all CV/Portfolio content
├── dist/                         # [AUTO-GENERATED] Ready-to-deploy output folder
│   ├── CLI-CV/
│   │   ├── commands.js
│   │   ├── index.html
│   │   ├── style.css
│   │   └── terminal.js
│   └── GUI-CV/
│       ├── images
│       │   ├── *.png              # Photos for the badges and Profile pic
│       ├── index.html
│       ├── script.js
│       └── style.css
├── README.md
├── requirements.txt
├── static/                        # Static assets copied directly during build
│   ├── cli-cv/                    # HTML, CSS, and terminal logic for the CLI version
│   │   ├── index.html
│   │   ├── style.css
│   │   └── terminal.js
│   └── gui-cv/                    # CSS, JS, and images for the GUI version
│       ├── images
│       │   ├── *.png
│       ├── script.js
│       └── style.css
├── templates/                     # Jinja2 templates
│   ├── CLI/
│   │   └── commands.js.j2         # Template for the CLI commands & links
│   └── GUI/
│       └── index.html.j2          # Template for the GUI webpage
```

## Prerequisites & Setup
This project requires Python 3 and uses a virtual environment (.venv).
If setting this up on a new machine, create the virtual environment and install dependencies:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

## How to Update & Rebuild Your Site
Whenever you earn a new certification, finish a project, or update your work experience, follow this 3-step workflow:

```mermaid
flowchart LR
    A[cv_data.json] --> D[build.py + Jinja2]
    B[templates/] --> D
    C[static/] --> D
    D --> E[dist/GUI-CV]
    D --> F[dist/CLI-CV]

```

### Step 1: Edit cv_data.json
Open cv_data.json and update your information.

> [!WARNING]
> Never edit files in `dist/` by hand. They are overwritten every time the build script runs.

Images: Certification badges come from cv_data.json, place badge files inside static/gui-cv/images/ and reference only the file name (ex., "CompTIA_SEC-PLUS.png"), as the Jinja2 template prepends ./images/ automatically. The profile photo is hardcoded in templates/GUI/index.html.j2 as ./images/ProfilePic.jpeg.


### Step 2: Run the Build Script
Activate your virtual environment (if not already active) and run build.py:

```bash
source .venv/bin/activate
python3 build.py
```

What build.py does under the hood:

- Sets the working directory to the script's location so it runs reliably from anywhere.
- Loads the updated data from cv_data.json.
- Deletes the existing dist/ directory to ensure a clean build.
- Renders templates/GUI/index.html.j2 into dist/GUI-CV/index.html and copies over static/gui-cv/.
- Renders templates/CLI/commands.js.j2 into dist/CLI-CV/commands.js and copies over static/cli-cv/.


### Step 3: Verify & Deploy
- Local Preview: Open dist/GUI-CV/index.html or dist/CLI-CV/index.html in your browser (or spin up a local server with `python3 -m http.server -d dist`) to verify that everything renders properly and links work.
- Deploy: Copy dist/GUI-CV and dist/CLI-CV over your published folders, then commit and push your changes.

```bash
cp -r dist/GUI-CV/. ../GUI-CV/
cp -r dist/CLI-CV/. ../CLI-CV/
```
> [!NOTE]
> cp -r only adds and overwrites files. If you delete a file from static/, remove the old copy from the published folder manually. Run these from the cv-builder folder

### Deployment
- Hosting: GitHub Pages serves the site from the main branch, root folder.
- Publishing: Pushing to main updates the live site.
- Live paths: The published GUI and CLI portfolios live under the GUI-CV and CLI-CV folders.
- Branching: Build new features or experiments on a branch (git switch -c <branch-name>) and merge into main once ready.

## Behavior & Data Rules
Keep these structural rules in mind when adding or reordering entries in cv_data.json:

- List Ordering & GUI Pagination: The order of items in each JSON array dictates their order on the page. In the GUI, only the first 4 projects are visible initially until the user clicks "Show More Projects". The order of contacts and of CLI projects also sets the numbers used by `contact use` and `project go`, because both lists are generated from the data, so do not edit `PROJECT_LINKS` or `CONTACT_LINKS` by hand.
- CLI Project Visibility: A project appears in the CLI projects command only if it has a cli_summary (not null). The CLI automatically numbers visible projects 1, 2, 3... in order.
- Project Links vs. Status: A project with "url": null renders its status text instead of a GitHub link button.
- Timeline Node IDs & Active State: Every timeline node must have a unique id. The first timeline node in the JSON array is automatically marked active when the GUI loads.
- CLI Experience (exp) Filtering: A timeline node appears in the CLI exp command only if it contains bullets. Any timeline node with bullets must also include a cli_title.
- Contact Target Behavior: The new_tab boolean on a contact entry controls whether the link opens in a new browser tab (target="_blank").

## What Is Not in cv_data.json (Hardcoded Content)
Some copy and configuration data are intentionally hardcoded in the templates or static scripts rather than stored in the JSON:

- GUI Hero & "Who am I?" Intro Paragraph: Hardcoded in templates/GUI/index.html.j2.
- Profile Photo Path: Hardcoded in templates/GUI/index.html.j2 as ./images/ProfilePic.jpeg.
- Download CV Button Link: Hardcoded in templates/GUI/index.html.j2.
- CLI Static Commands & ASCII Banners: The help, about, and themes outputs, as well as the ASCII art banners, are hardcoded in templates/CLI/commands.js.j2.
- World Map Language Data: Country codes, population stats, and descriptions for the interactive map are hardcoded in static/gui-cv/script.js.

## Quick Reference: Where to Change What
| What You Want to Change | File to Edit | Notes |
| :--- | :--- | :--- |
| **Content & Data** (Projects, certs, timeline entries, contacts, education) | `cv_data.json` | Single source of truth for both GUI and CLI versions. |
| **GUI Layout & Static Text** (Hero section, "Who am I?" intro, HTML structure) | `templates/GUI/index.html.j2` | Jinja2 template for `dist/GUI-CV/index.html`. |
| **GUI Styling** (Colors, cards, layout responsiveness) | `static/gui-cv/style.css` | Copied directly into `dist/GUI-CV/`. |
| **GUI Map Data & Interactivity** (Language map countries/stats, button toggles) | `static/gui-cv/script.js` | Timeline content is in JSON; interactive logic stays here. |
| **CLI Commands & ASCII Banners** (`help`, `about`, `themes` text, ASCII art) | `templates/CLI/commands.js.j2` | Jinja2 template for `dist/CLI-CV/commands.js`. |
| **CLI Terminal Logic & Styling** (Command parsing, themes, prompts) | `static/cli-cv/terminal.js` & `style.css` | Copied directly into `dist/CLI-CV/`. |
| **Build Pipeline** (Output paths, new templates/pages) | `build.py` | Run `python3 build.py` after any edit to regenerate `dist/`. |