function daftar(){

    let nama = document.getElementById("nama").value;
    let mc = document.getElementById("mc").value;

    let data = {
        nama: nama,
        mc: mc
    };

    let semuaData =
        JSON.parse(localStorage.getItem("member")) || [];

    semuaData.push(data);

    localStorage.setItem(
        "member",
        JSON.stringify(semuaData)
    );

    alert("Pendaftaran berhasil!");

    window.location.href = "index.html";
}

function tampilkanData(){

    let list =
        document.getElementById("list");

    let semuaData =
        JSON.parse(localStorage.getItem("member")) || [];

    semuaData.forEach((item,index)=>{

        list.innerHTML += `

        <div class="member">

            <h2>${item.nama}</h2>

            <p>Minecraft: ${item.mc}</p>

            <button onclick="hapus(${index})">
                Reject
            </button>

        </div>

        `;

    });

}

function hapus(index){

    let semuaData =
        JSON.parse(localStorage.getItem("member")) || [];

    semuaData.splice(index,1);

    localStorage.setItem(
        "member",
        JSON.stringify(semuaData)
    );

    location.reload();

}