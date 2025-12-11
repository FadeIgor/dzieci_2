const addBtn = document.getElementById('AddBtn');
const ul = document.querySelector('ul');

addBtn.addEventListener('click', function () {
    const li = document.createElement('li');
    let tekst = document.getElementById('tekst').value;
    li.textContent = tekst + " ";

    const removeBtn = document.createElement('button');
    removeBtn.textContent = "X";
    removeBtn.classList.add("removeBtn");

    li.appendChild(removeBtn);
    ul.append(li);

    removeBtn.addEventListener('click', function () {
        li.remove();
    });
});
