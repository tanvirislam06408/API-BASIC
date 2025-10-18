function removeActive() {
    const activeBtn = document.getElementsByClassName("active")
    for (let btn of activeBtn) {
        btn.classList.remove("active")
    }
}
// loading
const showLoader = ()=>{
    document.getElementById("loader").classList.remove('hidden')
    document.getElementById("video-container").classList.add('hidden')
};
// hide loader
const hideLoader = ()=>{
    document.getElementById("loader").classList.add('hidden')
    document.getElementById("video-container").classList.remove('hidden')
};
// fetch the data
const loadDetails = (details) => {
    console.log(details);
    const url = `https://openapi.programming-hero.com/api/phero-tube/video/${details}`
    fetch(url)
        .then(res => res.json())
        .then(data => {
        displayVideoDetails(data.video);

        }
        )

}
const displayVideoDetails = (video) =>{
    const author = video.authors[0];
    document.getElementById("videoD").showModal();
    const detailsContainer = document.getElementById("detailsContainer");
    detailsContainer.innerHTML=`
    <div class="card bg-base-100 image-full shadow-sm">
  <figure>
    <img
      src="${video.thumbnail}"
      alt="Shoes" />
  </figure>
  <div class="card-body">
    <h2 class="card-title">${video.title}</h2>
    <h3>Author Name: ${ author.profile_name}</h3>
    <p>${video.description}</p>
    <div class="card-actions justify-end">
    </div>
  </div>
</div>
    `

};
function loadCatagoris() {
    fetch('https://openapi.programming-hero.com/api/phero-tube/categories')
        // convet the data in json()
        .then(res => res.json())
        .then((data) => {
            // sent data to display category
            display(data.categories)

        })
}
function display(categories) {
    //    get the container
    const cointainer = document.getElementById('catagory-1');
    // Loop operation on Array of object
    for (let cat of categories) {
        // console.log(cat);
        // create element
        const createDIV = document.createElement("div");
        createDIV.innerHTML = `
     <button id="btn-${cat.category_id}" onclick="leadCatagory(${cat.category_id})" class="btn btn-sm hover:bg-red-500 hover:text-white">${cat.category}</button>
    `;
        // append the cteated element
        cointainer.appendChild(createDIV);
    }


}
// load videos api
// {
//     "category_id": "1001",
//     "video_id": "aaaa",
//     "thumbnail": "https://i.ibb.co/L1b6xSq/shape.jpg",
//     "title": "Shape of You",
//     "authors": [
//         {
//             "profile_picture": "https://i.ibb.co/D9wWRM6/olivia.jpg",
//             "profile_name": "Olivia Mitchell",
//             "verified": ""
//         }
//     ],
//     "others": {
//         "views": "100K",
//         "posted_date": "16278"
//     },
//     "description": "Dive into the rhythm of 'Shape of You,' a captivating track that blends pop sensibilities with vibrant beats. Created by Olivia Mitchell, this song has already gained 100K views since its release. With its infectious melody and heartfelt lyrics, 'Shape of You' is perfect for fans looking for an uplifting musical experience. Let the music take over as Olivia's vocal prowess and unique style create a memorable listening journey."
// }

// 
function loadVideos(src="") {
    showLoader()
    fetch(`https://openapi.programming-hero.com/api/phero-tube/videos${src}`)
        .then(res => res.json())
        .then(data => {
            removeActive()
            document.getElementById('btn-all').classList.add('active');
            display2(data.videos)


        })
}
// url
const leadCatagory = (id) => {
    showLoader();
    const url = `https://openapi.programming-hero.com/api/phero-tube/category/${id}`;
    console.log(url);
    fetch(url)
        .then(res => res.json())
        .then(data => {
            removeActive()

            const clickedButton = document.getElementById(`btn-${id}`)
            clickedButton.classList.add('active');

            display2(data.category);

        })
}
const display2 = (videos) => {
    // console.log(videos);
    const videoContainer = document.getElementById('video-container')
    videoContainer.innerHTML = "";
    if (videos.length == 0) {
        videoContainer.innerHTML = `
            <div class="items-center flex col-span-full flex-col p-20">
        <img src="asset/Icon.png" alt="">
        <h2 class="text-2xl font-bold">Oops!! Sorry, There is no content here</h2>
       </div>
            `;
            hideLoader();
        return;
        
    }
    videos.forEach(video => {
        // element create
        const newCard = document.createElement("div");
        newCard.innerHTML = `
      <div class="card bg-base-100 shadow-sm w-96">
        <figure class="relative">
            <img class="w-full h-[160px] object-cover" src="${video.thumbnail}" alt="Shoes" />
            <span class="absolute bottom-2 right-2 bg-black rounded-sm text-white p-2 text-sm">
                3hrs 56 min ago
            </span>
        </figure>

        <div class="flex gap-3 px-0 py-5">
            <div class="profile">
                <div class="avatar-group -space-x-6">
                    <div class="avatar">
                        <div class="w-6">
                            <img src="${video.authors[0].profile_picture}" />
                        </div>
                    </div>
                </div>
            </div>

            <div class="into">
                <h2 class="text-sm font-semibold">${video.title}</h2>
                <p class="text-sm text-gray-400 flex gap-1">
                    ${video.authors[0].profile_name}
                   ${video.authors[0].verified ==true ? ` <img src="https://img.icons8.com/?size=48&id=98A4yZTt9abw&format=png" class="w-5 h-5" alt="" />`: ``}
                </p>
                <p class="text-sm text-gray-400">${video.others.views}</p>
            </div>
        </div>
        <button onclick="loadDetails('${video.video_id}')" class="btn btn-block">Show Details</button>
    </div>
    `;
        videoContainer.appendChild(newCard)
        

    });
    hideLoader();

}
document.getElementById('input-s').addEventListener("keyup",(e)=>{
    const input = e.target.value;
    loadVideos(input);
    
    
})
loadCatagoris()
