
const cl = console.log;

const postContainer = document.getElementById("postContainer");
const formId = document.getElementById("formId");
const TitleControl = document.getElementById("Title");
const ContentControl = document.getElementById("Content");
const userIdControl = document.getElementById("UserId");
const submitBtn = document.getElementById("submitBtn");
const updateBtn = document.getElementById("updateBtn");
const loder = document.getElementById("loder");


function snackbar(title, icon) {
    Swal.fire({
        title,
        icon,
        timer: 2000
    })
}

function loader(flag) {
    if (flag) {
        loder.classList.remove("d-none")
    } else {
        loder.classList.add("d-none");
    }
}

function blogObjToArr(obj) {

    let arr = [];
    for (const key in obj) {
        obj[key].id = key
        arr.push(obj[key])
    }
    return arr
}



let BASE_URL = 'https://xhr-crud-929ee-default-rtdb.firebaseio.com';

let POST_URL = `${BASE_URL}/blogs.json`;


function fetchAllData(){

    fetch(POST_URL, {
        method:"GET",
        body:null,
        headers : {
            "auth" : "Token for Ls",
            "Content-type" : "appliacation/json"
        }


    })

    .then(res => res.json())
    .then(data => {
        cl(data)

        let blogArr = blogObjToArr(data)
        creatCard(blogArr)
    })
    .catch(err => {
        cl(err)
    })
    .finally(() =>{

    })
}

fetchAllData();

const creatCard = (arr) =>{
    let result = arr.map(blog =>{
        return ` 
              <div class="card mb-4" id="${blog.id}">
                <div class="card-header">
                    <h3 class="m-0">${blog.title}</h3>
                </div>
                <div class="card-body">
                    <p>
                    ${blog.content}
                        </p>
                </div>
                <div class="card-footer d-flex justify-content-between">
                    <button class="btn btn-sm btn-outline-primary" onclick="onEdit(this)">Edit</button>
                    <button class="btn btn-sm btn-outline-danger" onclick="onRemove(this)">Remove</button>
                </div>
            </div>
        `

    }).join("");

    postContainer.innerHTML = result;

}


function onsubmitEvent(eve){
    eve.preventDefault();

    loader(true)

    let blogObj = {
        title : TitleControl.value,
        content : ContentControl.value,
        userId : userIdControl.value
    }

    fetch(POST_URL, {
        method:"POST",
        body:JSON.stringify(blogObj),
        headers:{
             "auth" : "Token for Ls",
            "Content-type" : "appliacation/json"
        }
    })

    .then(res => res.json())
    .then(data =>{
        
        let card = document.createElement("div");
           card.id = data.name;
        card.className = "card mb-4";
        card.innerHTML = `
                        <div class="card-header">
                    <h3 class="m-0">${blogObj.title}</h3>
                </div>
                <div class="card-body">
                    <p>
                    ${blogObj.content}
                        </p>
                </div>
                <div class="card-footer d-flex justify-content-between">
                    <button class="btn btn-sm btn-outline-primary" onclick="onEdit(this)">Edit</button>
                    <button class="btn btn-sm btn-outline-danger" onclick="onRemove(this)">Remove</button>
                </div>
        `
        postContainer.append(card)
        snackbar("New Blog is Created Successfully!!!", "success");
        formId.reset();
    })
    .catch(err =>{
        snackbar(err , "error");
    })
    .finally(() =>{
        loader(false)
    })
}


function onRemove(ele){

    loader(true)

    Swal.fire({
        title: "Do you want to remove the Blog?",
        showCancelButton: true,
        confirmButtonText: "Remove",
        denyButtonText: `Remove`,
        confirmButtonColor: "#e03131"
    }).then((result) => {
        if (result.isConfirmed) {

           
    loader(true)
    let REMOVE_ID = ele.closest(".card").id;

    let REMOVE_URL = `${BASE_URL}/blogs/${REMOVE_ID}.json`;

    fetch(REMOVE_URL,{
        method:"DELETE",
        body : null,
        headers : {
            "auth" : "Token for Ls",
            "Content-type" : "appliacation/json"
        }
    })

    .then(res => res.json())
    .then(data => {
        ele.closest(".card").remove();
        snackbar(`The id with id ${REMOVE_ID} remove successfully`)
    })
    .catch(err =>{
        snackbar(err, "error")
    })
    .finally(()=>{
        loader(false)
    })

            

        }

        loader(false)

    });

}

