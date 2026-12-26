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
			description: 'Official documentation for Izanagi, a lightweight Python web framework built around the MCRV architecture.',
			customCss: ['./src/styles/custom.css'],
			head: [
				{
					tag: 'link',
					attrs: {
						rel: 'preconnect',
						href: 'https://fonts.googleapis.com',
					},
				},
				{
					tag: 'link',
					attrs: {
						rel: 'preconnect',
						href: 'https://fonts.gstatic.com',
						crossorigin: true,
					},
				},
				{
					tag: 'link',
					attrs: {
						rel: 'stylesheet',
						href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
					},
				},
			],
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/setsuwww/Flawshy',
				},
			],
			sidebar: [
				{
					label: 'Documentation',
					items: [
						{ label: 'Introduction', slug: 'docs' },
					],
				},
				{
					label: 'Getting Started',
					items: [
						{ label: 'Overview', slug: 'docs/getting-started' },
						{ label: 'Installation', slug: 'docs/getting-started/installation' },
						{ label: 'First Application', slug: 'docs/getting-started/first-application' },
						{ label: 'Project Structure', slug: 'docs/getting-started/project-structure' },
					],
				},
				{
					label: 'Fundamentals',
					items: [
						{ label: 'Overview', slug: 'docs/fundamentals' },
						{ label: 'Models', slug: 'docs/fundamentals/models' },
						{ label: 'Controllers', slug: 'docs/fundamentals/controllers' },
						{ label: 'Routing', slug: 'docs/fundamentals/routing' },
						{ label: 'Views', slug: 'docs/fundamentals/views' },
						{ label: 'Middleware', slug: 'docs/fundamentals/middleware' },
						{ label: 'Requests', slug: 'docs/fundamentals/requests' },
						{ label: 'Responses', slug: 'docs/fundamentals/responses' },
					],
				},
				{
					label: 'Database',
					items: [
						{ label: 'Overview', slug: 'docs/database' },
						{ label: 'Connections', slug: 'docs/database/connections' },
						{ label: 'Migrations', slug: 'docs/database/migrations' },
						{ label: 'Seeders', slug: 'docs/database/seeders' },
						{ label: 'Transactions', slug: 'docs/database/transactions' },
					],
				},
				{
					label: 'Configuration',
					items: [
						{ label: 'Overview', slug: 'docs/configuration' },
						{ label: 'Application', slug: 'docs/configuration/application' },
						{ label: 'Database', slug: 'docs/configuration/database' },
						{ label: 'Environment', slug: 'docs/configuration/environment' },
						{ label: 'Frontend', slug: 'docs/configuration/frontend' },
					],
				},
				{
					label: 'Frontend',
					items: [
						{ label: 'Overview', slug: 'docs/frontend' },
						{ label: 'Vite', slug: 'docs/frontend/vite' },
						{ label: 'Tailwind CSS', slug: 'docs/frontend/tailwindcss' },
						{ label: 'Assets', slug: 'docs/frontend/assets' },
					],
				},
				{
					label: 'Authentication',
					items: [
						{ label: 'Overview', slug: 'docs/authentication' },
						{ label: 'Registration', slug: 'docs/authentication/registration' },
						{ label: 'Login', slug: 'docs/authentication/login' },
						{ label: 'Sessions', slug: 'docs/authentication/sessions' },
						{ label: 'Middleware', slug: 'docs/authentication/middleware' },
					],
				},
				{
					label: 'CLI',
					items: [
						{ label: 'Overview', slug: 'docs/cli' },
						{ label: 'Commands', slug: 'docs/cli/commands' },
						{ label: 'Migrations', slug: 'docs/cli/migrations' },
						{ label: 'Seeders', slug: 'docs/cli/seeders' },
						{ label: 'Generators', slug: 'docs/cli/generators' },
					],
				},
			],
		}),
	],
});
