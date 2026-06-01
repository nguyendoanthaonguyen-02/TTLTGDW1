
const sptt = sanpham.filter(item => item.tag === "tặng thưởng");


for(let i = 0; i< sptt.length; i++){
    document.getElementById("sptt").innerHTML +=

    `
    <div class="col-md-4    ">
        <div class="card text-center">
            <img class="card-img-top" src="./img/${sanpham[i].image}" alt="Card image">
            <div class="card-body">
                <h4 class="card-title">${sanpham[i].name}</h4>
                <h4 class="card-title text-danger">${sanpham[i].price}</h4>
                <button class="btn btn-primary" onclick='detail(${sanpham[i].id})' }>Chi tiết</button> 
                <button class="btn btn-outline-primary" onclick='addCart(this)' }>Add Cart</button>                            
                 </div>
        </div>
    </div>
    `
}   

function detail(id){
    window.location.href=`chitiet.html?id=${id}` // chuyển sang trang detail.html
}