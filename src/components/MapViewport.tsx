import "leaflet/dist/leaflet.css";
import type { LatLngTuple, Map as LeafletMap } from "leaflet";
import { type ReactNode, type Ref, useEffect, useState } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import type { LocationObject } from "../context/LocationContext";
import MapControls from "./MapControls";

const initialCenter: LatLngTuple = [51.505, -0.115];

function getDefaultZoom(width: number) {
	return width < 768 ? 12 : 13;
}

export function getPosition({
	lat,
	long,
}: LocationObject): LatLngTuple | undefined {
	if (lat === null || long === null) return;
	const position: LatLngTuple = [Number(lat), Number(long)];
	if (position.every(Number.isFinite)) return position;
}

function fitRoute(map: LeafletMap, route: LatLngTuple[]) {
	map.fitBounds(route, { padding: [48, 48], maxZoom: 16, animate: false });
}

export default function MapViewport({
	centre,
	route,
	children,
	ref,
}: {
	centre?: LatLngTuple;
	route?: LatLngTuple[];
	children?: ReactNode;
	ref?: Ref<HTMLElement>;
}) {
	const [map, setMap] = useState<LeafletMap | null>(null);
	const [lat, lng] = centre ?? initialCenter;

	useEffect(() => {
		if (!map) return;
		const container = map.getContainer();
		let width = container.clientWidth;
		const resizeObserver = new ResizeObserver(() => {
			const nextWidth = container.clientWidth;
			if (!nextWidth || !container.clientHeight) return;
			map.invalidateSize({ debounceMoveend: true });
			if (nextWidth !== width && route && route.length > 1)
				fitRoute(map, route);
			width = nextWidth;
		});
		resizeObserver.observe(container);
		return () => resizeObserver.disconnect();
	}, [map, route]);

	useEffect(() => {
		if (!map) return;
		if (route && route.length > 1) {
			fitRoute(map, route);
		} else {
			map.panTo([lat, lng], { animate: false });
		}
	}, [map, lat, lng, route]);

	function resetView() {
		if (!map) return;
		if (route && route.length > 1) {
			fitRoute(map, route);
		} else {
			map.setView([lat, lng], getDefaultZoom(map.getSize().x), {
				animate: false,
			});
		}
	}

	return (
		<main
			ref={ref}
			className={route ? "map-viewport map-viewport--route" : "map-viewport"}
			aria-label="Interactive map"
		>
			<MapContainer
				ref={setMap}
				center={initialCenter}
				zoom={getDefaultZoom(document.documentElement.clientWidth)}
				scrollWheelZoom={false}
				zoomControl={false}
				attributionControl={false}
				className="map-frame"
			>
				<TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
				{children}
			</MapContainer>
			{map && <MapControls map={map} onReset={resetView} />}
		</main>
	);
}
