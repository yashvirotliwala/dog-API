let getDogList = async () => {
    let response = await fetch("https://dog.ceo/api/breeds/list/all");
    let data = await response.json();
    return data.message;
};

let showDogImg = async (breed, subBreed = "") => {

    let url = subBreed 
        ? `https://dog.ceo/api/breed/${breed}/${subBreed}/images`
        : `https://dog.ceo/api/breed/${breed}/images`;

    let response = await fetch(url);
    let data = await response.json();

    let imgSection = document.querySelector(".img-section");
    imgSection.innerHTML = "";

    data.message.slice(0, 20).forEach(imgUrl => {
        imgSection.innerHTML += `
            <div class="dog-card-outer col-xl-3 col-md-6 col-lg-4 col-12">
                <div class="card">
                    <img src="${imgUrl}" class="card-img-top">
                </div>
            </div>
        `;
    });
};    

let displayDogList = async () => {
    let data = await getDogList();
    let dogList = document.querySelector(".dog-list");

    let str = "";

    for (let breed in data) {
        if (data[breed].length > 0) {
            str += `
                <li class="d-block btn my-2 list-unstyled">
                    <span onclick="showDogImg('${breed}')">${breed}</span>
                    <ul>
            `;

            data[breed].forEach(subBreed => {
                str += `
                    <li class="my-1" onclick="showDogImg('${breed}', '${subBreed}')">
                        ${subBreed}
                    </li>`;
            });

            str += `</ul></li>`;
        } else {
            str += `
                <li class="d-block btn my-2 list-unstyled" onclick="showDogImg('${breed}')">
                    ${breed}
                </li>`;
        }
    }

    dogList.innerHTML = str;
};

displayDogList();