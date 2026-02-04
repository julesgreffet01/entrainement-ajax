async function controller() {
	showLoading();
	try {
		await new Promise(resolve => setTimeout(resolve, 500))	//on simule une latence reseau
		const resp = await fetch('data.json');
		if (!resp.ok) {
			throw new Error('Erreur HTTP');
		}
		const data = await resp.json();
		renderPage(data);
	} catch (error) {
		console.error(error);
		alert('Erreur lors du chargement des données');
	} finally {
		hideLoading();
	}
}

function renderPage(data) {
	const layout = document.createElement('div');
	layout.classList.add('layout');
	document.body.appendChild(layout);

	const projectContent = document.createElement('div');
	projectContent.classList.add('project-content');
	layout.appendChild(projectContent);

	data.projects.forEach(project => {
		const projectCard = document.createElement('div');
		projectCard.classList.add('project-card');

		const projectTitle = document.createElement('h1');
		projectTitle.textContent = project.name;
		projectTitle.classList.add('project-title');

		projectCard.appendChild(projectTitle);
		projectContent.appendChild(projectCard);
	});
}

function showLoading() {
	const loading = document.createElement('div');
	loading.id = 'loading';
	loading.textContent = 'Chargement...';
	document.body.appendChild(loading);
}

function hideLoading() {
	const loading = document.getElementById('loading');
	if (loading) loading.remove();
}

controller()
