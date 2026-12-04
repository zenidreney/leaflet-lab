import { useEffect } from "react";
import { Stack } from "react-bootstrap";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import { useLocation } from "../hooks/useLocation";
import LocationForm from "./LocationForm";

type CenterMapProps = {
	long: string | null;
	lat: string | null;
};

function CenterMap({ lat, long }: CenterMapProps) {
	const map = useMap();

	useEffect(() => {
		if (lat && long) {
			const center: [number, number] = [parseFloat(lat), parseFloat(long)];
			map.setView(center, map.getZoom());
		}
	}, [lat, long, map]);

	return null;
}

export default function SingleMap() {
	const { mapRef, startLocation } = useLocation();
	const { lat: startLat, long: startLong } = startLocation;

	return (
		<Stack gap={3}>
			<LocationForm type="start">
				Choose a city or town to center map
			</LocationForm>
			<Stack ref={mapRef}>
				<MapContainer
					center={[51.505, -0.09]}
					zoom={13}
					scrollWheelZoom={false}
					className="map-frame"
				>
					<TileLayer
						attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
						url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
					/>
					<CenterMap lat={startLat} long={startLong} />
				</MapContainer>
			</Stack>
		</Stack>
	);
}
