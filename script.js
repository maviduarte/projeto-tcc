
function viewTab(id) {
    document.querySelectorAll('.tab')
        .forEach(tab => tab.classList.remove('active'));

    document.querySelectorAll('.content')
        .forEach(c => c.classList.remove('active'));

    document.getElementById(id)
        .classList.add('active');

    event.target.classList.add('active');
}

let Ação;
let Reação;

Ação.create(Reação);


