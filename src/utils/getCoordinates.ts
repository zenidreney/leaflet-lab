export type GetCoordinatesResult = {
	place_id: number;
	lat: string;
	lon: string;
	display_name: string;
	name?: string;
	address?: {
		city?: string;
		town?: string;
		village?: string;
		county?: string;
		state?: string;
		country?: string;
	};
};

const searches = new Map<string, Promise<GetCoordinatesResult[]>>();
let searchQueue = Promise.resolve();
let lastRequestAt = 0;

export function getCoordinates(query: string) {
	const cachedSearch = searches.get(query);
	if (cachedSearch) return cachedSearch;

	const search = searchQueue.then(async () => {
		const delay = lastRequestAt + 1000 - Date.now();
		if (delay > 0) await new Promise((resolve) => setTimeout(resolve, delay));

		lastRequestAt = Date.now();
		return findLocations(query);
	});

	searchQueue = search.then(
		() => {},
		() => {
			searches.delete(query);
		},
	);

	searches.set(query, search);
	return search;
}

async function findLocations(query: string): Promise<GetCoordinatesResult[]> {
	const params = new URLSearchParams({
		q: query,
		format: "jsonv2",
		addressdetails: "1",
		limit: "5",
	});
	const response = await fetch(
		`https://nominatim.openstreetmap.org/search?${params}`,
		{
			referrerPolicy: "strict-origin-when-cross-origin",
			signal: AbortSignal.timeout(12000),
		},
	);

	if (!response.ok) {
		throw new Error(`Location search failed with status ${response.status}`);
	}

	const locations: unknown = await response.json();
	if (!Array.isArray(locations)) {
		throw new Error("Location search returned an invalid response");
	}

	return locations;
}
