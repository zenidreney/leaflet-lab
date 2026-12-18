import type { LatLngTuple } from "leaflet";
import { useEffect, useRef, useState } from "react";
import { CircleMarker, Pane, Polyline } from "react-leaflet";
import { useLocation } from "../hooks/useLocation";
import Icon from "./Icon";
import MapViewport, { getPosition } from "./MapViewport";
import RouteMapLocationForm from "./RouteMapLocationForm";

type RouteData = {
	positions: LatLngTuple[];
	distance: number;
	duration: string;
};

type RouteResponse = {
	routes?: {
		distance: number;
		duration: number;
		geometry: { coordinates: [number, number][] };
	}[];
};

function RoutePin({
	position,
	type,
}: {
	position: LatLngTuple;
	type: "origin" | "destination";
}) {
	return (
		<>
			<CircleMarker
				center={position}
				radius={type === "origin" ? 9 : 10}
				className={`route-pin route-pin--${type}`}
				interactive={false}
			/>
			<CircleMarker
				center={position}
				radius={3.5}
				className={`route-dot route-dot--${type}`}
				interactive={false}
			/>
		</>
	);
}

export default function RouteMap() {
	const { startLocation, endLocation } = useLocation();
	const origin = getPosition(startLocation);
	const destination = getPosition(endLocation);
	const mapRegion = useRef<HTMLElement>(null);

	const coordinates =
		origin && destination
			? `${origin[1]},${origin[0]};${destination[1]},${destination[0]}`
			: null;
	const [retryCount, setRetryCount] = useState(0);
	const [completed, setCompleted] = useState<{
		coordinates: string;
		attempt: number;
		route: RouteData | null;
	} | null>(null);
	const current =
		completed?.coordinates === coordinates && completed.attempt === retryCount
			? completed
			: null;

	useEffect(() => {
		if (!coordinates) return;
		const controller = new AbortController();
		setCompleted(null);

		async function fetchRoute(coordinatePair: string) {
			try {
				const response = await fetch(
					`https://router.project-osrm.org/route/v1/driving/${coordinatePair}?overview=full&geometries=geojson`,
					{
						signal: AbortSignal.any([
							controller.signal,
							AbortSignal.timeout(12000),
						]),
					},
				);
				if (!response.ok) throw new Error("Route request failed");

				const data: RouteResponse = await response.json();
				const route = data.routes?.[0];
				if (
					!route?.geometry?.coordinates?.length ||
					!Number.isFinite(route.distance) ||
					!Number.isFinite(route.duration)
				) {
					throw new Error("No valid route found");
				}

				const positions: LatLngTuple[] = route.geometry.coordinates.map(
					([lng, lat]) => [lat, lng],
				);
				if (positions.some((position) => !position.every(Number.isFinite))) {
					throw new Error("Invalid route coordinates");
				}

				if (!controller.signal.aborted) {
					setCompleted({
						coordinates: coordinatePair,
						attempt: retryCount,
						route: {
							positions,
							distance: Math.floor(route.distance / 1000),
							duration: (route.duration / 3600).toFixed(2),
						},
					});
				}
			} catch {
				if (!controller.signal.aborted) {
					setCompleted({
						coordinates: coordinatePair,
						attempt: retryCount,
						route: null,
					});
				}
			}
		}

		void fetchRoute(coordinates);
		return () => controller.abort();
	}, [coordinates, retryCount]);

	const result = current?.route;
	const status =
		coordinates && !result
			? current
				? "Couldn’t calculate a route."
				: "Calculating route…"
			: "";

	return (
		<>
			<RouteMapLocationForm
				onSelectDestination={() =>
					mapRegion.current?.scrollIntoView({ block: "nearest" })
				}
			>
				<div
					className={status ? "route-status" : "visually-hidden"}
					data-error={Boolean(current && !result)}
				>
					<output>{status}</output>
					{current && !result && (
						<button
							type="button"
							onClick={() => setRetryCount((count) => count + 1)}
						>
							Retry
						</button>
					)}
				</div>
				{result && (
					<output className="route-summary">
						<span className="route-metric">
							<Icon name="straighten" />
							Distance:{" "}
							<span className="metric-value">{result.distance} km</span>
						</span>
						<span className="route-metric">
							<Icon name="schedule" />
							Duration:{" "}
							<span className="metric-value">{result.duration} h</span>
						</span>
					</output>
				)}
			</RouteMapLocationForm>
			<MapViewport
				centre={origin ?? destination}
				route={result?.positions}
				ref={mapRegion}
			>
				{result && (
					<>
						<Polyline
							positions={result.positions}
							className="route-casing"
							interactive={false}
						/>
						<Polyline
							positions={result.positions}
							className="route-line"
							interactive={false}
						/>
					</>
				)}
				<Pane name="route-pins" style={{ zIndex: 410 }}>
					{origin && <RoutePin position={origin} type="origin" />}
					{destination && (
						<RoutePin position={destination} type="destination" />
					)}
				</Pane>
			</MapViewport>
		</>
	);
}
