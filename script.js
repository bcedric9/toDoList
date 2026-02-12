// ligne à mettre dans chaque fichier JS au début. 
// Elle permet de vérifier que mes élements DOM soient bien chargés.

document.addEventListener('DOMContentLoaded', function () {
    // recupération d'un élément DOM(HTML) par son ID
    const addTask = document.getElementById("add-task");
    const libelleTask = document.getElementById("libelle-task");
    const tasks = document.getElementById("tasks");

    // met le curseur de l'utilisateur directement dans l'input à son arrivée sur la page
    libelleTask.focus();

    // Ecoute l'événement d'envoie sur ma variable addTask qui contient mon formulaire
    // e = récupére l'évenement qui se produit
    addTask.addEventListener("submit", function (e) {
        // Bloque le rafraîchissement de la page
        e.preventDefault();

        // libelleTask.value = input.value pour récupérer la valeur d'un input HTML
        console.log(libelleTask.value);

        // document.createElement(balise) qui crée l'élément HTML en JS
        // Ici je crée <li></li>
        let li = document.createElement('li');

        // je crée un div pour accueillir la checkbox et la corbeille
        let div = document.createElement('div');

        // creation du checkbox
        let checkbox = document.createElement('input');
        checkbox.type = "checkbox"

        // écouter un changement de valeur sur ma checkbox
        checkbox.addEventListener("change", function () {
            if (checkbox.checked == true) {
                // ici on ajoute la classe finished à mon li
                li.classList.add("finished");
            } else {

                // ici on supprime la classe finished à mon li
                li.classList.remove("finished");
            }

        })

        // <i class="fa-solid fa-trash fa-xl" style="color: #be1921;"></i>
        let deleteIcon = document.createElement("i");
        deleteIcon.classList.add("fa-solid")
        deleteIcon.classList.add("fa-trash")
        deleteIcon.style.color = "#be1921";

        // on écoute l'événement click sur mon element deleteIcon
        deleteIcon.addEventListener('click', function () {
            li.remove();
        })


        // Le innerText vient mettre du texte entre les chevrons <li> ICI </li>
        li.innerText = libelleTask.value;

        // ajouter la checkbox à ma div
        div.appendChild(checkbox);

        // ajoute l'icone Trash à ma div
        div.appendChild(deleteIcon);

        //  ajoute la div qui comprend la checkbox et la deleteIcon à mon li
        li.appendChild(div);

        // Mon li est créé mais n'est pas ajouté à mon HTML
        // Je vais ajouter ce li à mon ul grâce à la fonction appenChild()
        // appenChild = je lui ajoute l'enfant dans les parenthèses
        tasks.appendChild(li);

        // remet l'input à valeur vide
        libelleTask.value = "";

    })

})