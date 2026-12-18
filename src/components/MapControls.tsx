import type { Map as LeafletMap } from "leaflet";
import { useEffect, useState } from "react";
import Icon from "./Icon";

export const osmCopyright = "https://www.openstreetmap.org/copyright";

function getMapScale(map: LeafletMap) {
	const { x, y } = map.getSize();
	const maxWidth = Math.min(64, x);
	if (!maxWidth || !y) return null;

	const left = map.containerPointToLatLng([0, y / 2]);
	const right = map.containerPointToLatLng([maxWidth, y / 2]);
	const metres = map.distance(left, right);
	if (metres <= 0) return null;

	const magnitude = 10 ** Math.floor(Math.log10(metres));
	const step = [5, 2, 1].find((factor) => magnitude * factor <= metres) ?? 1;
	const distance = step * magnitude;

	return {
		width: (maxWidth * distance) / metres,
		label: distance >= 1000 ? `${distance / 1000} km` : `${distance} m`,
	};
}

export default function MapControls({
	map,
	onReset,
}: {
	map: LeafletMap;
	onReset: () => void;
}) {
	const [display, setDisplay] = useState(() => ({
		zoom: map.getZoom(),
		scale: getMapScale(map),
	}));

	useEffect(() => {
		function update() {
			setDisplay({ zoom: map.getZoom(), scale: getMapScale(map) });
		}

		map.on("moveend zoomend resize", update);
		return () => {
			map.off("moveend zoomend resize", update);
		};
	}, [map]);

	return (
		<>
			<fieldset className="map-controls" aria-label="Map controls">
				<button
					type="button"
					aria-label="Zoom in"
					disabled={display.zoom >= map.getMaxZoom()}
					onClick={() => map.zoomIn()}
				>
					<Icon name="add" />
				</button>
				<button
					type="button"
					aria-label="Zoom out"
					disabled={display.zoom <= map.getMinZoom()}
					onClick={() => map.zoomOut()}
				>
					<Icon name="remove" />
				</button>
				<button type="button" aria-label="Reset map view" onClick={onReset}>
					<Icon name="my_location" />
				</button>
			</fieldset>
			<div className="map-credit">
				{display.scale && (
					<span className="map-scale">
						<span
							className="map-scale-rule"
							style={{ inlineSize: display.scale.width }}
							aria-hidden="true"
						/>
						{display.scale.label}
					</span>
				)}
				<a href={osmCopyright} aria-label="OpenStreetMap contributors">
					<span className="map-credit-full">OpenStreetMap contributors</span>
					<abbr className="map-credit-short" title="OpenStreetMap contributors">
						OSM
					</abbr>
				</a>
			</div>
		</>
	);
}
