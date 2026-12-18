import { useState } from "react";
import Nav from "react-bootstrap/Nav";
import Tab from "react-bootstrap/Tab";
import Icon from "./components/Icon";
import RouteMap from "./components/RouteMap";
import SingleMap from "./components/SingleMap";
import { LocationContextProvider } from "./context/LocationContext";

import "./App.css";

function App() {
	const [activeTab, setActiveTab] = useState("route");

	return (
		<LocationContextProvider>
			<Tab.Container
				id="map-views"
				activeKey={activeTab}
				onSelect={(key) => {
					if (key) setActiveTab(key);
				}}
				transition={false}
				mountOnEnter
			>
				<header className="app-header">
					<div className="header-inner">
						<div className="app-brand">
							<span className="brand-mark">
								<Icon name="route" />
							</span>
							<h1>Route Finder</h1>
						</div>
						<Nav className="mode-tabs" aria-label="Map views">
							<Nav.Link as="button" type="button" eventKey="single">
								<Icon name="map" /> Single Map
							</Nav.Link>
							<Nav.Link as="button" type="button" eventKey="route">
								<Icon name="directions" /> Route Finder
							</Nav.Link>
						</Nav>
					</div>
				</header>

				<Tab.Content className="app-content">
					<Tab.Pane eventKey="single" className="map-view">
						<SingleMap active={activeTab === "single"} />
					</Tab.Pane>
					<Tab.Pane eventKey="route" className="map-view" unmountOnExit>
						<RouteMap />
					</Tab.Pane>
				</Tab.Content>
			</Tab.Container>
		</LocationContextProvider>
	);
}

export default App;
