const API_BASE_URL = "http://localhost:5273/cars";

const storeHttp = {

    async getAll() {

        const res = await fetch(API_BASE_URL);

        return res.json();
    },

    async getById(id) {

        const res = await fetch(`${API_BASE_URL}/${id}`);

        return res.json();
    },

    async add(car) {

        await fetch(API_BASE_URL,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(car)
        });
    },

    async update(id,car){

        await fetch(`${API_BASE_URL}/${id}`,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({...car,id})
        });
    },

    async delete(id){

        await fetch(`${API_BASE_URL}/${id}`,{
            method:"DELETE"
        });
    }
};