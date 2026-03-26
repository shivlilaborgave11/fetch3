
cl=console.log;

const blogForm=document.getElementById('blogForm');
const blogContainer=document.getElementById('blogContainer');
const titleControl=document.getElementById('title');
const contentControl=document.getElementById('content');
const blogIdcontrol=document.getElementById('blogId')
const addPost=document.getElementById('addPost');
const updatePost=document.getElementById('updatePost');
const loadControl=document.getElementById('load');

let BASE_URL="https://batch-20-blogs2-default-rtdb.firebaseio.com/"

let POST_URL=`${BASE_URL}/blogs2.json`

function toggleSpinner(flag){
    if(flag){
        loader.classList.remove('d-none')
    }else{
        loader.classList.add('d-none')
    }
}

function snackbar(title,icon){
    Swal.fire({
        title,
        icon,
        timer:3000
    })
}

let createCards=arr=>{
    let res3=arr.map(blog=>{
        return`
            <div id="blogContainer">
            <div class="card mb-3 shadow rounded" id="${blog.id}">
                <div class="card-header">
                    <h3>${blog.title}</h3>
                </div>
                    <div class="card-body">
                        <p class="m-0">${blog.content}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn-sm btn-outline-primary" onclick="onEdit(this)">Edit</button>
                        <button class="btn-sm btn-outline-danger" onclick="onRemove(this)">Remove</button>
                    </div> 
                   
        
            </div>`

    }).join('')
    blogContainer.innerHTML=res3;
}

function blogObjArr(obj){
    let blogsArr=[];
    for(const key in obj){
        obj[key].id=key;
        blogsArr.push(obj[key])

    }
    return blogsArr

}

function FetchBlogs(){
    // toggleSpinner(true)
    fetch(POST_URL)
    .then(res=>res.json())
    .then(data=>{
        cl(data)
        let blogArr=blogObjArr(data)
        createCards(blogArr)
    }).catch(err=>snackbar(err,'error'))
}

FetchBlogs()

const onFetchBlogs=(eve)=>{
    eve.preventDefault()

    let POST_OBJ={
        title:titleControl.value,
        content:contentControl.value,
        blogId:blogIdcontrol.value
    }
    cl(POST_OBJ)

    toggleSpinner(true)
    fetch(POST_URL,{
        method:"POST",
        body:JSON.stringify(POST_OBJ),
        headers:{
            Auth:"Token From Ls",
            "content-type":"application/json"

        }

    }).then(res=>{
        if(res.status>=200 && res.status<300){
            return res.json()
        }
    }).then(data=>{
        cl(data)
        let card=document.createElement('div')
        card.id=data.name;
        card.className="card mb-3 shadow rounded";
        card.innerHTML=`
         <div class="card-header">
                    <h3>${POST_OBJ.title}</h3>
                </div>
                    <div class="card-body">
                        <p class="m-0">${POST_OBJ.content}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn-sm btn-outline-primary" onclick="onEdit(this)">Edit</button>
                        <button class="btn-sm btn-outline-danger" onclick="onRemove(this)">Remove</button>
                    </div> 
                   

                    
        
        `

        blogContainer.append(card)
        snackbar("Post is created SuccessFully",'success')

    }).catch(err=>snackbar(err,'error'))
    .finally(()=>{
        toggleSpinner()
    })
}

const onEdit=ele=>{
     window.scrollTo({top:0,behavior:'smooth'})
    let EDIT_ID=ele.closest('.card').id;
    cl(EDIT_ID)

    localStorage.setItem('EDIT_ID',EDIT_ID)

    let EDIT_URL=`${BASE_URL}/blogs2/${EDIT_ID}.json`
    cl(EDIT_URL)

    //API call

    toggleSpinner(true)
    fetch(EDIT_URL,{
        method:"GET",
        body:null,
        headers:{
            Auth:"Token From Ls",
            "content-type":"application/json"
        }
    }).then(res=>res.json())
    .then(data=>{
        cl(data)
        //PATCH DATA ON UI

        titleControl.value=data.title;
        contentControl.value=data.content;
        blogIdcontrol.value=data.blogId;

        addPost.classList.add('d-none')
        updatePost.classList.remove('d-none')

    }).catch(err=>snackbar(err,'error'))
    .finally(()=>{
        toggleSpinner()
    })


}

function onPostUpdate(){
    let UPDATE_ID=localStorage.getItem('EDIT_ID');
    cl(UPDATE_ID)

    let UPDATE_URL=`${BASE_URL}/blogs2/${UPDATE_ID}.json`
    cl(UPDATE_URL)

    let UPDATE_OBJ={
        title:titleControl.value,
        content:contentControl.value,
        blogId:blogIdcontrol.value
    }
    cl(UPDATE_OBJ)

    //API CALL

    toggleSpinner(true)
    fetch(UPDATE_URL,{
        method:"PATCH",
        body:JSON.stringify(UPDATE_OBJ),
        headers:{
            Auth:'Token From LS',
            "content-type":"application/json"
        }
    }).then(res=>res.json())
    .then(data=>{
        cl(data)

        let cardElement=document.getElementById(UPDATE_ID)
        if(cardElement){
            cardElement.querySelector('.card-header h3').innerText=UPDATE_OBJ.title;
            cardElement.querySelector('.card-body p').innerText=UPDATE_OBJ.content;

            blogForm.reset()
            addPost.classList.remove('d-none');
            updatePost.classList.add('d-none')
        }
    }).catch(err=>snackbar(err,'error'))
    .finally(()=>{
        toggleSpinner()
    })
}

const onRemove=eve=>{
    Swal.fire({
  title: "Do you want to save the changes?",
  showCancelButton: true,
  confirmButtonText: "Remove",
}).then((result) => {
    if (result.isConfirmed){
    let REMOVE_ID=eve.closest('.card').id;
    cl(REMOVE_ID)

    let REMOVE_URL=`${BASE_URL}/blogs2/${REMOVE_ID}.json`
    cl(REMOVE_URL);

    //API CALL

    fetch(REMOVE_URL,{
        method:"DELETE",
        body:null,
        headers:{
            Auth:"Token From Ls",
            "content-type":"application/json"
        }
    }).then(res=>res.json())
    .then(data=>{
        cl(data)

        eve.closest('.card').remove()
    }).catch(err=>snackbar(err,'error'))
    .finally(()=>{
        toggleSpinner()
    })
}
})

}






blogForm.addEventListener("submit",onFetchBlogs)
updatePost.addEventListener("click",onPostUpdate)








