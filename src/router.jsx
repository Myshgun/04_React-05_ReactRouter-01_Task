import { createBrowserRouter } from "react-router";
import App from "./App";
import { Episodes, Heroes, Home, Locations, NotFound } from "./pages";

import { HeroPage } from "./pages/HeroPage";
import { EpisodePage } from "./pages/EpisodePage";
import { LocationPage } from "./pages/LocationPage";

import { heroesLoader } from "./pages/HeroesLoader";
import { locationsLoader } from "./pages/LocationsLoader";
import { episodesLoader } from "./pages/EpisodesLoader";

import { heroLoader } from "./pages/HeroLoader";
import { episodeLoader } from "./pages/EpisodeLoader";
import { locationLoader } from "./pages/LocationLoader";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <App />,
		errorElement: <NotFound />,
		children: [
			{
				index: true,
				element: <Home />,
			},
			{
				path: "heroes",
				element: <Heroes />,
				loader: heroesLoader,
				children: [
					{
						path: ":heroId",
						element: <HeroPage />,
						loader: heroLoader,
					},
				],
			},
			{
				path: "locations",
				element: <Locations />,
				loader: locationsLoader,
				children: [
					{
						path: ":locationId",
						element: <LocationPage />,
						loader: locationLoader,
					},
				],
			},
			{
				path: "episodes",
				element: <Episodes />,
				loader: episodesLoader,
				children: [
					{
						path: ":episodeId",
						element: <EpisodePage />,
						loader: episodeLoader,
					},
				],
			},
		],
	},
]);
