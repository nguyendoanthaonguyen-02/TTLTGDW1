
const spnb = sanpham.filter(item => item.tag === "nổi bật");


for (let i = 0; i < spnb.length; i++) {
    document.getElementById("spnb").innerHTML +=

        `
    <div class="col-md-4    ">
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

function detail(id) {
    window.location.href = `chitiet.html?id=${id}` // chuyển sang trang detail.html
}