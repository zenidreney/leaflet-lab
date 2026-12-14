import { useState } from "react";
import { useLocation } from "../hooks/useLocation";
import LocationForm from "./LocationForm";
import MapViewport, { getPosition } from "./MapViewport";

export default function SingleMap({ active }: { active: boolean }) {
	const { startLocation } = useLocation();
	const [query, setQuery] = useState(startLocation.location ?? "");

	return (
		<>
			<section className="search-strip" aria-label="Location search">
				<div className="search-inner">
					<div className="single-search-card">
						{active && (
							<LocationForm type="single" query={query} setQuery={setQuery} />
						)}
					</div>
				</div>
			</section>
			<MapViewport centre={getPosition(startLocation)} />
		</>
	);
}
