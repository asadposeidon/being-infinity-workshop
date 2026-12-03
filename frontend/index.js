var users = [
    {
        "name" : "John Doe",
        "gender" : "Male",
        "image" : "john.png"
    },
    {
        "name" : "Jane Doe",
        "gender" : "Female",
        "image" : "jane.png"
    }
]
var curid = 0;
function toggleuser(){
    curid = (curid+1)%users.length;
    var userimage = document.getElementById("user-image")
    var username = document.getElementById("user-name")
    var usergender = document.getElementById("user-gender")
    userimage.src = users[curid].image;
    username.innerHTML = users[curid].name;
    usergender.innerHTML = users[curid].gender;
}
function randomuser(){
    fetch("https://randomuser.me/api/")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
    var userimage = document.getElementById("user-image")
    var username = document.getElementById("user-name")
    var usergender = document.getElementById("user-gender")
    userimage.src = data.results[0].picture.large;
    username.innerHTML = data.results[0].name.first+" "+data.results[0].name.last;
    usergender.innerHTML = data.results[0].gender;

    })
    .catch(function(err){
        console.log(err)
    })
}