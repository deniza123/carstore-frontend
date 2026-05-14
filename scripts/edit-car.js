const form = document.getElementById("car-form");

const id =
Number(new URLSearchParams(window.location.search)
.get("id"));

async function loadCar(){

    const car = await storeHttp.getById(id);

    document.getElementById("id").value = car.id;

    document.getElementById("make").value = car.make;

    document.getElementById("model").value = car.model;

    document.getElementById("year").value = car.year;

    document.getElementById("price").value = car.price;

    document.getElementById("color").value = car.color;
}

form.addEventListener("submit", async e=>{

    e.preventDefault();

    await storeHttp.update(id,{

        make:document.getElementById("make").value,

        model:document.getElementById("model").value,

        year:Number(document.getElementById("year").value),

        price:Number(document.getElementById("price").value),

        color:document.getElementById("color").value
    });

    window.location.href = "index.html";
});

loadCar();