import { NavLink, Outlet, useNavigation, useLocation } from "react-router";

import "./App.css";

const EXCLUDES_PATH = ["/heroes", "/locations", "/episodes"];

const ExtendedLink = ({ to, children }) => (
	<NavLink
		style={({ isActive }) => {
			if (isActive) {
				return { color: "red" };
			}
		}}
		to={to}
	>
		{children}
	</NavLink>
);

function Spinner() {
	return <div>Загрузка...</div>;
}

function App() {
	const navigation = useNavigation();
	const location = useLocation();

	const isChangingSection = () => {
		if (navigation.state !== "loading" || !navigation.location) {
			return false;
		}

		const currentPath = location.pathname;
		const nextPath = navigation.location.pathname;

		const currentRoot = "/" + currentPath.split("/")[1];
		const nextRoot = "/" + nextPath.split("/")[1];

		return currentRoot !== nextRoot;
	};

	const showGlobalSpinner = isChangingSection();

	return (
		<>
			<ul>
				<li>
					<ExtendedLink to="/">Главная</ExtendedLink>
				</li>
				<li>
					<ExtendedLink to="heroes">Герои</ExtendedLink>
				</li>
				<li>
					<ExtendedLink to="locations">Локации</ExtendedLink>
				</li>
				<li>
					<ExtendedLink to="episodes">Эпизоды</ExtendedLink>
				</li>
			</ul>
			{showGlobalSpinner ? <Spinner /> : <Outlet />}
		</>
	);
}

export default App;
