import { createBrowserRouter } from "react-router";
import { lazy, Suspense } from "react";
import Layout from "../Layouts/Layout";
import HomeLoader from "../Page/Shared/Loader/HomeLoader";
import AboutLoader from "../Page/Shared/Loader/AboutLoader";
import ProjectLoader from "../Page/Shared/Loader/ProjectLoader";
import ContactLoader from "../Page/Shared/Loader/ContactLoader";
import AchievementsLoader from "../Page/Shared/Loader/AchievementsLoader";

// পেজগুলো lazy import করতে হবে
const Home = lazy(() => import("../Page/Home/Home"));
const About = lazy(() => import("../Page/About/About"));
const Projects = lazy(() => import("../Page/Projects/Projects"));
const Contact = lazy(() => import("../Page/Contact/Contact"));
const Achievements = lazy(() => import("../Page/Achievements/Achievements"));

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<HomeLoader />}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: "/about",
        element: (
          <Suspense fallback={<AboutLoader />}>
            <About />
          </Suspense>
        ),
      },
      {
        path: "/projects",
        element: (
          <Suspense fallback={<ProjectLoader />}>
            <Projects />
          </Suspense>
        ),
      },
      {
        path: "/contact",
        element: (
          <Suspense fallback={<ContactLoader />}>
            <Contact />
          </Suspense>
        ),
      },
      {
        path: "/achievements",
        element: (
          <Suspense fallback={<AchievementsLoader />}>
            <Achievements />
          </Suspense>
        ),
      },
    ],
  },
]);

export default router;