function onEdit(ele){

    loader(true)
    let EDIT_ID = ele.closest(".card").id;
    cl(EDIT_ID)

   localStorage.setItem("EDIT_ID", EDIT_ID);

   let EDIT_URL = `${BASE_URL}/blogs/${EDIT_ID}.json`;


   fetch(EDIT_URL, {
    method:"GET",
    body:null,
    headers : {
        "auth" : "Token for Ls",
            "Content-type" : "appliacation/json"
    }
   })

   .then(res => res.json())
   .then(data => {
    cl(data)
        
     TitleControl.value = data.title;
     ContentControl.value = data.content;
     userIdControl.value = data.userId;

     submitBtn.classList.add("d-none");
     updateBtn.classList.remove("d-none");

   })
   .catch(err =>{
    snackbar(err, "error")
   })
   .finally(() =>{
    loader(false)
   })
}

function onupdateEvent(){

    loader(true)
    let UPDATE_ID = localStorage.getItem("EDIT_ID");

    let UPDATE_OBJ = {
        title : TitleControl.value,
        content : ContentControl.value,
        userId : userIdControl.value,
        id : UPDATE_ID
    }

    let UPDATE_URL = `${BASE_URL}/blogs/${UPDATE_ID}.json`;

    fetch(UPDATE_URL, {
        method : "PATCH",
        body : JSON.stringify(UPDATE_OBJ),
        headers : {
            "auth" : "Token for Ls",
            "Content-type" : "appliacation/json"
        }
    })

    .then(res => res.json())
    .then(data =>{
       
        let card = document.getElementById(UPDATE_ID);

        card.querySelector("h3").innerText = UPDATE_OBJ.title;
        card.querySelector("p").innerText = UPDATE_OBJ.content;


        submitBtn.classList.remove("d-none");
        updateBtn.classList.add("d-none");
        formId.reset();
        snackbar(" Blog is Updated Successfully!!!", "success");

    })
    .catch(err =>{
        snackbar(err, "error")
    })
    .finally(() =>{
        loader(false)
    })
}



formId.addEventListener("submit", onsubmitEvent);
updateBtn.addEventListener("click", onupdateEvent);



























// function fetchAllData() {
//     loader(true)
//     fetch(POST_URL, {
//         method: "GET",
//         body: null,
//         headers: {
//             "auth": "Token for Ls",
//             "content-type": "application/json"
//         }
//     })
//         .then(res => res.json())
//         .then(data => {
//             let blogArr = blogObjToArr(data)
//             creatCard(blogArr);

//         })
//         .catch(err => cl(err))
//         .finally(() => {
//             loader()
//         })

// }

// fetchAllData();

// function onsubmitEvent(eve) {
//     eve.preventDefault();

//     let blogObj = {
//         title: TitleControl.value,
//         content: ContentControl.value,
//         userId: userIdControl.value
//     }

//     loader(true)

//     fetch(POST_URL, {
//         method: "POST",
//         body: JSON.stringify(blogObj),
//         headers: {
//             "auth": "Token for Ls",
//             "content-type": "application/json"
//         }
//     })
//         .then(res => {
//             if (res.status >= 200 && res.status < 300) {
//                 return res.json();
//             }
//         })
//         .then(data => {
//             cl(data)
//             formId.reset();
//             snackbar("New Blog is Created Successfully!!!", "success");

//             let card = document.createElement("div");
//             card.className = "card mb-3 bg-white rounded";
//             card.id = data.id;
//             card.innerHTML = `
//                          <div class="card"></div>
//                         <div class="card-header">
//                             <h3 class="m-0">${blogObj.title}</h3>
//                         </div>
//                         <div class="card-body">
//                             <p class="m-0">${blogObj.content}</p>
//                         </div>
//                         <div class="card-footer d-flex justify-content-between">
//                             <button class="btn btn-sm btn-outline-primary" onclick = "onEdit(this)">Edit</button>
//                             <button class="btn btn-sm btn-outline-danger" onclick = "onRemove(this)">Remove</button>
//                         </div>
//         `;
//             postContainer.append(card);
//             card.scrollIntoView({ behavior: "smooth", block: "center" });
//             card.classList.add("cardScrolle");
//             setTimeout(() => card.classList.remove("cardScrolle"), 1400);
//             snackbar("New post is Created Successfully!!!","success");
//         })
//         .catch(err => {
//             snackbar(err, "error")
//         })
//         .finally(() => {
//             loader()
//         })

