import Stack from "react-bootstrap/Stack";
import { useLocation } from "../hooks/useLocation";
import LocationForm from "./LocationForm";

export default function RouteMapLocationForm() {
	const { distance, journeyDuration } = useLocation();

	return (
		<Stack gap={3}>
			<LocationForm type="start">Start location</LocationForm>
			<LocationForm type="end">Destination</LocationForm>

			<Stack direction="horizontal" gap={3} className="route-summary flex-wrap">
				{distance && <p className="fw-bold mb-0">Distance: {distance} km</p>}
				{journeyDuration && (
					<p className="fw-bold mb-0">Duration: {journeyDuration} h</p>
				)}
			</Stack>
		</Stack>
	);
}
