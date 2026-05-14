const tbody = document.getElementById("cars-body");

function formatPrice(price){

    return "$" + Number(price).toLocaleString();
}

async function render(){

    const cars = await storeHttp.getAll();

    tbody.innerHTML = "";

    document.getElementById("stat-total").textContent = cars.length;

    if(cars.length > 0){

        const avg =
            cars.reduce((s,c)=>s+c.price,0)/cars.length;

        document.getElementById("stat-avg")
            .textContent = "$" + Math.round(avg);

        document.getElementById("stat-newest")
            .textContent =
            Math.max(...cars.map(c=>c.year));
    }

    for(const c of cars){

        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${c.make} ${c.model}</td>
            <td>${c.year}</td>
            <td>${c.color}</td>
            <td>${formatPrice(c.price)}</td>
            <td>

                <div class="actions-cell">

                    <a class="btn btn-edit"
                       href="edit-car.html?id=${c.id}">
                       Edit
                    </a>

                    <button class="btn btn-danger"
                            data-id="${c.id}">
                            Delete
                    </button>

                </div>

            </td>
        `;

        tbody.appendChild(tr);
    }
}

tbody.addEventListener("click", async e=>{

    const btn = e.target.closest("button");

    if(!btn) return;

    const id = Number(btn.dataset.id);

    await storeHttp.delete(id);

    render();
});

render();