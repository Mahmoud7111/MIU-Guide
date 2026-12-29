<h1 align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/readme/hero-still.png">
    <img src="docs/readme/hero.webp" width="100%" alt="MIU Guide: a university website and a student portal, with a campus you can spin. A 3D campus model rotates beside the title.">
  </picture>
</h1>

<p align="center">
  A front end for <b>Misr International University</b>, built by three students for a web hackathon.<br>
  Visitors explore the university. Students run their semester. That spinning campus is the real model from the app.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-8B0000?style=flat-square&logo=react&logoColor=white&labelColor=1A1A1A" alt="React 19">
  <img src="https://img.shields.io/badge/Vite-8-8B0000?style=flat-square&logo=vite&logoColor=white&labelColor=1A1A1A" alt="Vite 8">
  <img src="https://img.shields.io/badge/React_Router-7-8B0000?style=flat-square&logo=reactrouter&logoColor=white&labelColor=1A1A1A" alt="React Router 7">
  <img src="https://img.shields.io/badge/Framer_Motion-12-8B0000?style=flat-square&logo=framer&logoColor=white&labelColor=1A1A1A" alt="Framer Motion 12">
  <img src="https://img.shields.io/badge/CSS_Modules-no_UI_kit-8B0000?style=flat-square&logo=css&logoColor=white&labelColor=1A1A1A" alt="CSS Modules, no UI kit">
</p>

<p align="center">
  <a href="#four-questions-every-student-asks"><b>See it work</b></a> &nbsp;·&nbsp;
  <a href="#run-it-in-a-minute"><b>Run it</b></a> &nbsp;·&nbsp;
  <a href="#how-it-fits-together"><b>How it works</b></a> &nbsp;·&nbsp;
  <a href="#whats-real-and-whats-mocked"><b>What's mocked</b></a> &nbsp;·&nbsp;
  <a href="#team"><b>Team</b></a>
</p>

<br>

## One university, two front doors

<table>
  <tr>
    <td width="50%"><img src="docs/readme/website.webp" alt="Public home page with a full-screen video of the MIU gate"></td>
    <td width="50%"><img src="docs/readme/portal.webp" alt="Student dashboard showing GPA, attendance, exams and today's schedule"></td>
  </tr>
  <tr>
    <td valign="top">
      <h3>The public website</h3>
      For future students and curious visitors. Browse seven faculties, admissions steps, clubs, sports and news, then walk the campus in 3D before ever setting foot on it.
    </td>
    <td valign="top">
      <h3>The student portal</h3>
      For the people already here. GPA, attendance, timetable, exams, calendar and campus map live behind one login, summed up on a dashboard that knows what's next today.
    </td>
  </tr>
</table>

<br>

## Four questions every student asks

The portal is more than a place to look at numbers. It answers the questions you'd normally message a group chat about.

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>"Where on earth is M304?"</h3>
      <img src="docs/readme/find-a-room.webp" alt="Searching M304 opens Room 304, Main Building, floor 3, beside the 3D campus">
      <p>Type a room code. The search reads the building and the floor from it, then opens the details next to the 3D campus. It finds buildings and professors too, with tabs for facilities and food.</p>
    </td>
    <td width="50%" valign="top">
      <h3>"Can I skip this lecture?"</h3>
      <img src="docs/readme/attendance.webp" alt="What If Simulator projecting attendance for two courses">
      <p>The What If Simulator projects each course's attendance from the sessions you plan to attend, and flags it before you slide under 75%.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>"What do I need for a 3.8?"</h3>
      <img src="docs/readme/gpa-target.webp" alt="Target GPA calculator: at least an A in all remaining courses to reach 3.80">
      <p>Drag the slider to your dream GPA. You get the minimum grade for your remaining credits, or an honest "not achievable".</p>
    </td>
    <td width="50%" valign="top">
      <h3>"When do I start studying?"</h3>
      <img src="docs/readme/study-plan.webp" alt="Study plan with start dates, study hours and warnings about exams two days apart">
      <p>The study planner works backwards from every exam, suggests a start date and hours per day, and warns you when two exams land too close together.</p>
    </td>
  </tr>
</table>

<br>

## Light by day, dark by deadline

<img src="docs/readme/themes.webp" width="100%" alt="The dashboard split diagonally between the light and dark themes">

One click switches the theme everywhere, and the app remembers your choice.

<br>

## Run it in a minute

