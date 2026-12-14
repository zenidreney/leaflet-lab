import {
	type ChangeEvent,
	type FocusEvent,
	type FormEvent,
	type KeyboardEvent,
	useEffect,
	useId,
	useRef,
	useState,
} from "react";
import { useLocation } from "../hooks/useLocation";
import {
	type GetCoordinatesResult,
	getCoordinates,
} from "../utils/getCoordinates";
import Icon from "./Icon";

type LocationFormProps = {
	type: "single" | "start" | "end";
	query: string;
	setQuery: (query: string) => void;
	onSelect?: () => void;
};

type SearchResults = {
	query: string;
	locations: GetCoordinatesResult[];
};

type SearchStatus = "idle" | "loading" | "error";

function normalizeLocationName(name: string) {
	return name.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

function LocationForm({ type, query, setQuery, onSelect }: LocationFormProps) {
	const inputId = useId();
	const listboxId = `${inputId}-results`;
	const inputRef = useRef<HTMLInputElement>(null);
	const activeOptionRef = useRef<HTMLButtonElement>(null);
	const searchId = useRef(0);
	const [filterQuery, setFilterQuery] = useState("");
	const [lastSearch, setLastSearch] = useState<SearchResults | null>(null);
	const [status, setStatus] = useState<SearchStatus>("idle");
	const [isOpen, setIsOpen] = useState(false);
	const [activeIndex, setActiveIndex] = useState(-1);
	const { startLocation, setStartLocation, endLocation, setEndLocation } =
		useLocation();

	const isDestination = type === "end";
	const selectedLocation = isDestination ? endLocation : startLocation;
	const setLocation = isDestination ? setEndLocation : setStartLocation;
	const label = {
		single: "Location",
		start: "Start location",
		end: "Destination",
	}[type];
	const searchQuery = query.trim();
	const isSubmittedQuery = lastSearch?.query === searchQuery;
	const canFilter = searchQuery.length >= 3 && searchQuery === filterQuery;
	const availableResults = lastSearch?.locations ?? [];
	const filterWords = normalizeLocationName(filterQuery).split(/[\s,]+/);
	const results = isSubmittedQuery
		? availableResults
		: canFilter
			? availableResults.filter((location) => {
					const name = normalizeLocationName(location.display_name);
					return filterWords.every((word) => name.includes(word));
				})
			: [];
	const isLoading = status === "loading";
	const showResults = isOpen && status === "idle" && results.length > 0;

	useEffect(() => {
		const timeout = window.setTimeout(() => setFilterQuery(searchQuery), 300);
		return () => window.clearTimeout(timeout);
	}, [searchQuery]);

	useEffect(() => {
		if (showResults && activeIndex >= 0) {
			activeOptionRef.current?.scrollIntoView({ block: "nearest" });
		}
	}, [activeIndex, showResults]);

	useEffect(() => {
		return () => {
			searchId.current += 1;
		};
	}, []);

	function closeResults() {
		setIsOpen(false);
		setActiveIndex(-1);
	}

	function applyLocation(location: GetCoordinatesResult) {
		setLocation({
			location: location.display_name,
			lat: location.lat,
			long: location.lon,
		});
	}

	function selectLocation(location: GetCoordinatesResult) {
		applyLocation(location);
		setQuery(location.display_name);
		closeResults();
		onSelect?.();
	}

	function handleChange(event: ChangeEvent<HTMLInputElement>) {
		searchId.current += 1;
		setQuery(event.target.value);
		setStatus("idle");
		setIsOpen(true);
		setActiveIndex(-1);
	}

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (!searchQuery || isLoading) return;

		const requestId = ++searchId.current;
		inputRef.current?.focus({ preventScroll: true });
		setIsOpen(true);
		setActiveIndex(-1);
		setStatus("loading");

		try {
			const locations = await getCoordinates(searchQuery);
			if (requestId !== searchId.current) return;

			setLastSearch({ query: searchQuery, locations });
			setStatus("idle");

			// Preview the first match while the other results remain available.
			const firstMatch = locations[0];
			if (firstMatch) applyLocation(firstMatch);
		} catch {
			if (requestId === searchId.current) setStatus("error");
		}
	}

	function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
		if (event.nativeEvent.isComposing) return;

		switch (event.key) {
			case "ArrowDown":
			case "ArrowUp": {
				if (status !== "idle" || results.length === 0) return;
				event.preventDefault();
				setIsOpen(true);

				const step = event.key === "ArrowDown" ? 1 : -1;
				setActiveIndex((index) => {
					if (index === -1) return step === 1 ? 0 : results.length - 1;
					return (index + step + results.length) % results.length;
				});
				break;
			}
			case "Enter": {
				const activeLocation = results[activeIndex];
				if (!showResults || !activeLocation) return;
				event.preventDefault();
				selectLocation(activeLocation);
				break;
			}
			case "Escape":
				if (!isOpen) return;
				event.preventDefault();
				closeResults();
				break;
		}
	}

	function handleBlur(event: FocusEvent<HTMLFormElement>) {
		if (!event.currentTarget.contains(event.relatedTarget)) closeResults();
	}

	const searchLocationOptions = results.map((location, index) => {
		const [firstPart, ...addressParts] = location.display_name.split(", ");
		const name = location.name || firstPart;
		const { city, town, village, county, state, country } =
			location.address ?? {};
		const region = state ?? county;
		const locality = city ?? town ?? village;
		const details = [...new Set([locality, region, country])]
			.filter((part) => part && part !== name)
			.join(", ");
		const description = details || addressParts.join(", ");
		const isActive = index === activeIndex;

		return (
			<button
				key={location.place_id}
				ref={isActive ? activeOptionRef : undefined}
				id={`${listboxId}-${location.place_id}`}
				type="button"
				role="option"
				tabIndex={-1}
				aria-selected={isActive}
				className="location-result"
				onMouseDown={(event) => event.preventDefault()}
				onClick={() => selectLocation(location)}
			>
				<span className="location-result-name">{name}</span>
				{description && (
					<span className="location-result-details">{description}</span>
				)}
			</button>
		);
	});

	const activeLocation = showResults ? results[activeIndex] : undefined;
	let message = "";
	if (isOpen) {
		if (isLoading) message = "Searching for locations…";
		else if (status === "error") message = "Search is unavailable. Try again.";
		else if (isSubmittedQuery && results.length === 0)
			message = "No locations found. Try a different place name.";
		else if (canFilter && availableResults.length > 0 && results.length === 0)
			message =
				"No matches in the current results. Press Search to look again.";
	}

	return (
		<form className="location-form" onSubmit={handleSubmit} onBlur={handleBlur}>
			<label className="location-label" htmlFor={inputId}>
				{type === "start" && <span className="origin-dot" aria-hidden="true" />}
				{isDestination && <Icon name="location_on" />}
				{label}
			</label>
			<div className="location-search">
				<div className="location-search-row">
					<div className="location-search-field">
						<Icon name="search" />
						<input
							id={inputId}
							ref={inputRef}
							className="location-search-input"
							type="search"
							placeholder="City, town, or address"
							autoComplete="off"
							value={query}
							role="combobox"
							aria-autocomplete="list"
							aria-expanded={showResults}
							aria-controls={showResults ? listboxId : undefined}
							aria-activedescendant={
								activeLocation
									? `${listboxId}-${activeLocation.place_id}`
									: undefined
							}
							onChange={handleChange}
							onKeyDown={handleKeyDown}
							required
						/>
					</div>
					<button
						type="submit"
						className="location-search-submit"
						disabled={isLoading}
					>
						Search
					</button>
				</div>

				{showResults && (
					<div className="location-search-dropdown">
						<div
							id={listboxId}
							role="listbox"
							aria-label="Location matches"
							className="location-search-results"
						>
							{searchLocationOptions}
						</div>
						<a
							className="location-search-attribution"
							href="https://www.openstreetmap.org/copyright"
						>
							© OpenStreetMap contributors
						</a>
					</div>
				)}
			</div>

			<output
				className={message ? "location-search-status" : "visually-hidden"}
				data-error={status === "error"}
			>
				{message || (showResults && `${results.length} locations available.`)}
			</output>

			{selectedLocation.location && (
				<p className="location-selected">
					<Icon name={isDestination ? "flag" : "check_circle"} />
					<span>
						{isDestination ? "Arriving to" : "You are at"}:{" "}
						{selectedLocation.location}
					</span>
				</p>
			)}
		</form>
	);
}

export default LocationForm;
