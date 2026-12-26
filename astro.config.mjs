// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	server: {
		host: '0.0.0.0',
		port: 3000,
	},
	vite: {
		server: {
			allowedHosts: true,
		},
	},
	integrations: [
		starlight({
			title: 'Izanagi',
			description: 'Official documentation for Izanagi, a Python web framework built around the MCRV architecture.',
			customCss: ['./src/styles/custom.css'],
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/setsuwww/Flawshy',
				},
			],
			sidebar: [
				{
					label: 'Getting Started',
					items: [
						{ label: 'Overview', slug: 'getting-started' },
						{ label: 'Installation', slug: 'getting-started/installation' },
						{ label: 'First Application', slug: 'getting-started/first-application' },
						{ label: 'Project Structure', slug: 'getting-started/project-structure' },
					],
				},
				{
					label: 'Fundamentals',
					items: [
						{ label: 'Overview', slug: 'fundamentals' },
						{ label: 'Models', slug: 'fundamentals/models' },
						{ label: 'Controllers', slug: 'fundamentals/controllers' },
						{ label: 'Routing', slug: 'fundamentals/routing' },
						{ label: 'Views', slug: 'fundamentals/views' },
						{ label: 'Middleware', slug: 'fundamentals/middleware' },
						{ label: 'Requests', slug: 'fundamentals/requests' },
						{ label: 'Responses', slug: 'fundamentals/responses' },
					],
				},
				{
					label: 'Database',
					items: [
						{ label: 'Overview', slug: 'database' },
						{ label: 'Connections', slug: 'database/connections' },
						{ label: 'Migrations', slug: 'database/migrations' },
						{ label: 'Seeders', slug: 'database/seeders' },
						{ label: 'Transactions', slug: 'database/transactions' },
					],
				},
				{
					label: 'Configuration',
					items: [
						{ label: 'Overview', slug: 'configuration' },
						{ label: 'Application', slug: 'configuration/application' },
						{ label: 'Database', slug: 'configuration/database' },
						{ label: 'Environment', slug: 'configuration/environment' },
						{ label: 'Frontend', slug: 'configuration/frontend' },
					],
				},
				{
					label: 'Frontend',
					items: [
						{ label: 'Overview', slug: 'frontend' },
						{ label: 'Vite', slug: 'frontend/vite' },
						{ label: 'Tailwind CSS', slug: 'frontend/tailwindcss' },
						{ label: 'Assets', slug: 'frontend/assets' },
					],
				},
				{
					label: 'Authentication',
					items: [
						{ label: 'Overview', slug: 'authentication' },
						{ label: 'Registration', slug: 'authentication/registration' },
						{ label: 'Login', slug: 'authentication/login' },
						{ label: 'Sessions', slug: 'authentication/sessions' },
						{ label: 'Middleware', slug: 'authentication/middleware' },
					],
				},
				{
					label: 'CLI',
					items: [
						{ label: 'Overview', slug: 'cli' },
						{ label: 'Commands', slug: 'cli/commands' },
						{ label: 'Migrations', slug: 'cli/migrations' },
						{ label: 'Seeders', slug: 'cli/seeders' },
						{ label: 'Generators', slug: 'cli/generators' },
					],
				},
			],
		}),
	],
});