You need [Node.js](https://nodejs.org) 20.19+ or 22.12+.

```bash
git clone https://github.com/Mahmoud7111/MIU-Guide.git
cd MIU-Guide/client
npm install
npm run dev
```

Open <http://localhost:5173>, choose **Student Portal**, and sign in with the demo account:

| Email | Password |
| :-- | :-- |
| `student@miuegypt.edu.eg` | `12345678` |

> [!TIP]
> Start with **Campus Map** in the portal and search for `M304` or `PH 102`. Then open **GPA Calculator → Target Calculator** and drag the slider.

<details>
<summary><b>All scripts</b></summary>
<br>

Run these inside `client/`.

| Command | What it does |
| :-- | :-- |
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Builds for production into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint |

To deploy on Vercel, set the root directory to `client`. The included [`vercel.json`](client/vercel.json) already sends every path to the app, so deep links work.

</details>

<br>

## How it fits together

```mermaid
flowchart LR
    V([Visitor]) --> W[Public website<br/>12 routes]
    S([Student]) --> G{Signed in?}
    G -- no --> L[Login]
    L --> P
    G -- yes --> P[Student portal<br/>7 tools]

    W --> M[3D campus model]
    P --> M
    P --> E[GPA and attendance<br/>calculators]
    P --> D[(Mock services)]
    W --> C[(Static data)]

    classDef brand fill:#8B0000,stroke:#8B0000,color:#fff
    class W,P brand
```

- **Fast first visit.** Public pages other than Home load only when you open them.
- **Themes from tokens.** Colors, type and spacing are CSS variables, so dark mode is one attribute on `<html>`.
- **Math on its own.** GPA and attendance rules are plain functions in [`gpaUtils.js`](client/src/lib/gpaUtils.js) and [`attendanceUtils.js`](client/src/lib/attendanceUtils.js), separate from the interface.

<details>
<summary><b>The math behind the 3.8</b></summary>
<br>

To reach a target GPA, the calculator finds the average grade points you need across your remaining credits:

$$
\text{needed} = \frac{\text{target} \times (C_{done} + C_{left}) - \text{GPA} \times C_{done}}{C_{left}}
$$

In the screenshot, 6 credits are done at a 3.65 GPA and 130 are left:

$$
\frac{3.8 \times 136 - 3.65 \times 6}{130} \approx 3.81
$$

An A- is worth 3.7, which isn't enough. So the answer is an **A**. Anything above 4.0 is reported as not achievable.

Attendance works on two thresholds: **85% and up is safe**, **75% to 85% is a warning**, and below 75% is danger.

</details>

<details>
<summary><b>Every page and its route</b></summary>
<br>

| Public website | Route |
| :-- | :-- |
| Home | `/` |
| About | `/about` |
| Academics | `/academics` |
| Faculty details | `/academics/:facultyId` |
| Admissions | `/admissions` |
| Student life | `/student-life` |
| News and articles | `/news`, `/news/:newsId` |
| Campus, buildings, rooms | `/campus`, `/campus/buildings`, `/campus/rooms` |
| Contact | `/contact` |

| Student portal (sign-in required) | Route |
| :-- | :-- |
| Dashboard | `/portal/dashboard` |
| Schedule | `/portal/schedule` |
| Calendar | `/portal/calendar` |
| Attendance | `/portal/attendance` |
| Exams | `/portal/exams` |
| GPA calculator | `/portal/gpa` |
| Campus map | `/portal/campus` |

Sign-in and registration live at `/login` and `/register`.

</details>

<details>
<summary><b>Project structure</b></summary>
<br>

```text
MIU-Guide/
├── client/
│   ├── public/            Logo and icons
│   ├── src/
│   │   ├── assets/        3D campus model, video, photos
│   │   ├── components/    Layouts and shared UI (3D map, chatbot, cards)
│   │   ├── context/       Auth, theme and language providers
│   │   ├── data/          Faculties, buildings, news, programs
│   │   ├── hooks/         Countdown, debounce, local storage and more
│   │   ├── lib/           GPA, attendance and date logic, route constants
│   │   ├── pages/         public/, portal/ and auth/
│   │   ├── routes/        Router and the portal's sign-in guard
│   │   ├── services/      Mock schedule, exam, event and auth services
│   │   └── styles/        Design tokens and global styles
│   ├── vercel.json
│   └── vite.config.js
└── docs/readme/           Images on this page
```

</details>

<br>

## What's real and what's mocked

This is a hackathon front end with no server behind it.

| Works today | Demo only |
| :-- | :-- |
| GPA, target and attendance calculations | Sign-in and registration: simulated, stored in the browser |
| 3D campus, room search and building directory | Courses, exams and events: sample Spring 2026 data |
| Study plans with exam conflict warnings | Chat assistant: keyword replies, not AI |
| Light and dark themes | Arabic: right-to-left support is in the code, with no translations or language switch yet |

> [!NOTE]
> The sample semester is Spring 2026, so later dates show no upcoming exams. The portal screenshots here were taken with the clock set to 5 May 2026.

**Next steps:** connect a real API through [`services/`](client/src/services), add real authentication, and finish the Arabic version.

<br>

## Team

<table align="center">
  <tr>
    <td align="center" width="260"><b>Mahmoud Sayed</b></td>
    <td align="center" width="260"><b>Mina Samaan</b></td>
    <td align="center" width="260"><b>Omar Mohamed Abass</b></td>
  </tr>
</table>

<p align="center">
  <sub>A student project. For official information, contact Misr International University directly.</sub>
</p>
