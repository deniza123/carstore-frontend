const form = document.getElementById("car-form");

form.addEventListener("submit", async e=>{

    e.preventDefault();

    await storeHttp.add({

        make:document.getElementById("make").value,

        model:document.getElementById("model").value,

        year:Number(document.getElementById("year").value),

        price:Number(document.getElementById("price").value),

        color:document.getElementById("color").value
    });

    window.location.href = "index.html";
});