import { type ReactNode, useState } from "react";
import { useLocation } from "../hooks/useLocation";
import Icon from "./Icon";
import LocationForm from "./LocationForm";

export default function RouteMapLocationForm({
	children,
	onSelectDestination,
}: {
	children: ReactNode;
	onSelectDestination: () => void;
}) {
	const { startLocation, endLocation, setStartLocation, setEndLocation } =
		useLocation();
	const [startQuery, setStartQuery] = useState(startLocation.location ?? "");
	const [endQuery, setEndQuery] = useState(endLocation.location ?? "");
	const [swapCount, setSwapCount] = useState(0);

	function swapLocations() {
		setStartLocation(endLocation);
		setEndLocation(startLocation);
		setStartQuery(endQuery);
		setEndQuery(startQuery);
		// Reset both search menus and discard any lookups for the previous fields.
		setSwapCount((count) => count + 1);
	}

	return (
		<section className="search-strip" aria-label="Location search">
			<div className="search-inner route-search-card">
				<div className="route-fields">
					<LocationForm
						key={`start-${swapCount}`}
						type="start"
						query={startQuery}
						setQuery={setStartQuery}
					/>
					<div className="swap-control">
						<button
							type="button"
							aria-label="Swap locations"
							title="Swap start and destination"
							disabled={
								!startQuery &&
								!endQuery &&
								!startLocation.location &&
								!endLocation.location
							}
							onClick={swapLocations}
						>
							<Icon name="swap_horiz" />
						</button>
					</div>
					<LocationForm
						key={`end-${swapCount}`}
						type="end"
						query={endQuery}
						setQuery={setEndQuery}
						onSelect={onSelectDestination}
					/>
				</div>
				{children}
			</div>
		</section>
	);
}
