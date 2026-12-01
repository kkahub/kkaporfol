import { useLayoutEffect, useRef } from "react";

import debounce from "lodash/debounce";

export default function useResize(callback: (w: number) => void) {
	const callbackRef = useRef(callback);

	useLayoutEffect(() => {
		callbackRef.current = callback;
	}, [callback]);

	useLayoutEffect(() => {
		const handleResize = debounce(() => {
			const innerW = window.innerWidth;
			callbackRef.current(innerW);
		}, 300);
		window.addEventListener("resize", handleResize);
		return () => {
			window.removeEventListener("resize", handleResize);
			handleResize.cancel();
		};
	}, []);
}
