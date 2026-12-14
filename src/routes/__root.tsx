import type { ReactNode } from 'react';
import {
	createRootRoute,
	HeadContent,
	Outlet,
	Scripts,
} from '@tanstack/react-router';

const Document = ({ children }: { children: ReactNode }) => (
	<html>
		<head>
			<HeadContent />
		</head>
		<body>
			{children}
			<Scripts />
		</body>
	</html>
);

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: 'utf-8' },
			{ name: 'viewport', content: 'width=device-width' },
		],
	}),
	shellComponent: Document,
	component: Outlet,
	notFoundComponent: () => <p>404: This page could not be found.</p>,
});
