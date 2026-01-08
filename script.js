import supabase from "./config.js"

const title = document.getElementById("title")
const des = document.getElementById("des")
const btn = document.getElementById("btn")
const mainn = document.getElementById("mainn")

let editid = null

// ================= ADD / UPDATE =================
async function add(e) {
    e.preventDefault()

    try {

        // 🔹 UPDATE MODE
        if (editid !== null) {
            await supabase
                .from("todos")
                .update({
                    title: title.value,
                    des: des.value
                })
                .eq("id", editid)

            editid = null
            btn.innerText = "Add"
        }

        // 🔹 ADD MODE
        else {
            await supabase
                .from("todos")
                .insert({
                    title: title.value,
                    des: des.value
                })
        }

        title.value = ""
        des.value = ""

        fetchd()

    } catch (error) {
        console.log(error)
    }
}

// ================= FETCH =================
async function fetchd() {
    mainn.innerHTML = ""   // ❗ duplicate fix

    try {
        const { data } = await supabase
            .from("todos")
            .select("*")

        data.forEach(task => {
            mainn.innerHTML += `
            <div class="card m-2" style="width: 18rem;">
              <div class="card-body">
                <h5 class="card-title">${task.title}</h5>
                <p class="card-text">${task.des}</p>

                <button onclick="edtodo(${task.id}, '${task.title}', '${task.des}')">
                  Edit
                </button>

                <button onclick="dlt(${task.id})">
                  Delete
                </button>
              </div>
            </div>`
        })

    } catch (error) {
        console.log(error)
    }
}

// ================= EDIT =================
window.edtodo = (id, titleText, desText) => {
    editid = id
    title.value = titleText
    des.value = desText
    btn.innerText = "Update"
}

// ================= DELETE =================
window.dlt = async (id) => {
    try {
        await supabase
            .from("todos")
            .delete()
            .eq("id", id)

        fetchd()
    } catch (error) {
        console.log(error)
    }
}

btn.addEventListener("click", add)

// page load par todos load
fetchd()
