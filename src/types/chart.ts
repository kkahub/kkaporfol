export interface DataProps {
	translations: {
		kor: {
			official: string;
			common: string;
		};
	};
	population: number;
	name: CountryFullName;
}

export interface CountryFullName {
	official: string;
	[key: string]: unknown;
}
