const add = document.querySelector(".add")
const del = document.querySelector(".del")
const list = document.querySelector("ul")

add.addEventListener("click", () => {
    const li=document.createElement("li")
    li.textContent="biror narsa(●'◡'●)"
    list.append(li)
})
del.addEventListener("click", () => {
    del.remove
})
