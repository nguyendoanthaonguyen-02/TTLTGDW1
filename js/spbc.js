

const spbc = sanpham.filter(item => item.tag === "bán chạy");


for(let i = 0; i< spbc.length; i++){
    document.getElementById("spbc").innerHTML +=

    `
    <div class="col-md-3">
        <div class="card text-center">
            <img class="card-img-top" src="./img/${sanpham[i].image}" alt="Card image">
            <div class="card-body">
                <h4 class="card-title">${sanpham[i].name}</h4>
                <h4 class="card-title text-danger">${sanpham[i].price}</h4>
                <button class="btn btn-primary" onclick='detail(${sanpham[i].id})' }>Chi tiết</button>    
                <button class="btn btn-outline-primary" onclick='addCart(this)' }>Mua ngay</button>                  
            </div>
        </div>
    </div>
    `
}   

function detail(id){
    window.location.href=`chitiet.html?id=${id}` // chuyển sang trang detail.html
}