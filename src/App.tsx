import { useState } from "react";
import Stack from "react-bootstrap/Stack";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import RouteMap from "./components/RouteMap";
import SingleMap from "./components/SingleMap";
import { LocationContextProvider } from "./context/LocationContext";

import "./App.css";

function App() {
	const [activeTab, setActiveTab] = useState<"single" | "route">("single");

	return (
		<LocationContextProvider>
			<Stack
				gap={3}
				className="app-container mt-3 text-white px-3 pb-3 shadow-lg"
			>
				<Stack className="mt-2 align-items-center">
					<h1>Route Finder</h1>
				</Stack>
				<Tabs
					id="zenidmap-tabs"
					activeKey={activeTab}
					onSelect={(k) => setActiveTab(k as "single" | "route")}
					className="app-tabs mb-3"
				>
					<Tab eventKey="single" title="Single Map">
						<SingleMap />
					</Tab>
					<Tab eventKey="route" title="Route Finder">
						<RouteMap key={activeTab} />
					</Tab>
				</Tabs>
			</Stack>
		</LocationContextProvider>
	);
}

export default App;
