import { useRef, useState } from "react";

import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Stack from "react-bootstrap/Stack";

import { useLocation } from "../hooks/useLocation";
import { getCoordinates } from "../utils/getCoordinates";

type LocationFormProps = {
	type: "start" | "end";
	children?: React.ReactNode;
};

type GetCoordinatesResult = {
	place_id: number;
	licence: string;
	osm_type: string;
	osm_id: number;
	lat: string;
	lon: string;
	display_name: string;
	class: string;
	type: string;
	place_rank: number;
	importance: number;
	name: string;
	addresstype: string;
	boundingbox: string[];
};

function LocationForm({ type, children }: LocationFormProps) {
	const [locationData, setLocationData] = useState<
		GetCoordinatesResult[] | null
	>(null);
	const [isStartSubmitted, setIsStartSubmitted] = useState<boolean>(false);
	const [isEndSubmitted, setIsEndSubmitted] = useState<boolean>(false);

	const isSubmitted = type === "start" ? isStartSubmitted : isEndSubmitted;

	const userInputTextRef = useRef<HTMLInputElement>(null);
	const {
		startLocation,
		setStartLocation,
		endLocation,
		setEndLocation,
		mapRef,
	} = useLocation();
	const { location: startPoint } = startLocation;
	const { location: endPoint } = endLocation;
	const setLocationByType =
		type === "start" ? setStartLocation : setEndLocation;
	const setIsSubmitted =
		type === "start" ? setIsStartSubmitted : setIsEndSubmitted;

	async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();

		const locationName = userInputTextRef.current?.value
			? userInputTextRef.current.value
			: "";
		const dataFromGetCoordinates = await getCoordinates(locationName);

		const firstResultLocation = dataFromGetCoordinates[0].display_name;
		const firstResultLatitude = dataFromGetCoordinates[0].lat;
		const firstResultLongitude = dataFromGetCoordinates[0].lon;

		setLocationByType({
			location: firstResultLocation,
			lat: firstResultLatitude,
			long: firstResultLongitude,
		});

		setLocationData(dataFromGetCoordinates);
		setIsSubmitted(true);
	}

	function handleLocationOptionButton(location: GetCoordinatesResult) {
		setLocationByType({
			location: location.display_name,
			lat: location.lat,
			long: location.lon,
		});

		if (type === "end") mapRef.current?.scrollIntoView();
		setIsSubmitted(false);
	}

	const searchLocationOptions = locationData?.map((loc) => {
		return (
			<Button
				key={loc.osm_id}
				variant="warning"
				className="location-result text-start"
				onClick={() => handleLocationOptionButton(loc)}
			>
				{loc.display_name}
			</Button>
		);
	});

	return (
		<Form onSubmit={handleSubmit}>
			<Stack
				direction="horizontal"
				gap={2}
				className="flex-column flex-sm-row align-items-stretch align-items-sm-end"
			>
				<Form.Group controlId={`form-${type}-location`} className="flex-grow-1">
					<Form.Label>{children}</Form.Label>
					<Form.Control
						ref={userInputTextRef}
						type="text"
						placeholder="Enter a city or a town..."
						required
					/>
				</Form.Group>

				<Button variant="success" type="submit" className="flex-shrink-0">
					Find location
				</Button>
			</Stack>

			{type === "start" && startPoint && (
				<p className="mt-1">You are at: {startPoint}</p>
			)}

			{type === "end" && endPoint && (
				<p className="mt-1">Arriving to: {endPoint}</p>
			)}

			<Stack gap={3}>{isSubmitted && searchLocationOptions}</Stack>
		</Form>
	);
}

export default LocationForm;
