const github = 'https://github.com/Sammieblz';
const vision = `${github}/VisionPlayground`;

export const profile = {
	name: 'Samuel Ndubuisi',
	role: 'Software engineer',
	location: 'Greater Cleveland, Ohio',
	email: 'samuelndubuisi32@gmail.com',
	github,
	linkedin: 'https://www.linkedin.com/in/samuel-ndubuisi-a4792a220/',
	resume: '/docs/Samuel_Ndubuisi_Resume_Career_Fair.pdf'
};

export const featured = [
	{
		id: 'khonsu',
		title: 'Khonsu',
		searchTitle: 'Khonsu SPHEREx Explorer',
		category: 'Scientific visualization',
		description: 'Explore how the infrared sky changes across dated NASA SPHEREx observations.',
		detail: 'Built with a five-person NASA Space Apps team. The observation console pairs chronological frame comparison with a Python backend that prepares and aligns FITS imagery.',
		image: '/media/khonsu.webp',
		alt: 'Khonsu landing page showing its observation timeline beside a lunar illustration',
		stack: ['Next.js', 'FastAPI', 'Cloudflare'],
		source: `${github}/khonsu`,
		live: 'https://khonsulive.earth/'
	},
	{
		id: 'tholi',
		title: 'Tholi',
		searchTitle: 'Tholi Browser Navigation Assistant',
		category: 'Local-first browser extension',
		description: 'Get step-by-step guidance on a website while staying in control of every click.',
		detail: 'Tholi finds page controls from the DOM and accessibility semantics. Local retrieval combines BM25, MiniLM ONNX embeddings, OCR, and route memory to guide users toward a destination.',
		image: '/media/tholi.webp',
		alt: 'Tholi highlights the Wikipedia text size control and displays the next instruction',
		stack: ['TypeScript', 'ONNX', 'Tesseract OCR'],
		source: `${github}/tholi`,
		live: 'https://tholi.io/'
	},
	{
		id: 'interviewai',
		title: 'InterviewAI',
		searchTitle: 'InterviewAI Voice Interview Coach',
		category: 'Real-time voice AI',
		description: 'Practice behavioral interviews aloud and get feedback you can use in your next round.',
		detail: 'I built the interface and helped connect real-time ElevenLabs speech to the interview workflow. The project won the Data Science Track and MLH Best Use of ElevenLabs at Kent Hack Enough 2026.',
		image: '/media/interviewai.webp',
		alt: 'Logo from the AITT repository linked to InterviewAI',
		stack: ['Next.js', 'Python', 'PyTorch', 'ElevenLabs'],
		source: `${github}/AITT`,
		live: 'https://devpost.com/software/interviewai-r1pbow',
		liveLabel: 'View Devpost'
	},
	{
		id: 'brack',
		title: 'Brack',
		searchTitle: 'Brack Reading Tracker',
		category: 'Cross-platform mobile',
		description: 'Brack is a reading tracker for discovering books, adding them by barcode, and logging reading progress.',
		detail: 'Built a reading and discovery app on React and Capacitor, with Google Books for discovery and Supabase and PostgreSQL for reader data.',
		image: '/media/brack.webp',
		alt: 'Brack dashboard with reading progress for Othello, recent books, reading streak, and daily goals',
		imageSize: [612, 815],
		stack: ['React', 'Capacitor', 'Supabase', 'PostgreSQL'],
		source: `${github}/brack-app`
	}
];

export const experiments = [
	{
		id: 'codriversim',
		title: 'CoDriverSim',
		searchTitle: 'CoDriverSim Driving Simulator',
		category: 'Driving simulation',
		description: 'A Unity driving simulator with a camera-based co-driver that observes the road, records events, and provides in-game warnings.',
		detail: 'The Windows development build combines an independent forward camera with NanoDet ONNX detection and tracking. The co-driver observes and records in a simulated environment. Human driving is the default.',
		stack: ['Unity', 'C#', 'Python', 'ONNX'],
		image: '/media/codriversim.webp',
		alt: 'CoDriverSim in manual driving mode with its camera co-driver overlay',
		source: `${vision}/tree/main/CoDriverSim`,
		serial: '01'
	},
	{
		id: 'eyepause',
		title: 'EyePause',
		searchTitle: 'EyePause Computer Vision Media Control',
		category: 'Computer vision',
		description: 'A Windows app that pauses a selected media session when your eyes stay closed and resumes it when they reopen. The walkthrough shows its camera-free demo.',
		detail: 'EyePause uses facial landmarks to estimate eye aspect ratio on both sides. It filters the measurements over time and changes playback only after sustained closure or stable reopening.',
		stack: ['Python', 'MediaPipe', 'Windows'],
		image: '/media/eyepause.webp',
		alt: 'EyePause desktop app in camera-free demo mode with media auto-paused',
		source: `${vision}/tree/main/Eyedetection`,
		live: `${vision}/blob/main/Eyedetection/docs/media/walkthrough.gif`,
		liveLabel: 'Watch walkthrough',
		serial: '02'
	},
	{
		id: 'redactlab',
		title: 'RedactLab',
		searchTitle: 'RedactLab Image Redaction Tool',
		category: 'Image processing',
		description: 'A Python tool that takes reviewed regions, redacts them on image copies, and exports masks you can inspect.',
		detail: 'The demo uses synthetic images and supplied regions. RedactLab clips the boxes to image bounds, combines them into a binary mask, and writes a redacted copy while preserving the original.',
		stack: ['Python', 'Pillow', 'Image masks'],
		image: '/media/redactlab.webp',
		alt: 'RedactLab synthetic demonstration comparing an input image, a binary mask, and a redacted copy',
		source: `${vision}/tree/main/RedactLab`,
		serial: '03'
	},
	{
		id: 'orange-tv',
		title: 'Orange TV',
		searchTitle: 'Orange TV Linux Media Launcher',
		category: 'Desktop and Linux',
		description: 'A TV-first Linux launcher for local media, browser shortcuts, and retro games, backed by a local .NET service.',
		detail: 'An Electron interface coordinates external apps through a local ASP.NET Core service. The launcher is designed for viewing from across the room and returns to its home screen when an app exits.',
		stack: ['Electron', 'React', 'ASP.NET Core', 'SQLite'],
		image: '/media/orange-tv.webp',
		alt: 'Orange TV launcher project artwork',
		source: `${github}/orange-tv`,
		serial: '04'
	}
];

