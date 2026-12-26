// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	integrations: [
		starlight({
			title: 'Izanagi',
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
						{ label: 'Introduction', slug: 'index' },
						{ label: 'Installation', slug: 'getting-started/installation' },
						{ label: 'Project Structure', slug: 'getting-started/project-structure' },
					],
				},
				{
					label: 'Fundamentals',
					items: [
						{ label: 'Routing', slug: 'fundamentals/routing' },
						{ label: 'Controllers', slug: 'fundamentals/controllers' },
						{ label: 'Models', slug: 'fundamentals/models' },
						{ label: 'Views', slug: 'fundamentals/views' },
						{ label: 'Middleware', slug: 'fundamentals/middleware' },
						{ label: 'Requests & Responses', slug: 'fundamentals/requests-responses' },
					],
				},
				{
					label: 'Database',
					items: [
						{ label: 'Introduction', slug: 'database/index' },
						{ label: 'Connections', slug: 'database/connections' },
						{ label: 'Migrations', slug: 'database/migrations' },
						{ label: 'Seeders', slug: 'database/seeders' },
						{ label: 'Transactions', slug: 'database/transactions' },
					],
				},
				{
					label: 'Configuration',
					items: [
						{ label: 'Introduction', slug: 'configuration/index' },
						{ label: 'Application', slug: 'configuration/application' },
						{ label: 'Database', slug: 'configuration/database' },
						{ label: 'Environment', slug: 'configuration/environment' },
						{ label: 'Frontend', slug: 'configuration/frontend' },
					],
				},
				{
					label: 'Frontend',
					items: [
						{ label: 'Introduction', slug: 'frontend/index' },
						{ label: 'Vite', slug: 'frontend/vite' },
						{ label: 'Tailwind CSS', slug: 'frontend/tailwindcss' },
						{ label: 'Assets', slug: 'frontend/assets' },
					],
				},
				{
					label: 'CLI',
					items: [
						{ label: 'Introduction', slug: 'cli/index' },
						{ label: 'Commands', slug: 'cli/commands' },
						{ label: 'Generators', slug: 'cli/generators' },
					],
				},
			],
		}),
	],
});
