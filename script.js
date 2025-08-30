// get the data
let users = [
    {profilepic : "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D",
    displayPic:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D",
    pendingMessage: 7,
    location:"New york,USA",
    name: "Denize",
    age:23,
    interests:[{
        icon:`<i class="ri-music-2-line"></i>`,
        interest:"Music"
    },{
        icon:`<i class="ri-quill-pen-fill"></i>`,
        interest:"Writing"
    }],
    bio:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur ad debitis aperiam voluptat repellendus incidunt, a quibusdam aliquid eaque dignissimos.",
    isFriend:null
    },
    {profilepic : "https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D",
    displayPic:"https://plus.unsplash.com/premium_photo-1673734625879-2dd5410bc3e1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTd8fHBvcnRyYWl0fGVufDB8fDB8fHww",
    pendingMessage: 4,
    location:"Presten,UK",
    name: "Daniel",
    age:25,
    interests:[{
        icon:`<i class="ri-music-2-line"></i>`,
        interest:"Music"
    },{
        icon:`<i class="ri-quill-pen-fill"></i>`,
        interest:"Writing"
    }],
    bio:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur ad debitis aperiam voluptate animi ducimus illo quod accusamus corrupti tempore sint quaerat modi repellendus incidunt, a quibusdam aliquid eaque dignissimos.",
    isFriend:null
    },
     {profilepic : "https://plus.unsplash.com/premium_photo-1688350808212-4e6908a03925?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHBvcnRyYWl0fGVufDB8fDB8fHww",
    displayPic:"https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHBvcnRyYWl0fGVufDB8fDB8fHww",
    pendingMessage: 5,
    location:"Hellskitchen,USA",
    name: "Jessica",
    age:24,
    interests:[{
        icon:`<i class="ri-music-2-line"></i>`,
        interest:"Music"
    },{
        icon:`<i class="ri-quill-pen-fill"></i>`,
        interest:"Writing"
    }],
    bio:"Ducimus illo quod accidunt, a quibusdam aliquid eaque dignissimos.",
    isFriend:null
    },
     {profilepic : "https://images.unsplash.com/photo-1526510747491-58f928ec870f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    displayPic:"https://images.unsplash.com/photo-1557053910-d9eadeed1c58?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjJ8fHBvcnRyYWl0fGVufDB8fDB8fHww",
    pendingMessage: 3,
    location:"Franfurt,Germany",
    name: "Veronica",
    age:20,
    interests:[{
        icon:`<i class="ri-music-2-line"></i>`,
        interest:"Music"
    },{
        icon:`<i class="ri-quill-pen-fill"></i>`,
        interest:"Writing"
    }],
    bio:"Lorem ipsum dolor sit amet consectetur adipisicing elit. voluptate animi ducimus illo quod accusamus corrupti tempore sint quaert, a quibusdam aliquid eaque dignissimos.",
    isFriend:null
    }
];
function select(elem){
    return document.querySelector(elem);
}

let curr =0;
let isAnimating= false;

function setData(index){
    select(".prflimg img").src=users[index].profilepic;
    select(".badge h5").textContent=users[index].pendingMessage;
    select(".location h3").textContent=users[index].location;
    select(".name h1:nth-child(1)").textContent=users[index].name;
    select(".name h1:nth-child(2)").textContent=users[index].age;
    let clutter="";
    users[index].interests.forEach(function(interest){
        clutter += `<div class="tag flex items-center bg-white/30 px-3 py-1 rounded-full gap-3">
                        ${interest.icon}
                        <h3 class="capitalize tracking-lighter">${interest.interest}</h3>
                    </div>`
    })
    select(".tags").innerHTML=clutter;
    select(".bio").textContent=users[curr].bio;
}

(function setInitial(){
    select(".maincard img").src=users[curr].displayPic;
    select(".incomingcard img").src=users[curr+1]?.displayPic;
    setData(curr);
    curr =2;
})();

function imageChange(){
    if(!isAnimating){
        isAnimating = true;
    let tl = gsap.timeline({
        onComplete: function(){
            isAnimating = false;
            let main =select(".maincard");
            let incoming =select(".incomingcard");
            
            incoming.classList.remove("z-[2]");
            incoming.classList.add("z-[3]");
            incoming.classList.remove("incomingcard");

            main.classList.remove("z-[3]");
            main.classList.add("z-[2]");
            gsap.set(main,{
                scale:1,
                opacity:1
            })
            if (curr===users.length) curr = 0;
            select(".maincard img").src = users[curr].displayPic;
        
            curr++; 
            incoming.classList.add("maincard");
            main.classList.remove("maincard");
            main.classList.add("incomingcard");


        }
    })
    tl.to(".maincard",{
        scale:1.1,
        opacity:0,
        ease:Circ,
        duration:.9
    },"a") 
    tl.from(".incomingcard",{
        scale:.9,
        opacity:0,
        ease:Circ,
        duration:1.1
    },)}
}

 let deny= select(".deny");
   let accept=select(".accept");
   
   deny.addEventListener("click",()=>{
    imageChange();
    setData(curr-1);
    gsap.from(".details .element",{
                y:"100%",
                opacity:0,
                stagger:.1, 
                ease:Power4.easeInOut,
                duration:1.5
            })
   });
   accept.addEventListener("click",()=>{
    imageChange();
    setData(curr-1);
    gsap.from(".details .element",{
                y:"100%",
                opacity:0,
                stagger:.1, 
                ease:Power4.easeInOut,
                duration:1.5
            })
   });

(function containerCreater(){
    document.querySelectorAll(".element")
    .forEach(function(element){
        let div = document.createElement("div");
        div.classList.add(`${element.classList[1]}container`,`overflow-hidden`);
        div.appendChild(element);
        select(".details").appendChild(div);
    })
})();
