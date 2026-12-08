function filterProjects(category, button){
    document.getElementById('grid').className='row filter-'+category
    document.querySelector('#filters.active').classList.remove('active');
    button.classList.add('active');
}