// }


// function onRemove(ele) {

//     loader(true)

//     Swal.fire({
//         title: "Do you want to remove the Blog?",
//         showCancelButton: true,
//         confirmButtonText: "Remove",
//         denyButtonText: `Remove`,
//         confirmButtonColor: "#e03131"
//     }).then((result) => {
//         if (result.isConfirmed) {

//             let REMOVE_ID = ele.closest(".card").id;

//             let REMOVE_URL = `${BASE_URL}/blogs/${REMOVE_ID}.json`;

//             fetch(REMOVE_URL, {
//                 method: "DELETE",
//                 body: null,
//                 headers: {
//                     "auth": "Token for Ls",
//                     "content-type": "application/json"
//                 }
//             })
//                 .then(res => {
//                     return res.json()
//                 })
//                 .then(data => {
//                     ele.closest(".card").remove();
//                     snackbar(`The id with id ${REMOVE_ID} remove successfully`)
//                 })
//                 .catch(err => {
//                     snackbar(err, "error")
//                 })
//                 .finally(() => {
//                     loader(false)
//                 })

//         }

//         loader(false)

//     });


// }

// function onEdit(ele) {

//     loader(true)
//     let EDIT_ID = ele.closest(".card").id;

//     localStorage.setItem("EDIT_ID", EDIT_ID)

//     let EDIT_URL = `${BASE_URL}/blogs/${EDIT_ID}.json`;

//     fetch(EDIT_URL, {
//         method: "GET",
//         body: null,
//         headers: {
//             "auth": "Token for Ls",
//             "content-type": "application/json"
//         }
//     })
//         .then(res => {
//             return res.json()
//         })
//         .then(data => {
//             cl(data)

//             TitleControl.value = data.title;
//             ContentControl.value = data.content;
//             userIdControl.value = data.userId;

//             submitBtn.classList.add("d-none");
//             updateBtn.classList.remove("d-none");

//              const selectCard = ele.closest(".card");
//              const removeBtn = selectCard.querySelector(".btn-outline-danger");
//              if(removeBtn) removeBtn.classList.add("d-none");

//              TitleControl.focus();
//             formId.scrollIntoView({ behavior: "smooth", block: "center" });
//         })
//         .catch(err => {
//             snackbar(err, "error")
//         })
//         .finally(() => {
//             loader()
//         })

// }

// function onupdateEvent() {

//     loader(true)

//     let UPDATE_ID = localStorage.getItem("EDIT_ID");

//     let UPDATE_URL = `${BASE_URL}/blogs/${UPDATE_ID}.json`;

//     let updateObj = {
//         title: TitleControl.value,
//         content: ContentControl.value,
//         userId: userIdControl.value,
//         id: UPDATE_ID
//     }

//     fetch(UPDATE_URL, {
//         method: "PATCH",
//         body: JSON.stringify(updateObj),
//         headers: {
//             "auth": "Token for Ls",
//             "content-type": "application/json"
//         }
//     })
//         .then(res => {
//             return res.json()
//         })
//         .then(data => {
//             let card = document.getElementById(UPDATE_ID);

//             card.querySelector("h3").innerText = updateObj.title;
//             card.querySelector("p").innerText = updateObj.content;

//             submitBtn.classList.remove("d-none");
//             updateBtn.classList.add("d-none");


//             card.scrollIntoView({ behavior: "smooth", block: "center" });
//             card.classList.add("cardScrolle");
//             setTimeout(() => card.classList.remove("cardScrolle"), 1600);

//             formId.reset();

//             snackbar(" Blog Updated Successfully!!!", "success");
//         })
//         .catch(err => {
//             snackbar(err, "error")
//         })
//         .finally(() => {
//             loader()
//         })

// }


// updateBtn.addEventListener("click", onupdateEvent);
// formId.addEventListener("submit", onsubmitEvent);

