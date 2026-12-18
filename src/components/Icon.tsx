type IconName =
	| "add"
	| "check_circle"
	| "directions"
	| "flag"
	| "location_on"
	| "map"
	| "my_location"
	| "remove"
	| "route"
	| "schedule"
	| "search"
	| "straighten"
	| "swap_horiz";

export default function Icon({ name }: { name: IconName }) {
	return (
		<span className="icon" aria-hidden="true">
			{name}
		</span>
	);
}