export const projects = [...featured, ...experiments];

export const smallerProjects = [
	{ title: 'Byteflow Client Portal', description: 'Client and project management with a dashboard and Kanban board.', source: 'byteflow-client-management-portal', live: 'https://byteflow-client-management-portal.vercel.app/', image: '/media/byteflow.webp', alt: 'Byteflow Client Portal dashboard' },
	{ title: 'V3l0city', description: 'GPS speed and heading in an Expo and React Native speedometer.', source: 'V3l0city', live: 'https://v3l0city.vercel.app/', image: '/media/v3l0city.webp', alt: 'V3l0city digital speedometer interface' },
	{ title: 'Ignitor', description: 'An experiment in personalized motivation using generated quotes and speech.', source: 'the-ignitor-app', image: '/media/ignitor.webp', alt: 'Ignitor project artwork' },
	{ title: 'Clutch DNA', description: 'A subscription learning platform with interactive lessons and organization billing.', live: 'https://clutchdna.com/', image: '/media/clutch-dna.webp', alt: 'Clutch DNA logo' },
	{ title: 'Oghosa Homecare', description: 'A public website for a home care and transportation business.', source: 'homecare-website', live: 'https://oghosahomecare.com/' },
	{ title: '2048', description: 'An Expo implementation of the number-merging puzzle.', source: '2048' },
	{ title: 'WeatherApp', description: 'A SwiftUI weather app backed by OpenWeatherMap.', source: 'WeatherApp' },
	{ title: 'Byteflow Discord Bot', description: 'Messaging and task automation for a Discord server.', source: 'byteflow-discord-bot' },
	{ title: 'Tic-Tac-Toe', description: 'A small browser-based game built with HTML and CSS.', source: 'Tic-Tac-Toe' },
	{ title: 'My Speedometer', description: 'The original JavaScript speedometer prototype behind V3l0city.', source: 'my-speedometer' },
	{ title: 'IT 2320 Projects', description: 'Interactive web programming coursework and experiments.', source: 'IT-2320-interactive-internet-programing-projects' },
	{ title: 'Portfolio v1', description: 'An OS-inspired SvelteKit portfolio with a window manager and simulated terminal.', source: 'my-portfolio-site' }
].map((project) => ({
	...project,
	source: project.source ? `${github}/${project.source}` : undefined
}));

export const experience = [
	{
		role: 'Software Engineer',
		company: 'Applied Vision / Antares Vision Group',
		dates: 'Jan 2025 to Aug 2026',
		items: [
			'Improved OpenCV inspection algorithms and trained PyTorch defect classifiers, reducing manual inspection time by 25%. Multithreaded inspection increased real-time throughput by 30%.',
			'Maintained a globally deployed MFC/C++ application and helped modernize the system with Vue, Quasar, .NET, REST and gRPC.',
			'Improved CI/CD and added unit and integration coverage across the inspection and web stacks.'
		],
		stack: ['C++', 'C#', 'OpenCV', 'PyTorch', 'gRPC', 'Azure DevOps']
	},
	{
		role: 'Freelance Software Developer',
		company: 'Fiverr / Upwork / Byteflow',
		dates: 'Jan 2022 to Nov 2025',
		items: [
			'Built Next.js booking and admin tools for Buckeye Bin Cleaning, a Java/Kotlin mobile app, and the Oghosa Homecare site.',
			'Implemented Stripe billing for a learning platform serving 2,500 users at launch and migrated a legacy .NET application to React and Contentful.'
		],
		stack: ['Next.js', 'Kotlin', 'Stripe', 'Contentful', 'GraphQL', 'AWS']
	},
	{
		role: 'Application Engineer Intern',
		company: 'Snap-on Business Solutions',
		dates: 'Dec 2022 to Aug 2024',
		items: [
			'Automated Linux infrastructure with Python and Ansible and built AWS deployment workflows using Terraform and Jenkins.',
			'Contributed to a migration from Java to TypeScript, React and Node.js.'
		],
		stack: ['Python', 'Ansible', 'AWS', 'Terraform', 'Jenkins', 'TypeScript']
	}
];
